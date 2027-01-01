<?php

declare(strict_types=1);

namespace App\Rules;

use App\Enums\OrderStatus;
use App\Enums\UserRole;
use App\Models\Order;
use Closure;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Translation\PotentiallyTranslatedString;

class IsOrderStatusValid implements ValidationRule
{
    public function __construct(
        protected ?Order $order,
        protected UserRole $role
    ) {}

    /**
     * Run the validation rule.
     *
     * @param  Closure(string, ?string=):PotentiallyTranslatedString  $fail
     */
    public function validate(string $attribute, mixed $value, Closure $fail): void
    {
        if (! $this->order instanceof Order) {
            return;
        }

        $statusTransitions = $this->role === UserRole::PARTNER
            ? OrderStatus::partnerTransitions()
            : OrderStatus::riderTransitions();

        if (! in_array($value, $statusTransitions[$this->order->status->value])) {
            $fail(__('messages.validation.rules.order_status_invalid'));
        }
    }
}
