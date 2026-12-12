import { useEffect } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Stack } from "@mui/material";
import NotificationsCard from "@rider/header/profile/notifications/NotificationsCard";
import { useUpdateProfileNotifications } from "@rider/hooks/profile/useUpdateProfileNotifications";
import {
  TProfileNotificationsFormSchema,
  profileNotificationsFormSchema,
} from "@rider/schemas/profile-notifications.schema";
import { FormProvider, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

import HeadingBlock from "@/components/common/HeadingBlock";
import { useAuth } from "@/contexts/AuthProvider";

export default function RiderProfileNotificationsPage() {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.title = `${t("common.notificationPreferences")} | QuickBite`;
  }, [t, i18n.resolvedLanguage]);

  const { user } = useAuth();

  const { mutate: updateProfileNotifications, isPending: isUpdating } =
    useUpdateProfileNotifications();

  const methods = useForm({
    resolver: zodResolver(profileNotificationsFormSchema),
    defaultValues: {
      new_delivery: !!user?.notification_preferences?.find(
        (p) => p.type === "new_delivery",
      ),
    },
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  function onSubmit(data: TProfileNotificationsFormSchema) {
    updateProfileNotifications(data);
  }

  return (
    <FormProvider {...methods}>
      <HeadingBlock
        title={t("rider.profile.notifications")}
        description={t("rider.profile.notificationsDescription")}
      />

      <Stack
        component="form"
        spacing={2}
        onSubmit={handleSubmit(onSubmit)}
        autoComplete="off"
        noValidate
      >
        <NotificationsCard />

        <Stack direction="row" sx={{ justifyContent: "flex-end" }}>
          <Button
            type="submit"
            loading={isSubmitting || isUpdating}
            loadingIndicator={t("common.saving")}
            variant="contained"
            sx={{
              bgcolor: "#212121",
              color: "white",
              "&:hover": { bgcolor: "#333333" },
            }}
          >
            {t("common.savePreferences")}
          </Button>
        </Stack>
      </Stack>
    </FormProvider>
  );
}
