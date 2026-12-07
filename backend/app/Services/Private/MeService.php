<?php

declare(strict_types=1);

namespace App\Services\Private;

use App\Models\User;

class MeService
{
    public function me(User $user): User
    {
        return $user->load('notificationPreferences', 'roles');
    }

    public function updateLocale(User $user, array $data): User
    {
        $user->update($data);

        return $user->fresh();
    }
}
