import CloseIcon from "@mui/icons-material/Close";
import {
  Alert,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  useMediaQuery,
} from "@mui/material";
import { useRestaurant } from "@partner/contexts/RestaurantProvider";
import { useGetJobPost } from "@partner/hooks/restaurants/job-posts/useGetJobPost";
import { useTranslation } from "react-i18next";

import EditJobPostForm from "../EditJobPostForm";

import Spinner from "@/components/common/Spinner";

type EditJobPostDialogProps = {
  jobPostId: string | null;
  openEditJobPostDialog: boolean;
  setOpenEditJobPostDialog: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function EditJobPostDialog({
  jobPostId,
  openEditJobPostDialog,
  setOpenEditJobPostDialog,
}: EditJobPostDialogProps) {
  const { t } = useTranslation();
  const { restaurantData } = useRestaurant();

  const {
    data: jobPostData,
    isLoading: isJobPostLoading,
    error: jobPostError,
  } = useGetJobPost({
    restaurantId: restaurantData.data.id,
    jobPostId,
    enabled: openEditJobPostDialog,
  });

  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("lg"));

  return (
    <Dialog
      open={openEditJobPostDialog}
      onClose={() => setOpenEditJobPostDialog(false)}
      fullWidth={!isMobile}
      fullScreen={isMobile}
      disableRestoreFocus
    >
      <Stack spacing={2} sx={{ p: 0 }}>
        <Stack direction="row" sx={{ justifyContent: "space-between", p: 2 }}>
          <DialogTitle sx={{ p: 0, fontWeight: 700 }}>
            {t("partner.jobPosts.editJobPost")}
          </DialogTitle>

          <IconButton
            color="inherit"
            aria-label={t("common.close")}
            onClick={() => setOpenEditJobPostDialog(false)}
            sx={{ p: 0 }}
          >
            <CloseIcon />
          </IconButton>
        </Stack>

        <DialogContent sx={{ p: 2 }}>
          {isJobPostLoading && <Spinner />}

          {!isJobPostLoading && jobPostError && (
            <Alert severity="error">{jobPostError.message}</Alert>
          )}

          {!isJobPostLoading && !jobPostError && (
            <EditJobPostForm
              jobPost={jobPostData?.data}
              setOpenEditJobPostDialog={setOpenEditJobPostDialog}
            />
          )}
        </DialogContent>
      </Stack>
    </Dialog>
  );
}
