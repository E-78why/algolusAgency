<?php

namespace App\Entity;

use App\Repository\UserPreferencesRepository;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity(repositoryClass: UserPreferencesRepository::class)]
#[ORM\UniqueConstraint(name: 'UNIQ_USER_PREFERENCES_USER', fields: ['user'])]
class UserPreferences
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\OneToOne(targetEntity: User::class)]
    #[ORM\JoinColumn(nullable: false)]
    private ?User $user = null;

    #[ORM\Column]
    private bool $twoFactorEnabled = false;

    #[ORM\Column]
    private bool $emailNotifications = true;

    #[ORM\Column]
    private bool $smsAlerts = false;

    #[ORM\Column]
    private bool $pushNotifications = true;

    #[ORM\Column]
    private bool $showInDirectory = true;

    #[ORM\Column]
    private bool $shareAcademicData = true;

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getUser(): ?User
    {
        return $this->user;
    }

    public function setUser(User $user): static
    {
        $this->user = $user;

        return $this;
    }

    public function isTwoFactorEnabled(): bool
    {
        return $this->twoFactorEnabled;
    }

    public function setTwoFactorEnabled(bool $twoFactorEnabled): static
    {
        $this->twoFactorEnabled = $twoFactorEnabled;

        return $this;
    }

    public function isEmailNotifications(): bool
    {
        return $this->emailNotifications;
    }

    public function setEmailNotifications(bool $emailNotifications): static
    {
        $this->emailNotifications = $emailNotifications;

        return $this;
    }

    public function isSmsAlerts(): bool
    {
        return $this->smsAlerts;
    }

    public function setSmsAlerts(bool $smsAlerts): static
    {
        $this->smsAlerts = $smsAlerts;

        return $this;
    }

    public function isPushNotifications(): bool
    {
        return $this->pushNotifications;
    }

    public function setPushNotifications(bool $pushNotifications): static
    {
        $this->pushNotifications = $pushNotifications;

        return $this;
    }

    public function isShowInDirectory(): bool
    {
        return $this->showInDirectory;
    }

    public function setShowInDirectory(bool $showInDirectory): static
    {
        $this->showInDirectory = $showInDirectory;

        return $this;
    }

    public function isShareAcademicData(): bool
    {
        return $this->shareAcademicData;
    }

    public function setShareAcademicData(bool $shareAcademicData): static
    {
        $this->shareAcademicData = $shareAcademicData;

        return $this;
    }
}
