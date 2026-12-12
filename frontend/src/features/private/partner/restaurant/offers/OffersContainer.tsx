import { useState } from "react";

import PlusIcon from "@mui/icons-material/Add";
import { Box, Button } from "@mui/material";
import { useTranslation } from "react-i18next";

import AddOfferDialog from "./AddOfferDialog";
import OffersList from "./OffersList";

export default function OffersContainer() {
  const { t } = useTranslation();
  const [openAddOfferDialog, setOpenAddOfferDialog] = useState(false);

  return (
    <Box>
      <Button
        variant="contained"
        startIcon={<PlusIcon />}
        sx={{ mb: 3 }}
        onClick={() => setOpenAddOfferDialog(true)}
      >
        {t("partner.offers.addOffer")}
      </Button>

      <OffersList />

      <AddOfferDialog
        openAddOfferDialog={openAddOfferDialog}
        setOpenAddOfferDialog={setOpenAddOfferDialog}
      />
    </Box>
  );
}
