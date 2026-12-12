import { useEffect } from "react";

import { useCheckout } from "@customer/contexts/CheckoutProvider";
import {
  TDeliveryTimeFormSchema,
  deliveryTimeFormSchema,
} from "@customer/schemas/checkout.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Box,
  Button,
  Divider,
  FormControl,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  MenuItem,
  Radio,
  Select,
  Stack,
} from "@mui/material";
import { format } from "date-fns";
import { Controller, useForm, useWatch } from "react-hook-form";
import { useTranslation } from "react-i18next";

import FormHelperTextError from "@/components/common/FormHelperTextError";

type DeliveryTimeFormProps = {
  setOpenDeliveryTimeDialog: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function DeliveryTimeForm({
  setOpenDeliveryTimeDialog,
}: DeliveryTimeFormProps) {
  const { t } = useTranslation();
  const { checkoutData, restaurantId, deliverySlotsData, setCheckoutData } =
    useCheckout();

  const {
    handleSubmit,
    control,
    formState: { isSubmitting, errors },
    setValue,
  } = useForm({
    resolver: zodResolver(deliveryTimeFormSchema),
    defaultValues: {
      delivery_type: checkoutData[restaurantId].delivery_time.type,
      delivery_time: checkoutData[restaurantId].delivery_time.value,
    },
  });

  const deliveryType = useWatch({ control, name: "delivery_type" });
  const deliveryTime = useWatch({ control, name: "delivery_time" });

  useEffect(() => {
    if (deliveryType === "schedule") {
      const slots = deliverySlotsData?.delivery_slots;

      if (slots && slots.length > 0 && !slots.includes(deliveryTime)) {
        setValue("delivery_time", slots[0]);
      }
    }
  }, [deliverySlotsData?.delivery_slots, deliveryTime, deliveryType, setValue]);

  function onSubmit(data: TDeliveryTimeFormSchema) {
    setCheckoutData((prev) => ({
      ...prev,
      [restaurantId]: {
        ...prev[restaurantId],
        delivery_time: {
          type: data.delivery_type,
          value: data.delivery_time,
        },
      },
    }));
    setOpenDeliveryTimeDialog(false);
  }

  return (
    <Stack
      component="form"
      autoComplete="off"
      noValidate
      spacing={4}
      onSubmit={handleSubmit(onSubmit)}
    >
      <Controller
        name="delivery_type"
        control={control}
        render={({ field }) => (
          <List disablePadding>
            <ListItem disablePadding disableGutters>
              <ListItemButton
                sx={{ px: 3 }}
                onClick={() => field.onChange("asap")}
                disabled={!deliverySlotsData?.is_asap_available}
              >
                <ListItemText primary={t("customer.checkout.asap")} />
                <Radio checked={field.value === "asap"} />
              </ListItemButton>
            </ListItem>

            <Divider />

            <ListItem disablePadding disableGutters>
              <ListItemButton
                sx={{ px: 3 }}
                onClick={() => {
                  if (
                    deliverySlotsData &&
                    deliverySlotsData.delivery_slots.length > 0
                  ) {
                    field.onChange("schedule");
                    setValue(
                      "delivery_time",
                      deliverySlotsData.delivery_slots[0],
                    );
                  }
                }}
                disabled={!deliverySlotsData?.delivery_slots.length}
              >
                <ListItemText primary={t("customer.checkout.scheduleLater")} />
                <Radio checked={field.value === "schedule"} />
              </ListItemButton>
            </ListItem>

            {deliveryType === "schedule" &&
              deliverySlotsData &&
              deliverySlotsData.delivery_slots.length > 0 && (
                <Controller
                  name="delivery_time"
                  control={control}
                  render={({ field }) => (
                    <FormControl fullWidth sx={{ px: 3, mt: 2 }}>
                      <Select
                        value={
                          deliverySlotsData.delivery_slots.includes(field.value)
                            ? field.value
                            : deliverySlotsData.delivery_slots[0]
                        }
                        onChange={field.onChange}
                        MenuProps={{
                          PaperProps: {
                            style: {
                              maxHeight: 200,
                            },
                          },
                        }}
                      >
                        {deliverySlotsData.delivery_slots.map((slot) => (
                          <MenuItem key={slot} value={slot}>
                            {format(new Date(slot), "HH:mm")}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  )}
                />
              )}

            <Box sx={{ p: 1 }}>
              {errors.delivery_time?.message && (
                <FormHelperTextError message={errors.delivery_time.message} />
              )}
            </Box>
          </List>
        )}
      />

      <Stack direction="row" sx={{ justifyContent: "flex-end", p: 2 }}>
        <Button
          type="submit"
          disabled={
            isSubmitting ||
            (!deliverySlotsData?.is_asap_available &&
              !deliverySlotsData?.delivery_slots.length)
          }
          loading={isSubmitting}
          loadingIndicator={t("common.saving")}
          variant="contained"
        >
          {t("common.save")}
        </Button>
      </Stack>
    </Stack>
  );
}
