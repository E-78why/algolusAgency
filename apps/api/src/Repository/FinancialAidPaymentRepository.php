<?php

namespace App\Repository;

use App\Entity\FinancialAidPayment;
use App\Entity\User;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<FinancialAidPayment>
 */
class FinancialAidPaymentRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, FinancialAidPayment::class);
    }

    /**
     * @return FinancialAidPayment[]
     */
    public function findByUser(User $user): array
    {
        return $this->findBy(['user' => $user], ['processedOn' => 'DESC']);
    }
}
