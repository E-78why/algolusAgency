<?php

namespace App\Entity;

use App\Repository\FinancialAidProfileRepository;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity(repositoryClass: FinancialAidProfileRepository::class)]
#[ORM\UniqueConstraint(name: 'UNIQ_FINANCIAL_AID_PROFILE_USER', fields: ['user'])]
class FinancialAidProfile
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\OneToOne(targetEntity: User::class)]
    #[ORM\JoinColumn(nullable: false)]
    private ?User $user = null;

    #[ORM\Column(length: 20)]
    private ?string $academicYear = null;

    #[ORM\Column]
    private int $netBalanceDue = 0;

    #[ORM\Column(length: 50)]
    private ?string $scholarshipStatus = null;

    #[ORM\Column(length: 255)]
    private ?string $scholarshipNote = null;

    #[ORM\Column(length: 255)]
    private ?string $advisorName = null;

    #[ORM\Column(length: 255)]
    private ?string $advisorTitle = null;

    #[ORM\Column(length: 180)]
    private ?string $advisorEmail = null;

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

    public function getAcademicYear(): ?string
    {
        return $this->academicYear;
    }

    public function setAcademicYear(string $academicYear): static
    {
        $this->academicYear = $academicYear;

        return $this;
    }

    public function getNetBalanceDue(): int
    {
        return $this->netBalanceDue;
    }

    public function setNetBalanceDue(int $netBalanceDue): static
    {
        $this->netBalanceDue = $netBalanceDue;

        return $this;
    }

    public function getScholarshipStatus(): ?string
    {
        return $this->scholarshipStatus;
    }

    public function setScholarshipStatus(string $scholarshipStatus): static
    {
        $this->scholarshipStatus = $scholarshipStatus;

        return $this;
    }

    public function getScholarshipNote(): ?string
    {
        return $this->scholarshipNote;
    }

    public function setScholarshipNote(string $scholarshipNote): static
    {
        $this->scholarshipNote = $scholarshipNote;

        return $this;
    }

    public function getAdvisorName(): ?string
    {
        return $this->advisorName;
    }

    public function setAdvisorName(string $advisorName): static
    {
        $this->advisorName = $advisorName;

        return $this;
    }

    public function getAdvisorTitle(): ?string
    {
        return $this->advisorTitle;
    }

    public function setAdvisorTitle(string $advisorTitle): static
    {
        $this->advisorTitle = $advisorTitle;

        return $this;
    }

    public function getAdvisorEmail(): ?string
    {
        return $this->advisorEmail;
    }

    public function setAdvisorEmail(string $advisorEmail): static
    {
        $this->advisorEmail = $advisorEmail;

        return $this;
    }
}
