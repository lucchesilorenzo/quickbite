<?php

declare(strict_types=1);

namespace App\Http\Requests\Api\V1\Private\Partner\Restaurant;

use App\Enums\DeliveryDay;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Contracts\Validation\Validator;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateDeliveryTimesRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'delivery_days' => ['required', 'array', 'min:1'],
            'delivery_days.*.day' => ['required', Rule::enum(DeliveryDay::class)],
            'delivery_days.*.start_time' => ['nullable', Rule::date()->format('H:i')],
            'delivery_days.*.end_time' => ['nullable', Rule::date()->format('H:i')],
        ];
    }

    /**
     * Configure the validator instance.
     */
    public function withValidator(Validator $validator): void
    {
        $validator->after(function ($validator): void {
            $deliveryDays = $this->input('delivery_days');

            if (! is_array($deliveryDays)) {
                return;
            }

            foreach ($deliveryDays as $day) {
                if (! is_array($day)) {
                    continue;
                }

                $startTime = $day['start_time'] ?? null;
                $endTime = $day['end_time'] ?? null;

                if ($startTime && $endTime && $startTime > $endTime) {
                    $validator->errors()->add('delivery_days', __('messages.validation.rules.delivery_end_after_start'));
                    break;
                }
            }
        });
    }
}
