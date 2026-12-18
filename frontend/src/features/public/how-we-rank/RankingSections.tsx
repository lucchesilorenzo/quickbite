import { Box, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

import { rankingSections } from "@/lib/data/content.data";

export default function RankingSections() {
  const { t } = useTranslation();

  return (
    <Box>
      {rankingSections.map(({ title, description, points }, index) => (
        <Box key={index} sx={{ mb: 3 }}>
          <Typography
            component="p"
            variant="body1"
            sx={{ fontWeight: 600, mb: 2 }}
          >
            {t(title)}
          </Typography>

          <Typography variant="body1" sx={{ mb: 2 }}>
            {t(description)}
          </Typography>

          {points && (
            <Box component="ul" sx={{ listStyle: "disc" }}>
              {points.map((point, pointIndex) => (
                <Typography
                  key={pointIndex}
                  component="li"
                  variant="body1"
                  sx={{ mb: 1 }}
                >
                  {t(point)}
                </Typography>
              ))}
            </Box>
          )}
        </Box>
      ))}
    </Box>
  );
}
