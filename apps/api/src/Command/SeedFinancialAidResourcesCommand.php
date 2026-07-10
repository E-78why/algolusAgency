<?php

namespace App\Command;

use App\Entity\FinancialAidResourceLink;
use App\Repository\FinancialAidResourceLinkRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputArgument;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Output\OutputInterface;
use Symfony\Component\Console\Style\SymfonyStyle;
use Symfony\Component\DependencyInjection\Attribute\Autowire;

#[AsCommand(
    name: 'app:seed-financial-aid-resources',
    description: 'Load financial aid resource links from a JSON fixture file into the database.',
)]
final class SeedFinancialAidResourcesCommand extends Command
{
    public function __construct(
        private readonly EntityManagerInterface $entityManager,
        private readonly FinancialAidResourceLinkRepository $resourceRepository,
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
            $this->projectDir.'/../../database/seeds/financial_aid_resources.json',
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
            $io->error('Seed file must contain a JSON array of resource links.');

            return Command::FAILURE;
        }

        $created = 0;
        $skipped = 0;

        foreach ($entries as $entry) {
            $label = $entry['label'] ?? null;
            $href = $entry['href'] ?? null;

            if (!$label || !$href) {
                $io->warning(sprintf('Skipping invalid entry: %s', json_encode($entry)));
                continue;
            }

            if (null !== $this->resourceRepository->findOneBy(['label' => $label])) {
                $io->text(sprintf('Skipped (already exists): %s', $label));
                ++$skipped;
                continue;
            }

            $resource = new FinancialAidResourceLink();
            $resource->setLabel($label);
            $resource->setHref($href);

            $this->entityManager->persist($resource);
            $io->text(sprintf('Created: %s', $label));
            ++$created;
        }

        $this->entityManager->flush();

        $io->success(sprintf('Done. Created %d resource link(s), skipped %d existing.', $created, $skipped));

        return Command::SUCCESS;
    }
}
