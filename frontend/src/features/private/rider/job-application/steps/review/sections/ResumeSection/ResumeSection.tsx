import DescriptionIcon from "@mui/icons-material/Description";
import { Box, Button, Card, Stack, Typography } from "@mui/material";
import ResumePreview from "@rider/job-application/steps/resume/ResumePreview";
import { TJobApplicationFormSchema } from "@rider/schemas/job-applications.schema";
import { useFormContext, useWatch } from "react-hook-form";
import { useTranslation } from "react-i18next";

import { handleDownload } from "@/lib/utils/files.utils";

type ResumeSectionProps = {
  onBack: (step: number) => void;
};

export default function ResumeSection({ onBack }: ResumeSectionProps) {
  const { t } = useTranslation();
  const { control } = useFormContext<TJobApplicationFormSchema>();

  const resume = useWatch({ control, name: "resume" });
  const file = resume instanceof FileList ? resume[0] : undefined;

  return (
    <Box component="section">
      <Stack
        direction="row"
        sx={{ alignItems: "center", justifyContent: "space-between", mb: 1 }}
      >
        <Typography
          variant="body2"
          color="textSecondary"
          sx={{ fontWeight: 500 }}
        >
          {t("rider.jobApplication.resume")}
        </Typography>

        <Box>
          <Button
            disabled={!file}
            onClick={() => handleDownload(file)}
            variant="text"
            sx={{ fontWeight: 500, textTransform: "none" }}
          >
            {t("common.download")}
          </Button>

          <Button
            onClick={() => onBack(1)}
            variant="text"
            sx={{ fontWeight: 500, textTransform: "none" }}
          >
            {t("common.edit")}
          </Button>
        </Box>
      </Stack>

      {file && (
        <Card variant="outlined" sx={{ p: 2 }}>
          <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
            <DescriptionIcon color="inherit" />

            <Box>
              <Button
                onClick={() => handleDownload(file)}
                variant="text"
                sx={{ fontWeight: 500, textTransform: "none", p: 0 }}
              >
                {file.name}
              </Button>

              <Typography variant="body2" color="textSecondary">
                {t("rider.jobApplication.justUploaded")}
              </Typography>
            </Box>
          </Stack>

          <ResumePreview />
        </Card>
      )}
    </Box>
  );
}
