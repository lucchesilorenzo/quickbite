import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import { Card } from "@mui/material";
import { useTranslation } from "react-i18next";

import GeneralAddressForm from "./GeneralAddressForm";

import CardHeading from "@/components/common/CardHeading/CardHeading";

export default function GeneralAddressCard() {
  const { t } = useTranslation();

  return (
    <Card variant="outlined" sx={{ p: 2 }}>
      <CardHeading
        title={t("partner.profile.address")}
        description={t("partner.profile.addressDescription")}
        icon={HomeOutlinedIcon}
      />

      <GeneralAddressForm />
    </Card>
  );
}
