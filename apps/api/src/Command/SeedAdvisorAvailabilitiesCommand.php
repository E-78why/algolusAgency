<?php

namespace App\Command;

use App\Entity\AdvisorAvailability;
use App\Repository\AdvisorAvailabilityRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputArgument;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Output\OutputInterface;
use Symfony\Component\Console\Style\SymfonyStyle;
use Symfony\Component\DependencyInjection\Attribute\Autowire;

#[AsCommand(
    name: 'app:seed-advisor-availabilities',
    description: 'Load advisor availability slots from a JSON fixture file into the database.',
)]
final class SeedAdvisorAvailabilitiesCommand extends Command
{
    public function __construct(
        private readonly EntityManagerInterface $entityManager,
        private readonly AdvisorAvailabilityRepository $advisorAvailabilityRepository,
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
            $this->projectDir.'/../../database/seeds/advisor_availabilities.json',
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
            $io->error('Seed file must contain a JSON array of advisor availability slots.');

            return Command::FAILURE;
        }

        $created = 0;
        $skipped = 0;

        foreach ($entries as $entry) {
            $label = $entry['label'] ?? null;

            if (!$label) {
                $io->warning(sprintf('Skipping invalid entry: %s', json_encode($entry)));
                continue;
            }

            if (null !== $this->advisorAvailabilityRepository->findOneBy(['label' => $label])) {
                $io->text(sprintf('Skipped (already exists): %s', $label));
                ++$skipped;
                continue;
            }

            $availability = new AdvisorAvailability();
            $availability->setLabel($label);

            $this->entityManager->persist($availability);
            $io->text(sprintf('Created: %s', $label));
            ++$created;
        }

        $this->entityManager->flush();

        $io->success(sprintf('Done. Created %d availability slot(s), skipped %d existing.', $created, $skipped));

        return Command::SUCCESS;
    }
}
