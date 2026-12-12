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
import { useDeleteOffer } from "@partner/hooks/restaurants/offers/useDeleteOffer";
import { useTranslation } from "react-i18next";

import { OfferResource } from "@/api/backend/models";

type DeleteOfferDialogProps = {
  offer: OfferResource;
  openDeleteOfferDialog: boolean;
  setOpenDeleteOfferDialog: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function DeleteOfferDialog({
  offer,
  openDeleteOfferDialog,
  setOpenDeleteOfferDialog,
}: DeleteOfferDialogProps) {
  const { t } = useTranslation();
  const { restaurantData } = useRestaurant();

  const { mutate: deleteOffer, isPending: isDeleting } = useDeleteOffer({
    restaurantId: restaurantData.data.id,
    offerId: offer.id,
    setOpenDeleteOfferDialog,
  });

  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("lg"));

  function handleDeleteOffer() {
    deleteOffer();
  }

  return (
    <Dialog
      open={openDeleteOfferDialog}
      onClose={() => setOpenDeleteOfferDialog(false)}
      fullWidth={!isMobile}
      fullScreen={isMobile}
      disableRestoreFocus
    >
      <Stack spacing={2} sx={{ p: 2 }}>
        <Stack direction="row" sx={{ justifyContent: "space-between" }}>
          <DialogTitle sx={{ p: 0, fontWeight: 700 }}>
            {t("partner.offers.deleteOffer")}
          </DialogTitle>

          <IconButton
            color="inherit"
            aria-label={t("common.close")}
            onClick={() => setOpenDeleteOfferDialog(false)}
            sx={{ p: 0 }}
          >
            <CloseIcon />
          </IconButton>
        </Stack>

        <DialogContent sx={{ p: 0 }}>
          {t("partner.offers.areYouSureDeleteOffer")}
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpenDeleteOfferDialog(false)}>
            {t("common.cancel")}
          </Button>

          <Button
            onClick={handleDeleteOffer}
            disabled={isDeleting}
            loading={isDeleting}
            loadingIndicator={t("partner.offers.deleting")}
            autoFocus
          >
            {t("common.confirm")}
          </Button>
        </DialogActions>
      </Stack>
    </Dialog>
  );
}
