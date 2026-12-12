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
import { GridRowId } from "@mui/x-data-grid";
import { useRestaurant } from "@partner/contexts/RestaurantProvider";
import { useDeleteJobPosts } from "@partner/hooks/restaurants/job-posts/useDeleteJobPosts";
import { useTranslation } from "react-i18next";

type DeleteJobPostDialogProps = {
  jobPostIds?: Set<GridRowId>;
  openDeleteJobPostsDialog: boolean;
  setOpenDeleteJobPostsDialog: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function DeleteJobPostDialog({
  jobPostIds,
  openDeleteJobPostsDialog,
  setOpenDeleteJobPostsDialog,
}: DeleteJobPostDialogProps) {
  const { t } = useTranslation();
  const { restaurantData } = useRestaurant();

  const { mutate: deleteJobPosts, isPending: isDeleting } = useDeleteJobPosts({
    restaurantId: restaurantData.data.id,
    jobPostIds,
    setOpenDeleteJobPostsDialog,
  });

  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("lg"));

  function handleDeleteJobPosts() {
    deleteJobPosts();
  }

  return (
    <Dialog
      open={openDeleteJobPostsDialog}
      onClose={() => setOpenDeleteJobPostsDialog(false)}
      fullWidth={!isMobile}
      fullScreen={isMobile}
      disableRestoreFocus
    >
      <Stack spacing={2} sx={{ p: 2 }}>
        <Stack direction="row" sx={{ justifyContent: "space-between" }}>
          <DialogTitle sx={{ p: 0, fontWeight: 700 }}>
            {t("partner.jobPosts.deleteJobPosts")}
          </DialogTitle>

          <IconButton
            color="inherit"
            aria-label={t("common.close")}
            onClick={() => setOpenDeleteJobPostsDialog(false)}
            sx={{ p: 0 }}
          >
            <CloseIcon />
          </IconButton>
        </Stack>

        <DialogContent sx={{ p: 0 }}>
          {t("partner.jobPosts.deleteJobPostsDescription")}
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpenDeleteJobPostsDialog(false)}>
            {t("common.cancel")}
          </Button>

          <Button
            onClick={handleDeleteJobPosts}
            disabled={!jobPostIds?.size}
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
