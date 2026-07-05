<?php

namespace App\Command;

use App\Entity\Course;
use App\Repository\CourseRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputArgument;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Output\OutputInterface;
use Symfony\Component\Console\Style\SymfonyStyle;
use Symfony\Component\DependencyInjection\Attribute\Autowire;

#[AsCommand(
    name: 'app:seed-courses',
    description: 'Load courses from a JSON fixture file into the database.',
)]
final class SeedCoursesCommand extends Command
{
    public function __construct(
        private readonly EntityManagerInterface $entityManager,
        private readonly CourseRepository $courseRepository,
        #[Autowire(param: 'kernel.project_dir')]
        private readonly string $projectDir,
    ) {
        parent::__construct();
    }

    protected function configure(): void
    {
        $this->addArgument(
            'file',
            InputArgument::OPTIONAL,
            'Path to the JSON seed file',
            $this->projectDir.'/../../database/seeds/courses.json',
        );
    }

    protected function execute(InputInterface $input, OutputInterface $output): int
    {
        $io = new SymfonyStyle($input, $output);
        $path = $input->getArgument('file');

        if (!is_file($path)) {
            $io->error(sprintf('Seed file not found: %s', $path));

            return Command::FAILURE;
        }

        $entries = json_decode((string) file_get_contents($path), true, flags: \JSON_THROW_ON_ERROR);

        if (!\is_array($entries)) {
            $io->error('Seed file must contain a JSON array of courses.');

            return Command::FAILURE;
        }

        $created = 0;
        $skipped = 0;

        foreach ($entries as $entry) {
            $code = $entry['code'] ?? null;
            $title = $entry['title'] ?? null;
            $description = $entry['description'] ?? null;
            $credits = $entry['credits'] ?? null;
            $instructor = $entry['instructor'] ?? null;
            $schedule = $entry['schedule'] ?? null;
            $semester = $entry['semester'] ?? null;

            if (!$code || !$title || !$description || null === $credits || !$instructor || !$schedule || !$semester) {
                $io->warning(sprintf('Skipping invalid entry: %s', json_encode($entry)));
                continue;
            }

            if (null !== $this->courseRepository->findOneBy(['code' => $code])) {
                $io->text(sprintf('Skipped (already exists): %s', $code));
                ++$skipped;
                continue;
            }

            $course = new Course();
            $course->setCode($code);
            $course->setTitle($title);
            $course->setDescription($description);
            $course->setCredits((int) $credits);
            $course->setInstructor($instructor);
            $course->setSchedule($schedule);
            $course->setSemester($semester);

            $this->entityManager->persist($course);
            $io->text(sprintf('Created: %s', $code));
            ++$created;
        }

        $this->entityManager->flush();

        $io->success(sprintf('Done. Created %d course(s), skipped %d existing.', $created, $skipped));

        return Command::SUCCESS;
    }
}
