<?php

namespace App\Dto;

use ApiPlatform\Metadata\ApiResource;
use ApiPlatform\Metadata\Post;
use App\State\Processor\RegisterUserProcessor;
use Symfony\Component\Validator\Constraints as Assert;

#[ApiResource(
    operations: [
        new Post(
            uriTemplate: '/register',
            status: 201,
            output: UserOutput::class,
            processor: RegisterUserProcessor::class,
        ),
    ],
)]
#[Assert\Expression(
    expression: 'this.password === this.confirmPassword',
    message: 'Passwords do not match.',
)]
final class RegisterUserInput
{
    #[Assert\NotBlank]
    #[Assert\Length(min: 2, max: 255)]
    public ?string $fullName = null;

    #[Assert\NotBlank]
    #[Assert\Email]
    public ?string $email = null;

    #[Assert\NotBlank]
    #[Assert\Length(min: 2, max: 50)]
    public ?string $studentId = null;

    #[Assert\NotBlank]
    #[Assert\Length(min: 8, max: 4096)]
    public ?string $password = null;

    #[Assert\NotBlank]
    public ?string $confirmPassword = null;

    #[Assert\IsTrue(message: 'You must agree to the Academic Honor Code and Privacy Policy.')]
    public bool $agreedToTerms = false;
}
