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
import { useTranslation } from "react-i18next";

import { useUpdateJobApplicationStatus } from "../../hooks/restaurants/job-applications/useUpdateJobApplicationStatus";

type ConfirmJobApplicationDialogProps = {
  jobApplicationId: string | null;
  openConfirmJobApplicationDialog: boolean;
  setOpenConfirmJobApplicationDialog: React.Dispatch<
    React.SetStateAction<boolean>
  >;
};

export default function ConfirmJobApplicationDialog({
  jobApplicationId,
  openConfirmJobApplicationDialog,
  setOpenConfirmJobApplicationDialog,
}: ConfirmJobApplicationDialogProps) {
  const { t } = useTranslation();

  const { mutate: updateJobApplicationStatus, isPending: isConfirming } =
    useUpdateJobApplicationStatus({
      jobApplicationId,
      setOpenConfirmJobApplicationDialog,
    });

  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("lg"));

  function handleConfirmJobApplication() {
    updateJobApplicationStatus({ status: "accepted" });
  }

  return (
    <Dialog
      open={openConfirmJobApplicationDialog}
      onClose={() => setOpenConfirmJobApplicationDialog(false)}
      fullWidth={!isMobile}
      fullScreen={isMobile}
      disableRestoreFocus
    >
      <Stack spacing={2} sx={{ p: 2 }}>
        <Stack direction="row" sx={{ justifyContent: "space-between" }}>
          <DialogTitle sx={{ p: 0, fontWeight: 700 }}>
            {t("partner.jobApplications.confirmJobApplication")}
          </DialogTitle>

          <IconButton
            color="inherit"
            aria-label={t("common.close")}
            onClick={() => setOpenConfirmJobApplicationDialog(false)}
            sx={{ p: 0 }}
          >
            <CloseIcon />
          </IconButton>
        </Stack>

        <DialogContent sx={{ p: 0 }}>
          {t("partner.jobApplications.confirmJobApplicationDescription")}
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpenConfirmJobApplicationDialog(false)}>
            {t("common.cancel")}
          </Button>

          <Button
            onClick={handleConfirmJobApplication}
            loading={isConfirming}
            loadingIndicator={t("common.confirming")}
          >
            {t("common.confirm")}
          </Button>
        </DialogActions>
      </Stack>
    </Dialog>
  );
}
