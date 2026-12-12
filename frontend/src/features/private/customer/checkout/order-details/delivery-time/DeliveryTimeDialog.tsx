import CloseIcon from "@mui/icons-material/Close";
import {
  Alert,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
} from "@mui/material";
import { useTranslation } from "react-i18next";

import { useCheckout } from "../../../contexts/CheckoutProvider";
import DeliveryTimeForm from "./DeliveryTimeForm";

import Spinner from "@/components/common/Spinner";

type DeliveryTimeDialogProps = {
  openDeliveryTimeDialog: boolean;
  setOpenDeliveryTimeDialog: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function DeliveryTimeDialog({
  openDeliveryTimeDialog,
  setOpenDeliveryTimeDialog,
}: DeliveryTimeDialogProps) {
  const { t } = useTranslation();
  const { isLoadingDeliverySlots, deliverySlotsError } = useCheckout();

  return (
    <Dialog
      open={openDeliveryTimeDialog}
      onClose={() => setOpenDeliveryTimeDialog(false)}
      fullWidth
      disableRestoreFocus
    >
      <Stack spacing={2}>
        <Stack direction="row" sx={{ justifyContent: "space-between", p: 2 }}>
          <DialogTitle sx={{ p: 0, fontWeight: 700 }}>
            {t("customer.checkout.deliveryTime")}
          </DialogTitle>

          <IconButton
            color="inherit"
            aria-label={t("common.close")}
            onClick={() => setOpenDeliveryTimeDialog(false)}
            sx={{ p: 0 }}
          >
            <CloseIcon />
          </IconButton>
        </Stack>

        <DialogContent sx={{ p: 0 }}>
          {isLoadingDeliverySlots && <Spinner />}

          {!isLoadingDeliverySlots && deliverySlotsError && (
            <Alert severity="error">{deliverySlotsError.message}</Alert>
          )}

          {!isLoadingDeliverySlots && !deliverySlotsError && (
            <DeliveryTimeForm
              setOpenDeliveryTimeDialog={setOpenDeliveryTimeDialog}
            />
          )}
        </DialogContent>
      </Stack>
    </Dialog>
  );
}
