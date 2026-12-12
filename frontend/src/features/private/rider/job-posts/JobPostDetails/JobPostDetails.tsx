import BusinessCenterIcon from "@mui/icons-material/BusinessCenter";
import CheckIcon from "@mui/icons-material/Check";
import DeliveryDiningIcon from "@mui/icons-material/DeliveryDining";
import PaymentsIcon from "@mui/icons-material/Payments";
import {
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Chip,
  Divider,
  Stack,
  Typography,
} from "@mui/material";
import { employmentTypes } from "@private/shared/lib/data/job-posts.data";
import { vehicles } from "@private/shared/lib/data/vehicles.data";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

import JobPostDescription from "../JobPostDescription";

import { JobPostResource } from "@/api/backend/models";
import { formatCurrency } from "@/lib/utils/formatting.utils";

type JobPostDetailsProps = {
  jobPost?: JobPostResource;
};

export default function JobPostDetails({ jobPost }: JobPostDetailsProps) {
  const { t } = useTranslation();

  const employmentType = employmentTypes.find(
    (option) => option.value === jobPost?.employment_type,
  )?.label;

  const vehicleType = vehicles.find(
    (option) => option.value === jobPost?.vehicle_type,
  )?.label;

  const jobPostDetails = [
    {
      icon: PaymentsIcon,
      label: "rider.jobPosts.salary",
      value:
        jobPost?.salary &&
        t("rider.jobPosts.salaryYear", {
          amount: formatCurrency(jobPost.salary),
        }),
    },
    {
      icon: BusinessCenterIcon,
      label: "rider.jobPosts.employmentType",
      value: t(employmentType ?? ""),
    },
    {
      icon: DeliveryDiningIcon,
      label: "rider.jobPosts.vehicleType",
      value: t(vehicleType ?? ""),
    },
  ];

  return (
    <Card variant="outlined">
      <CardHeader
        data-testid="job-post-details-header"
        title={
          <Typography variant="h5" sx={{ my: 1, fontWeight: 500 }}>
            {jobPost?.title}
          </Typography>
        }
        subheader={
          <Box>
            <Typography variant="body2">{jobPost?.restaurant?.name}</Typography>

            <Typography variant="body2" color="textSecondary" gutterBottom>
              {jobPost?.restaurant?.postcode} - {jobPost?.restaurant?.city}
            </Typography>

            {jobPost?.salary && (
              <Typography variant="body1" color="textPrimary" gutterBottom>
                {t("rider.jobPosts.salaryYear", {
                  amount: formatCurrency(jobPost.salary),
                })}
              </Typography>
            )}

            <Button
              disabled={jobPost?.already_applied}
              component={Link}
              to={`/rider/job-posts/${jobPost?.id}/apply`}
              variant="contained"
              color="info"
            >
              {t("rider.jobPosts.applyNow")}
            </Button>
          </Box>
        }
      />

      <Divider />

      <Box
        data-testid="job-post-details"
        sx={{ maxHeight: 600, overflowY: "auto" }}
      >
        <CardContent>
          <Box>
            <Typography variant="h6" gutterBottom>
              {t("rider.jobPosts.jobPostDetails")}
            </Typography>

            <Stack spacing={4}>
              {jobPostDetails.map(({ icon: Icon, label, value }) => {
                if (!value) return null;

                return (
                  <Stack key={label} direction="row" spacing={1}>
                    <Icon fontSize="inherit" />

                    <Stack spacing={1}>
                      <Typography variant="body2" sx={{ fontWeight: 500 }}>
                        {t(label)}
                      </Typography>

                      <Chip
                        icon={<CheckIcon />}
                        color="success"
                        label={value}
                        size="small"
                        sx={{ fontWeight: 500 }}
                      />
                    </Stack>
                  </Stack>
                );
              })}
            </Stack>
          </Box>
        </CardContent>

        <Divider />

        <CardContent>
          <Box>
            <Typography variant="h6" gutterBottom>
              {t("rider.jobPosts.completeDescription")}
            </Typography>

            <JobPostDescription description={jobPost?.description_html} />
          </Box>
        </CardContent>
      </Box>
    </Card>
  );
}
