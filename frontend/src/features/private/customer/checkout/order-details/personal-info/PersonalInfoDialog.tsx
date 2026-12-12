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

import PersonalInfoForm from "./PersonalInfoForm";

type PersonalInfoDialogProps = {
  openPersonalInfoDialog: boolean;
  setOpenPersonalInfoDialog: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function PersonalInfoDialog({
  openPersonalInfoDialog,
  setOpenPersonalInfoDialog,
}: PersonalInfoDialogProps) {
  const { t } = useTranslation();

  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("lg"));

  return (
    <Dialog
      open={openPersonalInfoDialog}
      onClose={() => setOpenPersonalInfoDialog(false)}
      fullWidth={!isMobile}
      fullScreen={isMobile}
      disableRestoreFocus
    >
      <Stack spacing={2} sx={{ p: 2 }}>
        <Stack direction="row" sx={{ justifyContent: "space-between" }}>
          <DialogTitle sx={{ p: 0, fontWeight: 700 }}>
            {t("customer.checkout.yourData")}
          </DialogTitle>

          <IconButton
            color="inherit"
            aria-label={t("common.close")}
            onClick={() => setOpenPersonalInfoDialog(false)}
            sx={{ p: 0 }}
          >
            <CloseIcon />
          </IconButton>
        </Stack>

        <DialogContent sx={{ p: 1 }}>
          <PersonalInfoForm
            setOpenPersonalInfoDialog={setOpenPersonalInfoDialog}
          />
        </DialogContent>
      </Stack>
    </Dialog>
  );
}
