<?php

namespace App\Repository;

use App\Entity\FinancialAidResourceLink;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<FinancialAidResourceLink>
 */
class FinancialAidResourceLinkRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, FinancialAidResourceLink::class);
    }
}
