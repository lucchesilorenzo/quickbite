import { useEffect } from "react";

import {
  Alert,
  Box,
  CircularProgress,
  Stack,
  useMediaQuery,
} from "@mui/material";
import { useJobPosts } from "@rider/contexts/JobPostsProvider";
import { useTranslation } from "react-i18next";
import { useInView } from "react-intersection-observer";

import JobPostItem from "../JobPostItem";
import ViewJobPostDetailsDialog from "../ViewJobPostDetailsDialog";

import Spinner from "@/components/common/Spinner";

export default function JobPostList() {
  const { t } = useTranslation();
  const {
    jobPostPages,
    isLoadingJobPosts,
    jobPostsError,
    isFetchingNextPage,
    fetchNextPage,
  } = useJobPosts();

  const { ref, inView } = useInView();
  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("md"));

  useEffect(() => {
    if (inView) {
      fetchNextPage();
    }
  }, [inView, fetchNextPage]);

  if (isLoadingJobPosts) {
    return <Spinner />;
  }

  if (jobPostsError) {
    return <Alert severity="error">{jobPostsError.message}</Alert>;
  }

  if (!jobPostPages?.length) {
    return (
      <Alert severity="error">{t("rider.jobPosts.noJobPostsFound")}</Alert>
    );
  }

  return (
    <Stack spacing={2}>
      {jobPostPages.map((jobPost) => (
        <JobPostItem key={jobPost.id} jobPost={jobPost} />
      ))}

      <Box ref={ref} sx={{ alignSelf: "center" }}>
        {isFetchingNextPage && (
          <CircularProgress
            aria-label={t("rider.jobPosts.fetchingMore")}
            size={30}
          />
        )}
      </Box>

      {isMobile && <ViewJobPostDetailsDialog />}
    </Stack>
  );
}
