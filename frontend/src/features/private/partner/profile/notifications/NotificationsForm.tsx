import { Divider, Stack, Typography } from "@mui/material";
import { TProfileNotificationsFormSchema } from "@partner/schemas/profile-notifications.schema";
import { Controller, useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Fragment } from "react/jsx-runtime";

import AntSwitch from "@/components/common/AntSwitch";

const notificationPreferences = [
  {
    value: "new_order",
    title: "partner.notifications.newOrders",
    subtitle: "partner.notifications.newOrdersDescription",
  },
  {
    value: "new_review",
    title: "partner.notifications.newReviews",
    subtitle: "partner.notifications.newReviewsDescription",
  },
] as const;

export default function NotificationsForm() {
  const { t } = useTranslation();
  const { control } = useFormContext<TProfileNotificationsFormSchema>();

  return (
    <Stack spacing={2} sx={{ mt: 4 }}>
      {notificationPreferences.map((preference, index) => (
        <Fragment key={preference.value}>
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "space-between" }}
          >
            <Stack spacing={0.5}>
              <Typography variant="body1" sx={{ fontWeight: 600 }}>
                {t(preference.title)}
              </Typography>

              <Typography variant="body2">{t(preference.subtitle)}</Typography>
            </Stack>

            <Controller
              name={preference.value}
              control={control}
              render={({ field }) => (
                <AntSwitch checked={field.value} onChange={field.onChange} />
              )}
            />
          </Stack>

          {notificationPreferences.length - 1 !== index && <Divider />}
        </Fragment>
      ))}
    </Stack>
  );
}
