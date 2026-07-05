<?php

namespace App\Controller;

use App\Entity\Club;
use App\Entity\ClubMembership;
use App\Entity\User;
use App\Repository\ClubMembershipRepository;
use App\Repository\ClubRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;
use Symfony\Component\HttpKernel\Exception\UnprocessableEntityHttpException;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\CurrentUser;

final class ClubController extends AbstractController
{
    public function __construct(
        private readonly EntityManagerInterface $entityManager,
        private readonly ClubRepository $clubRepository,
        private readonly ClubMembershipRepository $clubMembershipRepository,
    ) {
    }

    #[Route('/api/clubs', name: 'api_clubs_list', methods: ['GET'])]
    public function list(#[CurrentUser] User $user): JsonResponse
    {
        $clubs = $this->clubRepository->findAll();
        $memberCounts = $this->clubMembershipRepository->countMembersByClub();
        $joinedCodes = $this->clubMembershipRepository->findClubCodesForUser($user);

        return $this->json(array_map(
            fn (Club $club) => $this->serializeClub($club, $memberCounts, $joinedCodes),
            $clubs,
        ));
    }

    #[Route('/api/clubs/{code}/membership', name: 'api_clubs_join', methods: ['POST'])]
    public function join(string $code, #[CurrentUser] User $user): JsonResponse
    {
        $club = $this->clubRepository->findOneBy(['code' => $code]);
        if (null === $club) {
            throw new NotFoundHttpException(sprintf('Unknown club code "%s".', $code));
        }

        $existing = $this->clubMembershipRepository->findOneBy(['user' => $user, 'club' => $club]);
        if (null !== $existing) {
            throw new UnprocessableEntityHttpException(sprintf('You already joined "%s".', $club->getName()));
        }

        $membership = new ClubMembership();
        $membership->setUser($user);
        $membership->setClub($club);
        $this->entityManager->persist($membership);
        $this->entityManager->flush();

        $memberCounts = $this->clubMembershipRepository->countMembersByClub();
        $joinedCodes = $this->clubMembershipRepository->findClubCodesForUser($user);

        return $this->json($this->serializeClub($club, $memberCounts, $joinedCodes), 201);
    }

    #[Route('/api/clubs/{code}/membership', name: 'api_clubs_leave', methods: ['DELETE'])]
    public function leave(string $code, #[CurrentUser] User $user): JsonResponse
    {
        $club = $this->clubRepository->findOneBy(['code' => $code]);
        if (null === $club) {
            throw new NotFoundHttpException(sprintf('Unknown club code "%s".', $code));
        }

        $membership = $this->clubMembershipRepository->findOneBy(['user' => $user, 'club' => $club]);
        if (null === $membership) {
            throw new NotFoundHttpException(sprintf('You have not joined "%s".', $club->getName()));
        }

        $this->entityManager->remove($membership);
        $this->entityManager->flush();

        $memberCounts = $this->clubMembershipRepository->countMembersByClub();
        $joinedCodes = $this->clubMembershipRepository->findClubCodesForUser($user);

        return $this->json($this->serializeClub($club, $memberCounts, $joinedCodes));
    }

    /**
     * @param array<string, int> $memberCounts
     * @param string[]           $joinedCodes
     */
    private function serializeClub(Club $club, array $memberCounts, array $joinedCodes): array
    {
        return [
            'code' => $club->getCode(),
            'name' => $club->getName(),
            'description' => $club->getDescription(),
            'icon' => $club->getIcon(),
            'color' => $club->getColor(),
            'memberCount' => $club->getBaseMemberCount() + ($memberCounts[$club->getCode()] ?? 0),
            'isJoined' => \in_array($club->getCode(), $joinedCodes, true),
        ];
    }
}
