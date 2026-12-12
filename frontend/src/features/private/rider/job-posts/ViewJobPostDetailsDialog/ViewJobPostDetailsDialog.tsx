import CloseIcon from "@mui/icons-material/Close";
import {
  Alert,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
} from "@mui/material";
import { useJobPosts } from "@rider/contexts/JobPostsProvider";
import { useGetJobPost } from "@rider/hooks/job-posts/useGetJobPost";
import { useTranslation } from "react-i18next";

import JobPostDetails from "../JobPostDetails";

import Spinner from "@/components/common/Spinner";

export default function ViewJobPostDetailsDialog() {
  const { t } = useTranslation();
  const { jobPostId, handleJobPostChange } = useJobPosts();

  const {
    data: jobPostData,
    isLoading: isLoadingJobPost,
    error: jobPostError,
  } = useGetJobPost({ jobPostId });

  return (
    <Dialog
      open={!!jobPostId}
      onClose={() => handleJobPostChange(null)}
      fullScreen
      disableRestoreFocus
    >
      <Stack spacing={2} sx={{ p: 2 }}>
        <Stack direction="row" sx={{ justifyContent: "space-between" }}>
          <DialogTitle sx={{ p: 0, fontWeight: 700 }}>
            {t("rider.jobPosts.jobPostDetails")}
          </DialogTitle>

          <IconButton
            color="inherit"
            aria-label={t("common.close")}
            onClick={() => handleJobPostChange(null)}
            sx={{ p: 0 }}
          >
            <CloseIcon />
          </IconButton>
        </Stack>

        <DialogContent sx={{ p: 1 }}>
          {isLoadingJobPost && <Spinner />}

          {!isLoadingJobPost && jobPostError && (
            <Alert severity="error">{jobPostError.message}</Alert>
          )}

          {!isLoadingJobPost && !jobPostError && jobPostData?.data && (
            <JobPostDetails jobPost={jobPostData.data} />
          )}
        </DialogContent>
      </Stack>
    </Dialog>
  );
}
