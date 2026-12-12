import CloseIcon from "@mui/icons-material/Close";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  useMediaQuery,
} from "@mui/material";
import { useTranslation } from "react-i18next";

import EditOfferForm from "./EditOfferForm";

import { OfferResource } from "@/api/backend/models";

type EditOfferDialogProps = {
  offer: OfferResource;
  openEditOfferDialog: boolean;
  setOpenEditOfferDialog: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function EditOfferDialog({
  offer,
  openEditOfferDialog,
  setOpenEditOfferDialog,
}: EditOfferDialogProps) {
  const { t } = useTranslation();
  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("lg"));

  return (
    <Dialog
      open={openEditOfferDialog}
      onClose={() => setOpenEditOfferDialog(false)}
      fullWidth={!isMobile}
      fullScreen={isMobile}
      disableRestoreFocus
    >
      <Stack spacing={2} sx={{ p: 2 }}>
        <Stack direction="row" sx={{ justifyContent: "space-between" }}>
          <DialogTitle sx={{ p: 0, fontWeight: 700 }}>
            {t("partner.offers.editOffer")}
          </DialogTitle>

          <IconButton
            color="inherit"
            aria-label={t("common.close")}
            onClick={() => setOpenEditOfferDialog(false)}
            sx={{ p: 0 }}
          >
            <CloseIcon />
          </IconButton>
        </Stack>

        <DialogContent sx={{ p: 1 }}>
          <EditOfferForm
            offer={offer}
            setOpenEditOfferDialog={setOpenEditOfferDialog}
          />
        </DialogContent>
      </Stack>
    </Dialog>
  );
}
