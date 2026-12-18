import { Box, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

import { howDoILeaveAReviewSections } from "@/lib/data/content.data";

export default function Sections() {
  const { t } = useTranslation();

  return (
    <Box>
      {howDoILeaveAReviewSections.map(({ title, content }, index) => (
        <Box key={index} sx={{ mb: 3 }}>
          <Typography
            component="p"
            variant="body1"
            sx={{ fontWeight: 600, mb: 2 }}
          >
            {title ? t(title) : ""}
          </Typography>

          {content.map((paragraph, index) => (
            <Typography key={index} variant="body1" sx={{ mb: 2 }}>
              {t(paragraph)}
            </Typography>
          ))}
        </Box>
      ))}
    </Box>
  );
}
