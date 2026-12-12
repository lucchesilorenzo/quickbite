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
import { useDeleteMenuCategory } from "@partner/hooks/restaurants/menu/categories/useDeleteMenuCategory";
import { useTranslation } from "react-i18next";

import { PartnerMenuCategoryResource } from "@/api/backend/models";

type DeleteMenuCategoryDialogProps = {
  menuCategory: PartnerMenuCategoryResource;
  openDeleteMenuCategoryDialog: boolean;
  setOpenDeleteMenuCategoryDialog: React.Dispatch<
    React.SetStateAction<boolean>
  >;
};

export default function DeleteMenuCategoryDialog({
  menuCategory,
  openDeleteMenuCategoryDialog,
  setOpenDeleteMenuCategoryDialog,
}: DeleteMenuCategoryDialogProps) {
  const { t } = useTranslation();
  const { restaurantData } = useRestaurant();

  const { mutate: deleteRestaurantMenuCategory, isPending: isDeleting } =
    useDeleteMenuCategory({
      restaurantId: restaurantData.data.id,
      menuCategoryId: menuCategory.id,
    });

  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("lg"));

  return (
    <Dialog
      open={openDeleteMenuCategoryDialog}
      onClose={() => setOpenDeleteMenuCategoryDialog(false)}
      fullWidth={!isMobile}
      fullScreen={isMobile}
      disableRestoreFocus
    >
      <Stack spacing={2} sx={{ p: 2 }}>
        <Stack direction="row" sx={{ justifyContent: "space-between" }}>
          <DialogTitle sx={{ p: 0, fontWeight: 700 }}>
            {t("partner.menu.deleteMenuCategory")}
          </DialogTitle>

          <IconButton
            color="inherit"
            aria-label={t("common.close")}
            onClick={() => setOpenDeleteMenuCategoryDialog(false)}
            sx={{ p: 0 }}
          >
            <CloseIcon />
          </IconButton>
        </Stack>

        <DialogContent sx={{ p: 0 }}>
          {t("partner.menu.areYouSureDeleteMenuCategory")}
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpenDeleteMenuCategoryDialog(false)}>
            {t("common.cancel")}
          </Button>

          <Button
            onClick={() => deleteRestaurantMenuCategory()}
            disabled={isDeleting}
            loading={isDeleting}
            loadingIndicator={t("partner.menu.deleting")}
            autoFocus
          >
            {t("common.confirm")}
          </Button>
        </DialogActions>
      </Stack>
    </Dialog>
  );
}
