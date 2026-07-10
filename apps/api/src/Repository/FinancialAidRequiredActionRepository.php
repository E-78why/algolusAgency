<?php

namespace App\Repository;

use App\Entity\FinancialAidRequiredAction;
use App\Entity\User;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<FinancialAidRequiredAction>
 */
class FinancialAidRequiredActionRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, FinancialAidRequiredAction::class);
    }

    /**
     * @return FinancialAidRequiredAction[]
     */
    public function findByUser(User $user): array
    {
        return $this->findBy(['user' => $user], ['id' => 'ASC']);
    }
}
