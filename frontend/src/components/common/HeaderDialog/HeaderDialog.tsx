import { useState } from "react";

import CloseIcon from "@mui/icons-material/Close";
import MenuIcon from "@mui/icons-material/Menu";
import {
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  useMediaQuery,
} from "@mui/material";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

import LanguageSwitchPicker from "../LanguageSwitchPicker";

import { headerDialogOptions } from "@/lib/data/navigation.data";

export default function HeaderDialog() {
  const { t } = useTranslation();

  const [openHeaderDialog, setOpenHeaderDialog] = useState(false);

  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("md"));

  return (
    <>
      <Stack direction="row" sx={{ gap: 1 }}>
        <LanguageSwitchPicker />

        <IconButton
          color="inherit"
          aria-label={t("common.menu")}
          onClick={() => setOpenHeaderDialog(true)}
        >
          <MenuIcon />
        </IconButton>
      </Stack>

      <Dialog
        open={openHeaderDialog}
        onClose={() => setOpenHeaderDialog(false)}
        fullWidth={!isMobile}
        fullScreen={isMobile}
        disableRestoreFocus
      >
        <Stack spacing={2} sx={{ p: 2 }}>
          <Stack direction="row" sx={{ justifyContent: "space-between" }}>
            <DialogTitle sx={{ p: 0, fontWeight: 700 }}>
              {t("common.myAccount")}
            </DialogTitle>

            <IconButton
              color="inherit"
              aria-label={t("common.close")}
              onClick={() => setOpenHeaderDialog(false)}
              sx={{ p: 0 }}
            >
              <CloseIcon />
            </IconButton>
          </Stack>

          <Stack direction="row" spacing={2}>
            <Button
              variant="contained"
              color="inherit"
              component={Link}
              to="/customer/auth/login"
              onClick={() => setOpenHeaderDialog(false)}
            >
              {t("auth.login")}
            </Button>

            <Button
              variant="contained"
              component={Link}
              to="/customer/auth/register"
              onClick={() => setOpenHeaderDialog(false)}
            >
              {t("auth.createAccount")}
            </Button>
          </Stack>

          <Divider />

          <List>
            {headerDialogOptions.map((option) => (
              <ListItem disablePadding key={option.href}>
                <ListItemButton
                  component={Link}
                  to={option.href}
                  onClick={() => setOpenHeaderDialog(false)}
                >
                  <ListItemIcon>
                    <option.icon />
                  </ListItemIcon>
                  <ListItemText primary={t(option.label)} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Stack>
      </Dialog>
    </>
  );
}
