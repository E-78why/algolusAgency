<?php

namespace App\Command;

use App\Entity\DiningVenue;
use App\Repository\DiningVenueRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputArgument;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Output\OutputInterface;
use Symfony\Component\Console\Style\SymfonyStyle;
use Symfony\Component\DependencyInjection\Attribute\Autowire;

#[AsCommand(
    name: 'app:seed-dining-venues',
    description: 'Load campus dining venues from a JSON fixture file into the database.',
)]
final class SeedDiningVenuesCommand extends Command
{
    public function __construct(
        private readonly EntityManagerInterface $entityManager,
        private readonly DiningVenueRepository $diningVenueRepository,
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
            $this->projectDir.'/../../database/seeds/dining_venues.json',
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
            $io->error('Seed file must contain a JSON array of dining venues.');

            return Command::FAILURE;
        }

        $created = 0;
        $skipped = 0;

        foreach ($entries as $entry) {
            $name = $entry['name'] ?? null;
            $rating = $entry['rating'] ?? null;
            $description = $entry['description'] ?? null;
            $hours = $entry['hours'] ?? null;
            $open = $entry['open'] ?? null;

            if (!$name || null === $rating || !$description || !$hours || null === $open) {
                $io->warning(sprintf('Skipping invalid entry: %s', json_encode($entry)));
                continue;
            }

            if (null !== $this->diningVenueRepository->findOneBy(['name' => $name])) {
                $io->text(sprintf('Skipped (already exists): %s', $name));
                ++$skipped;
                continue;
            }

            $venue = new DiningVenue();
            $venue->setName($name);
            $venue->setRating((float) $rating);
            $venue->setDescription($description);
            $venue->setHours($hours);
            $venue->setOpen((bool) $open);

            $this->entityManager->persist($venue);
            $io->text(sprintf('Created: %s', $name));
            ++$created;
        }

        $this->entityManager->flush();

        $io->success(sprintf('Done. Created %d venue(s), skipped %d existing.', $created, $skipped));

        return Command::SUCCESS;
    }
}
