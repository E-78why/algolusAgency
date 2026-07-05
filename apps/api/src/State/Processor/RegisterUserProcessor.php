<?php

namespace App\State\Processor;

use ApiPlatform\Metadata\Operation;
use ApiPlatform\State\ProcessorInterface;
use App\Dto\RegisterUserInput;
use App\Dto\UserOutput;
use App\Entity\User;
use App\Repository\UserRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\HttpKernel\Exception\UnprocessableEntityHttpException;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;

/**
 * @implements ProcessorInterface<RegisterUserInput, UserOutput>
 */
final class RegisterUserProcessor implements ProcessorInterface
{
    public function __construct(
        private readonly EntityManagerInterface $entityManager,
        private readonly UserRepository $userRepository,
        private readonly UserPasswordHasherInterface $passwordHasher,
        #[Autowire(param: 'kernel.project_dir')]
        private readonly string $projectDir,
    ) {
    }

    public function process(mixed $data, Operation $operation, array $uriVariables = [], array $context = []): UserOutput
    {
        if (null !== $this->userRepository->findOneBy(['email' => $data->email])) {
            throw new UnprocessableEntityHttpException('An account with this email already exists.');
        }

        if (null !== $this->userRepository->findOneBy(['studentId' => $data->studentId])) {
            throw new UnprocessableEntityHttpException('An account with this student ID already exists.');
        }

        $user = new User();
        $user->setEmail($data->email);
        $user->setFullName($data->fullName);
        $user->setStudentId($data->studentId);
        $user->setRoles(['ROLE_USER']);
        $user->setPassword($this->passwordHasher->hashPassword($user, $data->password));

        $this->entityManager->persist($user);
        $this->entityManager->flush();

        $this->appendToSeedFile($data->fullName, $data->email, $data->studentId, $data->password);

        $output = new UserOutput();
        $output->id = $user->getId();
        $output->email = $user->getEmail();
        $output->fullName = $user->getFullName();
        $output->studentId = $user->getStudentId();
        $output->createdAt = $user->getCreatedAt();

        return $output;
    }

    private function appendToSeedFile(string $fullName, string $email, string $studentId, string $password): void
    {
        $path = $this->projectDir.'/../../database/seeds/users.json';

        $entries = is_file($path)
            ? json_decode((string) file_get_contents($path), true, flags: \JSON_THROW_ON_ERROR)
            : [];

        if (!\is_array($entries)) {
            $entries = [];
        }

        $entries[] = [
            'fullName' => $fullName,
            'email' => $email,
            'studentId' => $studentId,
            'password' => $password,
        ];

        file_put_contents(
            $path,
            json_encode($entries, \JSON_PRETTY_PRINT | \JSON_UNESCAPED_SLASHES).\PHP_EOL,
        );
    }
}
