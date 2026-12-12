import { useState } from "react";

import PlusIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";
import {
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  useMediaQuery,
} from "@mui/material";
import { useTranslation } from "react-i18next";

import AddMenuCategoryForm from "./AddMenuCategoryForm";

export default function AddMenuCategoryDialog() {
  const { t } = useTranslation();

  const [openAddMenuCategoryDialog, setOpenAddMenuCategoryDialog] =
    useState(false);

  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("lg"));

  return (
    <>
      <Button
        variant="contained"
        onClick={() => setOpenAddMenuCategoryDialog(true)}
        startIcon={<PlusIcon />}
        sx={{ mt: 1 }}
      >
        {t("partner.menu.addMenuCategory")}
      </Button>

      <Dialog
        open={openAddMenuCategoryDialog}
        onClose={() => setOpenAddMenuCategoryDialog(false)}
        fullWidth={!isMobile}
        fullScreen={isMobile}
        disableRestoreFocus
      >
        <Stack spacing={2} sx={{ p: 2 }}>
          <Stack direction="row" sx={{ justifyContent: "space-between" }}>
            <DialogTitle sx={{ p: 0, fontWeight: 700 }}>
              {t("partner.menu.addMenuCategory")}
            </DialogTitle>

            <IconButton
              color="inherit"
              aria-label={t("common.close")}
              onClick={() => setOpenAddMenuCategoryDialog(false)}
              sx={{ p: 0 }}
            >
              <CloseIcon />
            </IconButton>
          </Stack>

          <DialogContent sx={{ p: 1 }}>
            <AddMenuCategoryForm
              setOpenAddMenuCategoryDialog={setOpenAddMenuCategoryDialog}
            />
          </DialogContent>
        </Stack>
      </Dialog>
    </>
  );
}
