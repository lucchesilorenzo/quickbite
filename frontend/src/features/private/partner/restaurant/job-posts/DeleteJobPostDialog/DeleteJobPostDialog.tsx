import CloseIcon from "@mui/icons-material/Close";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  useMediaQuery,
} from "@mui/material";
import { useRestaurant } from "@partner/contexts/RestaurantProvider";
import { useDeleteJobPost } from "@partner/hooks/restaurants/job-posts/useDeleteJobPost";
import { useTranslation } from "react-i18next";

type DeleteJobPostDialogProps = {
  jobPostId: string | null;
  openDeleteJobPostDialog: boolean;
  setOpenDeleteJobPostDialog: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function DeleteJobPostDialog({
  jobPostId,
  openDeleteJobPostDialog,
  setOpenDeleteJobPostDialog,
}: DeleteJobPostDialogProps) {
  const { t } = useTranslation();
  const { restaurantData } = useRestaurant();

  const { mutate: deleteJobPost, isPending: isDeleting } = useDeleteJobPost({
    restaurantId: restaurantData.data.id,
    jobPostId,
    setOpenDeleteJobPostDialog,
  });

  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("lg"));

  function handleDeleteJobPost() {
    deleteJobPost();
  }

  return (
    <Dialog
      open={openDeleteJobPostDialog}
      onClose={() => setOpenDeleteJobPostDialog(false)}
      fullWidth={!isMobile}
      fullScreen={isMobile}
      disableRestoreFocus
    >
      <Stack spacing={2} sx={{ p: 2 }}>
        <Stack direction="row" sx={{ justifyContent: "space-between" }}>
          <DialogTitle sx={{ p: 0, fontWeight: 700 }}>
            {t("partner.jobPosts.deleteJobPost")}
          </DialogTitle>

          <IconButton
            color="inherit"
            aria-label={t("common.close")}
            onClick={() => setOpenDeleteJobPostDialog(false)}
            sx={{ p: 0 }}
          >
            <CloseIcon />
          </IconButton>
        </Stack>

        <DialogContent sx={{ p: 0 }}>
          {t("partner.jobPosts.deleteJobPostDescription")}
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpenDeleteJobPostDialog(false)}>
            {t("common.cancel")}
          </Button>

          <Button
            onClick={handleDeleteJobPost}
            loading={isDeleting}
            loadingIndicator={t("common.deleting")}
          >
            {t("common.confirm")}
          </Button>
        </DialogActions>
      </Stack>
    </Dialog>
  );
}
