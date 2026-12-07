<?php

declare(strict_types=1);

namespace App\Http\Controllers\Api\V1\Private;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\V1\Private\Me\UpdateLocaleRequest;
use App\Http\Resources\Api\V1\UserResource;
use App\Services\Private\MeService;
use Dedoc\Scramble\Attributes\Endpoint;
use Dedoc\Scramble\Attributes\Group;
use Dedoc\Scramble\Attributes\Response;
use Illuminate\Http\JsonResponse;
use Throwable;

#[Group('Private Me')]
class MeController extends Controller
{
    public function __construct(
        private readonly MeService $meService
    ) {}

    /**
     * Get the authenticated user.
     */
    #[Endpoint(
        operationId: 'getAuthenticatedUser',
        title: 'Get authenticated user',
        description: 'Get the currently authenticated user with roles and notification preferences.',
        method: 'GET'
    )]
    #[Response(
        status: 200,
        description: 'User retrieved successfully.',
    )]
    #[Response(
        status: 500,
        description: 'An unexpected error occurred while retrieving the user.',
    )]
    public function me(): JsonResponse
    {
        try {
            $user = $this->meService->me(
                auth()->user()
            );

            return UserResource::make($user)
                ->additional([
                    'success' => true,
                    'message' => __('messages.me.user_retrieved'),
                ])
                ->response();
        } catch (Throwable) {
            return response()->json([
                'success' => false,
                'message' => __('messages.me.could_not_get_user'),
            ], 500);
        }
    }

    /**
     * Update the locale of the authenticated user.
     */
    #[Endpoint(
        operationId: 'updateLocale',
        title: 'Update the locale',
        description: 'Update the locale of the authenticated user.',
        method: 'PATCH'
    )]
    #[Response(
        status: 200,
        description: 'Locale updated successfully.',
    )]
    #[Response(
        status: 500,
        description: 'An unexpected error occurred while updating the locale.',
    )]
    public function updateLocale(UpdateLocaleRequest $request): JsonResponse
    {
        try {
            $user = $this->meService->updateLocale(
                auth()->user(),
                $request->validated(),
            );

            return UserResource::make($user)
                ->additional([
                    'success' => true,
                    'message' => __('messages.me.locale_updated'),
                ])
                ->response();
        } catch (Throwable) {
            return response()->json([
                'success' => false,
                'message' => __('messages.me.could_not_update_locale'),
            ], 500);
        }
    }
}
