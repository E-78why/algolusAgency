<?php

namespace App\Controller;

use App\Entity\FinancialAidAward;
use App\Entity\FinancialAidPayment;
use App\Entity\FinancialAidProfile;
use App\Entity\FinancialAidRequiredAction;
use App\Entity\User;
use App\Repository\FinancialAidAwardRepository;
use App\Repository\FinancialAidPaymentRepository;
use App\Repository\FinancialAidProfileRepository;
use App\Repository\FinancialAidRequiredActionRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\CurrentUser;

final class FinancialAidController extends AbstractController
{
    public function __construct(
        private readonly EntityManagerInterface $entityManager,
        private readonly FinancialAidProfileRepository $profileRepository,
        private readonly FinancialAidAwardRepository $awardRepository,
        private readonly FinancialAidPaymentRepository $paymentRepository,
        private readonly FinancialAidRequiredActionRepository $requiredActionRepository,
    ) {
    }

    #[Route('/api/financial-aid', name: 'api_financial_aid_show', methods: ['GET'])]
    public function show(#[CurrentUser] User $user): JsonResponse
    {
        $profile = $this->profileRepository->findOneBy(['user' => $user]);
        if (null === $profile) {
            $profile = $this->provisionDefaultProfile($user);
        }

        $awards = $this->awardRepository->findByUser($user);
        $payments = $this->paymentRepository->findByUser($user);
        $requiredActions = $this->requiredActionRepository->findByUser($user);

        $totalAidAwarded = array_sum(array_map(fn (FinancialAidAward $award) => $award->getAmount(), $awards));

        return $this->json([
            'summary' => [
                'academicYear' => $profile->getAcademicYear(),
                'totalAidAwarded' => $totalAidAwarded,
                'netBalanceDue' => $profile->getNetBalanceDue(),
                'scholarshipStatus' => $profile->getScholarshipStatus(),
                'scholarshipNote' => $profile->getScholarshipNote(),
            ],
            'awards' => array_map(fn (FinancialAidAward $award) => [
                'id' => (string) $award->getId(),
                'type' => $award->getType(),
                'amount' => $award->getAmount(),
                'status' => $award->getStatus(),
            ], $awards),
            'payments' => array_map(fn (FinancialAidPayment $payment) => [
                'id' => (string) $payment->getId(),
                'label' => $payment->getLabel(),
                'processedOn' => $payment->getProcessedOn()?->format('M d, Y'),
                'amount' => $payment->getAmount(),
                'status' => $payment->getStatus(),
            ], $payments),
            'requiredActions' => array_map(fn (FinancialAidRequiredAction $action) => [
                'id' => (string) $action->getId(),
                'title' => $action->getTitle(),
                'description' => $action->getDescription(),
                'severity' => $action->getSeverity(),
                'actionLabel' => $action->getActionLabel(),
            ], $requiredActions),
            'advisor' => [
                'name' => $profile->getAdvisorName(),
                'title' => $profile->getAdvisorTitle(),
                'email' => $profile->getAdvisorEmail(),
            ],
        ]);
    }

    private function provisionDefaultProfile(User $user): FinancialAidProfile
    {
        $profile = new FinancialAidProfile();
        $profile->setUser($user);
        $profile->setAcademicYear('2024-2025');
        $profile->setNetBalanceDue(2100);
        $profile->setScholarshipStatus('Renewed');
        $profile->setScholarshipNote('Next review: March 2025');
        $profile->setAdvisorName('Dr. Elena Vance');
        $profile->setAdvisorTitle('Senior Aid Counselor');
        $profile->setAdvisorEmail('e.vance@university.edu');
        $this->entityManager->persist($profile);

        foreach ([
            ['type' => 'University Merit Scholarship', 'amount' => 8000, 'status' => 'Disbursed'],
            ['type' => 'Federal Pell Grant', 'amount' => 5400, 'status' => 'Disbursed'],
            ['type' => 'Subsidized Stafford Loan', 'amount' => 2000, 'status' => 'Pending'],
        ] as $entry) {
            $award = new FinancialAidAward();
            $award->setUser($user);
            $award->setType($entry['type']);
            $award->setAmount($entry['amount']);
            $award->setStatus($entry['status']);
            $this->entityManager->persist($award);
        }

        foreach ([
            ['label' => 'Installment #1 (Tuition)', 'processedOn' => '2024-08-15', 'amount' => 1250, 'status' => 'Success'],
            ['label' => 'Housing Deposit', 'processedOn' => '2024-07-02', 'amount' => 500, 'status' => 'Success'],
        ] as $entry) {
            $payment = new FinancialAidPayment();
            $payment->setUser($user);
            $payment->setLabel($entry['label']);
            $payment->setProcessedOn(new \DateTimeImmutable($entry['processedOn']));
            $payment->setAmount($entry['amount']);
            $payment->setStatus($entry['status']);
            $this->entityManager->persist($payment);
        }

        foreach ([
            [
                'title' => 'FAFSA Verification',
                'description' => 'Additional documents required for federal aid eligibility.',
                'severity' => 'error',
                'actionLabel' => 'Upload Documents',
            ],
            [
                'title' => 'Loan Counseling',
                'description' => 'Entrance interview for first-time borrowers.',
                'severity' => 'info',
                'actionLabel' => 'Schedule Session',
            ],
        ] as $entry) {
            $action = new FinancialAidRequiredAction();
            $action->setUser($user);
            $action->setTitle($entry['title']);
            $action->setDescription($entry['description']);
            $action->setSeverity($entry['severity']);
            $action->setActionLabel($entry['actionLabel']);
            $this->entityManager->persist($action);
        }

        $this->entityManager->flush();

        return $profile;
    }
}
