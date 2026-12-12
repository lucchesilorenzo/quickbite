import CloseIcon from "@mui/icons-material/Close";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { useTranslation } from "react-i18next";

import OrderNotesForm from "./OrderNotesForm";

type OrderNotesDialogProps = {
  openOrderNotesDialog: boolean;
  setOpenOrderNotesDialog: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function OrderNotesDialog({
  openOrderNotesDialog,
  setOpenOrderNotesDialog,
}: OrderNotesDialogProps) {
  const { t } = useTranslation();

  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("lg"));

  return (
    <Dialog
      open={openOrderNotesDialog}
      onClose={() => setOpenOrderNotesDialog(false)}
      fullWidth={!isMobile}
      fullScreen={isMobile}
      disableRestoreFocus
    >
      <Stack spacing={2} sx={{ p: 2 }}>
        <Stack direction="row" sx={{ justifyContent: "space-between" }}>
          <DialogTitle sx={{ p: 0, fontWeight: 700 }}>
            {t("customer.checkout.orderNotes")}
          </DialogTitle>

          <IconButton
            color="inherit"
            aria-label={t("common.close")}
            onClick={() => setOpenOrderNotesDialog(false)}
            sx={{ p: 0 }}
          >
            <CloseIcon />
          </IconButton>
        </Stack>

        <DialogContent sx={{ p: 0 }}>
          <Typography variant="body1" sx={{ mb: 2 }}>
            {t("customer.checkout.orderNotesDescription")}
          </Typography>

          <OrderNotesForm setOpenOrderNotesDialog={setOpenOrderNotesDialog} />
        </DialogContent>
      </Stack>
    </Dialog>
  );
}
