<?php

namespace App\Command;

use App\Entity\Facility;
use App\Repository\FacilityRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputArgument;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Output\OutputInterface;
use Symfony\Component\Console\Style\SymfonyStyle;
use Symfony\Component\DependencyInjection\Attribute\Autowire;

#[AsCommand(
    name: 'app:seed-facilities',
    description: 'Load campus facilities from a JSON fixture file into the database.',
)]
final class SeedFacilitiesCommand extends Command
{
    public function __construct(
        private readonly EntityManagerInterface $entityManager,
        private readonly FacilityRepository $facilityRepository,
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
            $this->projectDir.'/../../database/seeds/facilities.json',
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
            $io->error('Seed file must contain a JSON array of facilities.');

            return Command::FAILURE;
        }

        $created = 0;
        $skipped = 0;

        foreach ($entries as $entry) {
            $name = $entry['name'] ?? null;
            $icon = $entry['icon'] ?? null;
            $open = $entry['open'] ?? null;

            if (!$name || !$icon || null === $open) {
                $io->warning(sprintf('Skipping invalid entry: %s', json_encode($entry)));
                continue;
            }

            if (null !== $this->facilityRepository->findOneBy(['name' => $name])) {
                $io->text(sprintf('Skipped (already exists): %s', $name));
                ++$skipped;
                continue;
            }

            $facility = new Facility();
            $facility->setName($name);
            $facility->setIcon($icon);
            $facility->setOpen((bool) $open);

            $this->entityManager->persist($facility);
            $io->text(sprintf('Created: %s', $name));
            ++$created;
        }

        $this->entityManager->flush();

        $io->success(sprintf('Done. Created %d facility(ies), skipped %d existing.', $created, $skipped));

        return Command::SUCCESS;
    }
}
