import CloseIcon from "@mui/icons-material/Close";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import { useTranslation } from "react-i18next";

type DeliveryFeeDialogProps = {
  openDeliveryFeeDialog: boolean;
  setOpenDeliveryFeeDialog: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function DeliveryFeeDialog({
  openDeliveryFeeDialog,
  setOpenDeliveryFeeDialog,
}: DeliveryFeeDialogProps) {
  const { t } = useTranslation();

  return (
    <Dialog
      open={openDeliveryFeeDialog}
      onClose={() => setOpenDeliveryFeeDialog(false)}
      fullWidth
      disableRestoreFocus
    >
      <Stack spacing={2} sx={{ p: 2 }}>
        <Stack direction="row" sx={{ justifyContent: "space-between" }}>
          <DialogTitle sx={{ p: 0, fontWeight: 700 }}>
            {t("common.deliveryFee")}
          </DialogTitle>

          <IconButton
            color="inherit"
            aria-label={t("common.close")}
            onClick={() => setOpenDeliveryFeeDialog(false)}
            sx={{ p: 0 }}
          >
            <CloseIcon />
          </IconButton>
        </Stack>

        <DialogContent sx={{ p: 0 }}>
          <Typography sx={{ mb: 2 }}>
            {t("checkout.deliveryFeeDescription")}
          </Typography>
        </DialogContent>
      </Stack>
    </Dialog>
  );
}
