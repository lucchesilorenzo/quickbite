import { useEffect } from "react";

import { Container } from "@mui/material";
import JobApplicationsTable from "@partner/restaurant/job-applications/JobApplicationsTable";
import { useTranslation } from "react-i18next";

import HeadingBlock from "@/components/common/HeadingBlock";

export default function PartnerJobApplicationsPage() {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.title = `${t("partner.jobApplications.pageTitle")} | QuickBite`;
  }, [t, i18n.resolvedLanguage]);

  return (
    <Container component="main" maxWidth="md" sx={{ mt: 3 }}>
      <HeadingBlock
        title={t("partner.jobApplications.pageTitle")}
        description={t("partner.jobApplications.pageDescription")}
        backButton
      />
      <JobApplicationsTable />
    </Container>
  );
}
