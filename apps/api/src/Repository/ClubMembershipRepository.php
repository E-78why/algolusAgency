<?php

namespace App\Repository;

use App\Entity\ClubMembership;
use App\Entity\User;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<ClubMembership>
 */
class ClubMembershipRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, ClubMembership::class);
    }

    /**
     * @return string[] club codes the user belongs to
     */
    public function findClubCodesForUser(User $user): array
    {
        $rows = $this->createQueryBuilder('m')
            ->select('c.code')
            ->innerJoin('m.club', 'c')
            ->andWhere('m.user = :user')
            ->setParameter('user', $user)
            ->getQuery()
            ->getScalarResult();

        return array_column($rows, 'code');
    }

    /**
     * @return array<string, int> club code => member count
     */
    public function countMembersByClub(): array
    {
        $rows = $this->createQueryBuilder('m')
            ->select('c.code AS code, COUNT(m.id) AS memberCount')
            ->innerJoin('m.club', 'c')
            ->groupBy('c.code')
            ->getQuery()
            ->getScalarResult();

        return array_combine(
            array_column($rows, 'code'),
            array_map('intval', array_column($rows, 'memberCount')),
        );
    }
}
