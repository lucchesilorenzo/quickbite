import CloseIcon from "@mui/icons-material/Close";
import { IconButton, Stack, Typography, useMediaQuery } from "@mui/material";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import { Trans, useTranslation } from "react-i18next";

import EditLocationForm from "../EditLocationForm";

import { useAddress } from "@/contexts/AddressProvider";

type EditLocationDialogProps = {
  openEditLocationDialog: boolean;
  onCloseDialogs: () => void;
};

export default function EditLocationDialog({
  openEditLocationDialog,
  onCloseDialogs,
}: EditLocationDialogProps) {
  const { t } = useTranslation();
  const { currentAddress } = useAddress();

  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("md"));

  return (
    <Dialog
      open={openEditLocationDialog}
      onClose={onCloseDialogs}
      fullWidth={!isMobile}
      fullScreen={isMobile}
      disableRestoreFocus
    >
      <Stack spacing={2} sx={{ p: 2 }}>
        <Stack direction="row" sx={{ justifyContent: "space-between" }}>
          <DialogTitle sx={{ p: 0, fontWeight: 700 }}>
            {t("common.helpUsFindYou")}
          </DialogTitle>

          <IconButton
            color="inherit"
            aria-label={t("common.close")}
            onClick={onCloseDialogs}
            sx={{ p: 0 }}
          >
            <CloseIcon />
          </IconButton>
        </Stack>

        <DialogContent sx={{ p: 0 }}>
          <Stack spacing={1}>
            <DialogContentText>
              <Trans
                i18nKey="common.editLocationDescription"
                values={{ address: currentAddress?.display_name }}
                components={{
                  bold: (
                    <Typography component="span" sx={{ fontWeight: 700 }} />
                  ),
                }}
              />
            </DialogContentText>

            <EditLocationForm onCloseDialogs={onCloseDialogs} />
          </Stack>
        </DialogContent>
      </Stack>
    </Dialog>
  );
}
