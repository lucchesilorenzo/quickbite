import { useEffect } from "react";

import { Container } from "@mui/material";
import JobPostsTable from "@partner/restaurant/job-posts/JobPostsTable";
import { useTranslation } from "react-i18next";

import HeadingBlock from "@/components/common/HeadingBlock";

export default function PartnerJobPostsPage() {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.title = `${t("partner.nav.jobPosts")} | QuickBite`;
  }, [t, i18n.resolvedLanguage]);

  return (
    <Container component="main" maxWidth="md" sx={{ mt: 3 }}>
      <HeadingBlock
        title={t("partner.nav.jobPosts")}
        description={t("partner.jobPosts.pageDescription")}
      />
      <JobPostsTable />
    </Container>
  );
}
