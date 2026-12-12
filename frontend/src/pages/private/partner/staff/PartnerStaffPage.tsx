import { useEffect } from "react";

import { Container } from "@mui/material";
import StaffTable from "@partner/restaurant/staff/StaffTable";
import { useTranslation } from "react-i18next";

import HeadingBlock from "@/components/common/HeadingBlock";

export default function PartnerStaffPage() {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.title = `${t("partner.nav.staff")} | QuickBite`;
  }, [t, i18n.resolvedLanguage]);

  return (
    <Container component="main" maxWidth="md" sx={{ mt: 3 }}>
      <HeadingBlock
        title={t("partner.nav.staff")}
        description={t("partner.staff.pageDescription")}
      />
      <StaffTable />
    </Container>
  );
}
