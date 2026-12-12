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
import { useTranslation } from "react-i18next";

import { useDeleteStaffMember } from "../../hooks/restaurants/staff/useDeleteStaffMember";

import { UserResource } from "@/api/backend/models";

type DeleteStaffDialogProps = {
  staffMember?: UserResource;
  openDeleteStaffDialog: boolean;
  setOpenDeleteStaffDialog: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function DeleteStaffDialog({
  staffMember,
  openDeleteStaffDialog,
  setOpenDeleteStaffDialog,
}: DeleteStaffDialogProps) {
  const { t } = useTranslation();
  const { restaurantData } = useRestaurant();

  const { mutate: deleteJobPost, isPending: isDeleting } = useDeleteStaffMember(
    {
      restaurantId: restaurantData.data.id,
      staffId: staffMember?.id,
      setOpenDeleteStaffDialog,
    },
  );

  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("lg"));

  function handleDeleteJobPost() {
    deleteJobPost();
  }

  return (
    <Dialog
      open={openDeleteStaffDialog}
      onClose={() => setOpenDeleteStaffDialog(false)}
      fullWidth={!isMobile}
      fullScreen={isMobile}
      disableRestoreFocus
    >
      <Stack spacing={2} sx={{ p: 2 }}>
        <Stack direction="row" sx={{ justifyContent: "space-between" }}>
          <DialogTitle sx={{ p: 0, fontWeight: 700 }}>
            {t("partner.staff.terminateCollaboration")}
          </DialogTitle>

          <IconButton
            color="inherit"
            aria-label={t("common.close")}
            onClick={() => setOpenDeleteStaffDialog(false)}
            sx={{ p: 0 }}
          >
            <CloseIcon />
          </IconButton>
        </Stack>

        <DialogContent sx={{ p: 0 }}>
          {t("partner.staff.areYouSureTerminate", {
            name: `${staffMember?.first_name} ${staffMember?.last_name}`,
          })}
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpenDeleteStaffDialog(false)}>
            {t("common.cancel")}
          </Button>

          <Button
            onClick={handleDeleteJobPost}
            loading={isDeleting}
            loadingIndicator={t("partner.staff.deleting")}
          >
            {t("common.confirm")}
          </Button>
        </DialogActions>
      </Stack>
    </Dialog>
  );
}
