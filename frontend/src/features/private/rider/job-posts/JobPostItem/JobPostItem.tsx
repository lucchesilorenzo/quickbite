import CheckIcon from "@mui/icons-material/Check";
import SendIcon from "@mui/icons-material/Send";
import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  Chip,
  Stack,
  Typography,
} from "@mui/material";
import { useJobPosts } from "@rider/contexts/JobPostsProvider";
import { useTranslation } from "react-i18next";

import { JobPostResource } from "@/api/backend/models";
import { employmentTypes } from "@/features/private/shared/lib/data/job-posts.data";
import { formatCurrency } from "@/lib/utils/formatting.utils";

type JobPostItemProps = {
  jobPost: JobPostResource;
};

export default function JobPostItem({ jobPost }: JobPostItemProps) {
  const { t } = useTranslation();
  const { jobPostId, handleJobPostChange } = useJobPosts();

  const employmentType =
    employmentTypes.find((option) => option.value === jobPost.employment_type)
      ?.label ?? "";

  return (
    <Card
      variant="outlined"
      sx={{ borderColor: jobPostId === jobPost.id ? "info.main" : "" }}
    >
      <CardActionArea onClick={() => handleJobPostChange(jobPost.id)}>
        <CardContent sx={{ p: 2 }}>
          <Chip
            color="info"
            label={t("rider.jobPosts.newJobPost")}
            size="small"
            sx={{ fontWeight: 500 }}
          />

          <Typography variant="h6" component="div" sx={{ mt: 1 }}>
            {jobPost.title}
          </Typography>

          <Box sx={{ mt: 1 }}>
            <Typography color="textSecondary" variant="body2" component="div">
              {jobPost.restaurant?.name}
            </Typography>

            <Typography color="textSecondary" variant="body2" component="div">
              {jobPost.restaurant?.postcode} - {jobPost.restaurant?.city}
            </Typography>
          </Box>

          <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
            {jobPost.salary && (
              <Chip
                label={t("rider.jobPosts.salaryYear", {
                  amount: formatCurrency(jobPost.salary),
                })}
                size="small"
                sx={{ fontWeight: 500 }}
              />
            )}

            <Chip
              color="success"
              label={t(employmentType)}
              size="small"
              icon={<CheckIcon />}
              sx={{ fontWeight: 500 }}
            />
          </Stack>

          <Stack
            direction="row"
            spacing={1}
            sx={{ mt: 1, alignItems: "center" }}
          >
            <SendIcon color="info" fontSize="small" />

            <Typography color="textSecondary" variant="body2" component="div">
              {t("rider.jobPosts.applyNow")}
            </Typography>
          </Stack>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
