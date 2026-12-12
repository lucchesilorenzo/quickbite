import { useEffect } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Stack } from "@mui/material";
import { useUpdateProfileNotifications } from "@partner/hooks/profile/useUpdateProfileNotifications";
import NotificationsCard from "@partner/profile/notifications/NotificationsCard";
import {
  TProfileNotificationsFormSchema,
  profileNotificationsFormSchema,
} from "@partner/schemas/profile-notifications.schema";
import { FormProvider, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

import HeadingBlock from "@/components/common/HeadingBlock";
import { useAuth } from "@/contexts/AuthProvider";

export default function PartnerProfileNotificationsPage() {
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
      new_order: !!user?.notification_preferences?.find(
        (p) => p.type === "new_order",
      )?.enabled,
      new_review: !!user?.notification_preferences?.find(
        (p) => p.type === "new_review",
      )?.enabled,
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
        title={t("partner.profile.notifications")}
        description={t("partner.profile.notificationsDescription")}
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
