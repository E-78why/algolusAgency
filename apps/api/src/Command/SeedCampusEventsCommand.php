<?php

namespace App\Command;

use App\Entity\CampusEvent;
use App\Repository\CampusEventRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputArgument;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Output\OutputInterface;
use Symfony\Component\Console\Style\SymfonyStyle;
use Symfony\Component\DependencyInjection\Attribute\Autowire;

#[AsCommand(
    name: 'app:seed-campus-events',
    description: 'Load campus events from a JSON fixture file into the database.',
)]
final class SeedCampusEventsCommand extends Command
{
    public function __construct(
        private readonly EntityManagerInterface $entityManager,
        private readonly CampusEventRepository $campusEventRepository,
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
            $this->projectDir.'/../../database/seeds/campus_events.json',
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
            $io->error('Seed file must contain a JSON array of campus events.');

            return Command::FAILURE;
        }

        $created = 0;
        $skipped = 0;

        foreach ($entries as $entry) {
            $tag = $entry['tag'] ?? null;
            $title = $entry['title'] ?? null;
            $description = $entry['description'] ?? null;
            $featured = $entry['featured'] ?? false;

            if (!$tag || !$title || !$description) {
                $io->warning(sprintf('Skipping invalid entry: %s', json_encode($entry)));
                continue;
            }

            if (null !== $this->campusEventRepository->findOneBy(['title' => $title])) {
                $io->text(sprintf('Skipped (already exists): %s', $title));
                ++$skipped;
                continue;
            }

            $event = new CampusEvent();
            $event->setTag($tag);
            $event->setTitle($title);
            $event->setDescription($description);
            $event->setFeatured((bool) $featured);

            $this->entityManager->persist($event);
            $io->text(sprintf('Created: %s', $title));
            ++$created;
        }

        $this->entityManager->flush();

        $io->success(sprintf('Done. Created %d event(s), skipped %d existing.', $created, $skipped));

        return Command::SUCCESS;
    }
}
