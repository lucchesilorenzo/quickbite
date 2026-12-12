import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import { Card } from "@mui/material";
import { useTranslation } from "react-i18next";

import GeneralPersonalInfoForm from "./GeneralPersonalInfoForm";

import CardHeading from "@/components/common/CardHeading/CardHeading";

export default function GeneralPersonalInfoCard() {
  const { t } = useTranslation();

  return (
    <Card variant="outlined" sx={{ p: 2 }}>
      <CardHeading
        title={t("partner.profile.personalInformation")}
        description={t("partner.profile.personalInformationDescription")}
        icon={AccountCircleOutlinedIcon}
      />

      <GeneralPersonalInfoForm />
    </Card>
  );
}
