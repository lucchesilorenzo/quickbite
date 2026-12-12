import { useState } from "react";

import DeleteIcon from "@mui/icons-material/Delete";
import {
  Button,
  Divider,
  IconButton,
  Stack,
  useMediaQuery,
} from "@mui/material";
import { yellow } from "@mui/material/colors";
import { useTranslation } from "react-i18next";

import DeleteOfferDialog from "./DeleteOfferDialog";
import EditOfferDialog from "./EditOfferDialog";

import { OfferResource } from "@/api/backend/models";
import { formatCurrency } from "@/lib/utils/formatting.utils";

type OffersItemProps = {
  offer: OfferResource;
  hasSibling: boolean;
};

export default function OffersItem({ offer, hasSibling }: OffersItemProps) {
  const { t } = useTranslation();
  const [openEditOfferDialog, setOpenEditOfferDialog] = useState(false);
  const [openDeleteOfferDialog, setOpenDeleteOfferDialog] = useState(false);

  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("sm"));

  return (
    <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
      <Button
        variant="contained"
        color="inherit"
        size="large"
        sx={{
          width: 350,
          bgcolor: yellow[700],
          borderRadius: 3,
          fontWeight: 700,
          textTransform: "none",
        }}
        disableElevation
        onClick={() => setOpenEditOfferDialog(true)}
      >
        {Number(offer.discount_rate) * 100}%{" "}
        {t("partner.offers.off", {
          amount: formatCurrency(offer.min_discount_amount),
        })}
      </Button>

      <IconButton
        aria-label={t("partner.offers.deleteOffer")}
        color="error"
        onClick={() => setOpenDeleteOfferDialog(true)}
      >
        <DeleteIcon />
      </IconButton>

      {!isMobile && hasSibling && <Divider orientation="vertical" flexItem />}

      <EditOfferDialog
        offer={offer}
        openEditOfferDialog={openEditOfferDialog}
        setOpenEditOfferDialog={setOpenEditOfferDialog}
      />

      <DeleteOfferDialog
        offer={offer}
        openDeleteOfferDialog={openDeleteOfferDialog}
        setOpenDeleteOfferDialog={setOpenDeleteOfferDialog}
      />
    </Stack>
  );
}
