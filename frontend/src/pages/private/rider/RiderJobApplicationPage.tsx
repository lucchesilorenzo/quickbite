import { useEffect } from "react";

import { Box } from "@mui/material";
import JobApplicationProvider from "@rider/contexts/JobApplicationProvider";
import JobApplicationWizard from "@rider/job-application/JobApplicationWizard";
import { useTranslation } from "react-i18next";

export default function RiderJobApplicationPage() {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.title = `${t("rider.jobApplication.pageTitle")} | QuickBite`;
  }, [t, i18n.resolvedLanguage]);

  return (
    <JobApplicationProvider>
      <Box component="main">
        <JobApplicationWizard />
      </Box>
    </JobApplicationProvider>
  );
}
