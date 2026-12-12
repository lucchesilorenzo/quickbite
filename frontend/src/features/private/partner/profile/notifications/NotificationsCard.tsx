import NotificationsOutlinedIcon from "@mui/icons-material/NotificationsOutlined";
import { Card } from "@mui/material";
import { useTranslation } from "react-i18next";

import NotificationsForm from "./NotificationsForm";

import CardHeading from "@/components/common/CardHeading/CardHeading";

export default function NotificationsCard() {
  const { t } = useTranslation();

  return (
    <Card variant="outlined" sx={{ p: 2 }}>
      <CardHeading
        title={t("partner.profile.notifications")}
        description={t("partner.profile.notificationsDescription")}
        icon={NotificationsOutlinedIcon}
      />

      <NotificationsForm />
    </Card>
  );
}
