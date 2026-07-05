<?php

namespace App\Dto;

final class UserOutput
{
    public int $id;
    public string $email;
    public string $fullName;
    public string $studentId;
    public \DateTimeImmutable $createdAt;
}
