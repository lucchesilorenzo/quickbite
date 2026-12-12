import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import CloseIcon from "@mui/icons-material/Close";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Link,
  Stack,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { Trans, useTranslation } from "react-i18next";

import { CartItemResource, MenuItemResource } from "@/api/backend/models";
import { useRestaurant } from "@/contexts/RestaurantProvider";

type MenuItemInfoDialogProps = {
  type: "from-list" | "from-search";
  menuItem: MenuItemResource | CartItemResource;
  openMenuItemInfoDialog: boolean;
  setOpenMenuItemDialog: React.Dispatch<React.SetStateAction<boolean>>;
  setOpenMenuItemInfoDialog: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function MenuItemInfoDialog({
  type,
  menuItem,
  openMenuItemInfoDialog,
  setOpenMenuItemDialog,
  setOpenMenuItemInfoDialog,
}: MenuItemInfoDialogProps) {
  const { t } = useTranslation();
  const { restaurantData } = useRestaurant();

  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("lg"));

  if (type === "from-search") {
    return (
      <Dialog
        open={openMenuItemInfoDialog}
        onClose={() => {
          setOpenMenuItemInfoDialog(false);
          setOpenMenuItemDialog(false);
        }}
        fullScreen={isMobile}
        disableRestoreFocus
      >
        <Stack spacing={2} sx={{ p: 4 }}>
          {type === "from-search" && (
            <Stack direction="row" spacing={2}>
              <IconButton
                color="inherit"
                aria-label={t("common.close")}
                onClick={() => {
                  setOpenMenuItemInfoDialog(false);
                  setOpenMenuItemDialog(true);
                }}
                sx={{ p: 0 }}
              >
                <ArrowBackIosIcon />
              </IconButton>

              <DialogTitle
                component="h3"
                variant={isMobile ? "h6" : "h5"}
                sx={{ p: 0, fontWeight: 700 }}
              >
                {t("restaurant.itemInfo")}
              </DialogTitle>
            </Stack>
          )}

          <DialogContent sx={{ p: 0 }}>
            <Typography
              variant={isMobile ? "h6" : "h5"}
              sx={{ p: 0, fontWeight: 700 }}
              gutterBottom
            >
              {menuItem.name}
            </Typography>

            <Typography component="div">
              <Trans
                i18nKey="restaurant.allergyWarning"
                values={{ phone: restaurantData.data.phone_number }}
                components={{
                  phone: (
                    <Link
                      href={`tel:${restaurantData.data.phone_number}`}
                      color="inherit"
                      sx={{ textDecoration: "underline" }}
                    />
                  ),
                }}
              />
            </Typography>
          </DialogContent>

          <DialogActions>
            <Button
              variant="contained"
              fullWidth
              onClick={() => {
                setOpenMenuItemInfoDialog(false);
                setOpenMenuItemDialog(true);
              }}
            >
              {t("common.close")}
            </Button>
          </DialogActions>
        </Stack>
      </Dialog>
    );
  }

  if (type === "from-list") {
    return (
      <Dialog
        open={openMenuItemInfoDialog}
        onClose={() => {
          setOpenMenuItemInfoDialog(false);
          setOpenMenuItemDialog(false);
        }}
        fullScreen={isMobile}
        disableRestoreFocus
      >
        <Stack spacing={2} sx={{ p: 4 }}>
          {type === "from-list" && (
            <Stack
              direction="row"
              sx={{ alignItems: "center", justifyContent: "space-between" }}
            >
              <DialogTitle
                component="h3"
                variant={isMobile ? "h6" : "h5"}
                sx={{ p: 0, fontWeight: 700 }}
              >
                {t("restaurant.foodAllergyQuestion")}
              </DialogTitle>

              <IconButton
                color="inherit"
                aria-label={t("common.close")}
                onClick={() => setOpenMenuItemInfoDialog(false)}
                sx={{ p: 0 }}
              >
                <CloseIcon />
              </IconButton>
            </Stack>
          )}

          <DialogContent sx={{ p: 0 }}>
            <Typography component="div">
              <Trans
                i18nKey="restaurant.allergyWarning"
                values={{ phone: restaurantData.data.phone_number }}
                components={{
                  phone: (
                    <Link
                      href={`tel:${restaurantData.data.phone_number}`}
                      color="inherit"
                      sx={{ textDecoration: "underline" }}
                    />
                  ),
                }}
              />
            </Typography>
          </DialogContent>

          <DialogActions>
            <Button
              variant="contained"
              fullWidth
              onClick={() => setOpenMenuItemInfoDialog(false)}
            >
              {t("common.close")}
            </Button>
          </DialogActions>
        </Stack>
      </Dialog>
    );
  }
}
