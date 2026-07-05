<?php

namespace App\Command;

use App\Entity\Club;
use App\Repository\ClubRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputArgument;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Output\OutputInterface;
use Symfony\Component\Console\Style\SymfonyStyle;
use Symfony\Component\DependencyInjection\Attribute\Autowire;

#[AsCommand(
    name: 'app:seed-clubs',
    description: 'Load student clubs from a JSON fixture file into the database.',
)]
final class SeedClubsCommand extends Command
{
    public function __construct(
        private readonly EntityManagerInterface $entityManager,
        private readonly ClubRepository $clubRepository,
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
            $this->projectDir.'/../../database/seeds/clubs.json',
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
            $io->error('Seed file must contain a JSON array of clubs.');

            return Command::FAILURE;
        }

        $created = 0;
        $skipped = 0;

        foreach ($entries as $entry) {
            $code = $entry['code'] ?? null;
            $name = $entry['name'] ?? null;
            $description = $entry['description'] ?? null;
            $icon = $entry['icon'] ?? null;
            $color = $entry['color'] ?? null;
            $baseMemberCount = $entry['baseMemberCount'] ?? null;

            if (!$code || !$name || !$description || !$icon || !$color || null === $baseMemberCount) {
                $io->warning(sprintf('Skipping invalid entry: %s', json_encode($entry)));
                continue;
            }

            if (null !== $this->clubRepository->findOneBy(['code' => $code])) {
                $io->text(sprintf('Skipped (already exists): %s', $code));
                ++$skipped;
                continue;
            }

            $club = new Club();
            $club->setCode($code);
            $club->setName($name);
            $club->setDescription($description);
            $club->setIcon($icon);
            $club->setColor($color);
            $club->setBaseMemberCount((int) $baseMemberCount);

            $this->entityManager->persist($club);
            $io->text(sprintf('Created: %s', $code));
            ++$created;
        }

        $this->entityManager->flush();

        $io->success(sprintf('Done. Created %d club(s), skipped %d existing.', $created, $skipped));

        return Command::SUCCESS;
    }
}
