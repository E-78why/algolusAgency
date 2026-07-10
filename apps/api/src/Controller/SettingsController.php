<?php

namespace App\Controller;

use App\Entity\User;
use App\Entity\UserPreferences;
use App\Repository\UserPreferencesRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\CurrentUser;

final class SettingsController extends AbstractController
{
    public function __construct(
        private readonly EntityManagerInterface $entityManager,
        private readonly UserPreferencesRepository $preferencesRepository,
    ) {
    }

    #[Route('/api/settings', name: 'api_settings_show', methods: ['GET'])]
    public function show(#[CurrentUser] User $user): JsonResponse
    {
        $preferences = $this->preferencesRepository->findOneBy(['user' => $user]) ?? $this->provisionDefaultPreferences($user);

        return $this->json($this->serialize($user, $preferences));
    }

    #[Route('/api/settings', name: 'api_settings_update', methods: ['PATCH'])]
    public function update(Request $request, #[CurrentUser] User $user): JsonResponse
    {
        $preferences = $this->preferencesRepository->findOneBy(['user' => $user]) ?? $this->provisionDefaultPreferences($user);

        $payload = json_decode($request->getContent(), true, flags: \JSON_THROW_ON_ERROR) ?? [];

        if (\array_key_exists('fullName', $payload)) {
            $fullName = trim((string) $payload['fullName']);
            if ('' === $fullName) {
                return $this->json(['title' => 'Invalid full name', 'detail' => 'Full name cannot be empty.'], 422);
            }
            $user->setFullName($fullName);
        }

        if (\array_key_exists('twoFactorEnabled', $payload)) {
            $preferences->setTwoFactorEnabled((bool) $payload['twoFactorEnabled']);
        }

        if (\array_key_exists('emailNotifications', $payload)) {
            $preferences->setEmailNotifications((bool) $payload['emailNotifications']);
        }

        if (\array_key_exists('smsAlerts', $payload)) {
            $preferences->setSmsAlerts((bool) $payload['smsAlerts']);
        }

        if (\array_key_exists('pushNotifications', $payload)) {
            $preferences->setPushNotifications((bool) $payload['pushNotifications']);
        }

        if (\array_key_exists('showInDirectory', $payload)) {
            $preferences->setShowInDirectory((bool) $payload['showInDirectory']);
        }

        if (\array_key_exists('shareAcademicData', $payload)) {
            $preferences->setShareAcademicData((bool) $payload['shareAcademicData']);
        }

        $this->entityManager->flush();

        return $this->json($this->serialize($user, $preferences));
    }

    private function provisionDefaultPreferences(User $user): UserPreferences
    {
        $preferences = new UserPreferences();
        $preferences->setUser($user);
        $this->entityManager->persist($preferences);
        $this->entityManager->flush();

        return $preferences;
    }

    private function serialize(User $user, UserPreferences $preferences): array
    {
        return [
            'profile' => [
                'fullName' => $user->getFullName(),
                'studentId' => $user->getStudentId(),
                'email' => $user->getEmail(),
            ],
            'security' => [
                'twoFactorEnabled' => $preferences->isTwoFactorEnabled(),
            ],
            'notifications' => [
                'emailNotifications' => $preferences->isEmailNotifications(),
                'smsAlerts' => $preferences->isSmsAlerts(),
                'pushNotifications' => $preferences->isPushNotifications(),
            ],
            'privacy' => [
                'showInDirectory' => $preferences->isShowInDirectory(),
                'shareAcademicData' => $preferences->isShareAcademicData(),
            ],
        ];
    }
}
