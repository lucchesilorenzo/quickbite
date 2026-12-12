import { Box, Stack, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

import RequirementCard from "../RequirementCard";

import { requirements } from "@/features/private/rider/lib/data/register-wizard/requirements.data";

export default function RequirementsStep() {
  const { t } = useTranslation();

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 1 }}>
        {t("rider.requirements.title")}
      </Typography>

      <Typography variant="body1" sx={{ mb: 3 }}>
        {t("rider.requirements.description")}
      </Typography>

      <Stack spacing={2}>
        {requirements.map((requirement) => (
          <RequirementCard key={requirement.title} requirement={requirement} />
        ))}
      </Stack>
    </Box>
  );
}
