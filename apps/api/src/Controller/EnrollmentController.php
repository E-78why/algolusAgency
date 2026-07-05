<?php

namespace App\Controller;

use App\Entity\Course;
use App\Entity\Enrollment;
use App\Entity\User;
use App\Repository\CourseRepository;
use App\Repository\EnrollmentRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\CurrentUser;

final class EnrollmentController extends AbstractController
{
    private const MAX_CREDITS_PER_SEMESTER = 18;

    public function __construct(
        private readonly EntityManagerInterface $entityManager,
        private readonly CourseRepository $courseRepository,
        private readonly EnrollmentRepository $enrollmentRepository,
    ) {
    }

    #[Route('/api/enrollments', name: 'api_enrollments_list', methods: ['GET'])]
    public function list(#[CurrentUser] User $user): JsonResponse
    {
        $enrollments = $this->enrollmentRepository->findByUser($user);

        return $this->json(array_map(
            fn (Enrollment $enrollment) => $this->serializeCourse($enrollment->getCourse()),
            $enrollments,
        ));
    }

    #[Route('/api/enrollments', name: 'api_enrollments_complete', methods: ['POST'])]
    public function complete(Request $request, #[CurrentUser] User $user): JsonResponse
    {
        $payload = json_decode($request->getContent(), true, flags: \JSON_THROW_ON_ERROR);
        $requestedCodes = array_values(array_unique((array) ($payload['courseCodes'] ?? [])));

        $requestedCourses = array_map(
            function (string $code) {
                $course = $this->courseRepository->findOneBy(['code' => $code]);
                if (null === $course) {
                    throw new \InvalidArgumentException(sprintf('Unknown course code "%s".', $code));
                }

                return $course;
            },
            $requestedCodes,
        );

        $existingEnrollments = $this->enrollmentRepository->findByUser($user);
        $existingCourses = array_map(fn (Enrollment $enrollment) => $enrollment->getCourse(), $existingEnrollments);
        $existingCodes = array_map(fn (Course $course) => $course->getCode(), $existingCourses);

        /** @var Course[] $finalCourses */
        $finalCourses = array_values(array_reduce(
            [...$existingCourses, ...$requestedCourses],
            function (array $carry, Course $course) {
                $carry[$course->getCode()] = $course;

                return $carry;
            },
            [],
        ));

        $totalCredits = array_sum(array_map(fn (Course $course) => $course->getCredits(), $finalCourses));
        if ($totalCredits > self::MAX_CREDITS_PER_SEMESTER) {
            return $this->json([
                'title' => 'Credit limit exceeded',
                'detail' => sprintf(
                    'This selection totals %d credits, which exceeds the %d-credit maximum per semester.',
                    $totalCredits,
                    self::MAX_CREDITS_PER_SEMESTER,
                ),
            ], 422);
        }

        $scheduleToCourse = [];
        foreach ($finalCourses as $course) {
            $schedule = $course->getSchedule();
            if (isset($scheduleToCourse[$schedule]) && $scheduleToCourse[$schedule] !== $course->getCode()) {
                return $this->json([
                    'title' => 'Schedule conflict',
                    'detail' => sprintf(
                        '"%s" and "%s" meet at the same time (%s).',
                        $scheduleToCourse[$schedule],
                        $course->getCode(),
                        $schedule,
                    ),
                ], 422);
            }
            $scheduleToCourse[$schedule] = $course->getCode();
        }

        foreach ($requestedCourses as $course) {
            if (\in_array($course->getCode(), $existingCodes, true)) {
                continue;
            }

            $enrollment = new Enrollment();
            $enrollment->setUser($user);
            $enrollment->setCourse($course);
            $this->entityManager->persist($enrollment);
        }

        $this->entityManager->flush();

        return $this->json(array_map(
            fn (Course $course) => $this->serializeCourse($course),
            $finalCourses,
        ), 201);
    }

    #[Route('/api/enrollments/{code}', name: 'api_enrollments_delete', methods: ['DELETE'])]
    public function remove(string $code, #[CurrentUser] User $user): JsonResponse
    {
        $course = $this->courseRepository->findOneBy(['code' => $code]);
        if (null === $course) {
            throw new NotFoundHttpException(sprintf('Unknown course code "%s".', $code));
        }

        $enrollment = $this->enrollmentRepository->findOneBy(['user' => $user, 'course' => $course]);
        if (null === $enrollment) {
            throw new NotFoundHttpException(sprintf('You are not enrolled in "%s".', $code));
        }

        $this->entityManager->remove($enrollment);
        $this->entityManager->flush();

        $remaining = $this->enrollmentRepository->findByUser($user);

        return $this->json(array_map(
            fn (Enrollment $e) => $this->serializeCourse($e->getCourse()),
            $remaining,
        ));
    }

    private function serializeCourse(Course $course): array
    {
        return [
            'code' => $course->getCode(),
            'title' => $course->getTitle(),
            'description' => $course->getDescription(),
            'credits' => $course->getCredits(),
            'instructor' => $course->getInstructor(),
            'schedule' => $course->getSchedule(),
            'semester' => $course->getSemester(),
        ];
    }
}
