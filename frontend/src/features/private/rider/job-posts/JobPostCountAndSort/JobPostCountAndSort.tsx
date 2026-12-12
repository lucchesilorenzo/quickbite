import { Box, Link, Stack, Typography } from "@mui/material";
import { useJobPosts } from "@rider/contexts/JobPostsProvider";
import { useTranslation } from "react-i18next";

export default function JobPostCountAndSort() {
  const { t } = useTranslation();
  const { jobPostPages, sortBy, handleApplySort } = useJobPosts();

  const isAsc = sortBy === "asc";
  const isDesc = sortBy === "desc";

  return (
    <Box sx={{ mb: 2 }}>
      <Typography
        component="h1"
        variant="body2"
        color="textSecondary"
        sx={{ mb: 2 }}
      >
        {t("rider.jobPosts.searchResults")}
      </Typography>

      <Stack
        direction="row"
        spacing={1}
        sx={{ alignItems: "center", justifyContent: "space-between" }}
      >
        <Stack direction="row" spacing={1}>
          <Typography variant="body2">{t("rider.jobPosts.sortBy")}</Typography>

          <Link
            component="button"
            color={isDesc ? "inherit" : "info"}
            underline={isDesc ? "none" : "hover"}
            variant="body2"
            onClick={() => handleApplySort("desc")}
            sx={{
              textTransform: "lowercase",
              fontWeight: isDesc ? 500 : undefined,
              cursor: isDesc ? "default" : "pointer",
            }}
          >
            {t("rider.jobPosts.latest")}
          </Link>

          <Typography
            variant="body2"
            color="textSecondary"
            sx={{ fontWeight: 500 }}
          >
            -
          </Typography>

          <Link
            component="button"
            color={isAsc ? "inherit" : "info"}
            underline={isAsc ? "none" : "hover"}
            variant="body2"
            onClick={() => handleApplySort("asc")}
            sx={{
              textTransform: "lowercase",
              fontWeight: isAsc ? 500 : undefined,
              cursor: isAsc ? "default" : "pointer",
            }}
          >
            {t("rider.jobPosts.oldest")}
          </Link>
        </Stack>

        {jobPostPages && jobPostPages.length > 0 && (
          <Box>
            <Typography variant="body2" color="textSecondary">
              {t("rider.jobPosts.jobPost", { count: jobPostPages.length })}
            </Typography>
          </Box>
        )}
      </Stack>
    </Box>
  );
}
