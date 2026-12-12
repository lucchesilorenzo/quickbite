import { useMemo } from "react";

import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import SearchIcon from "@mui/icons-material/Search";
import {
  IconButton,
  InputAdornment,
  Stack,
  TextField,
  useMediaQuery,
} from "@mui/material";
import { grey } from "@mui/material/colors";
import { useTranslation } from "react-i18next";

import MenuItemsEmpty from "./MenuItemsEmpty";
import MenuItemsList from "./MenuItemsList";

import { useMenu } from "@/contexts/MenuProvider";
import { useRestaurant } from "@/contexts/RestaurantProvider";

export default function MenuCategoryNavigationSearch() {
  const { t } = useTranslation();
  const { restaurantData, searchTerm, setSearchTerm } = useRestaurant();
  const { menuData } = useMenu();

  const menuItems = menuData?.data.flatMap(
    (menuCategory) => menuCategory.menu_items ?? [],
  );

  const filteredMenuItems = useMemo(
    () =>
      menuItems?.filter((c) =>
        c.name.toLowerCase().includes(searchTerm.toLowerCase()),
      ),
    [searchTerm, menuItems],
  );

  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("lg"));

  return (
    <Stack spacing={4}>
      <TextField
        autoComplete="off"
        size={isMobile ? "small" : "medium"}
        placeholder={t("restaurant.searchIn", {
          name: restaurantData.data.name,
        })}
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        sx={{
          mt: 2,
          transition: "background-color 0.2s ease-in-out",
          "&:hover": { bgcolor: grey[100] },
        }}
        fullWidth
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon color="primary" />
              </InputAdornment>
            ),
            endAdornment: (
              <InputAdornment position="end">
                {searchTerm && (
                  <IconButton
                    onClick={() => setSearchTerm("")}
                    size={isMobile ? "small" : "medium"}
                  >
                    <HighlightOffIcon sx={{ color: grey[900] }} />
                  </IconButton>
                )}
              </InputAdornment>
            ),
          },
        }}
      />

      {searchTerm && filteredMenuItems && filteredMenuItems.length > 0 ? (
        <MenuItemsList menuItems={filteredMenuItems} />
      ) : (
        searchTerm && <MenuItemsEmpty setSearchTerm={setSearchTerm} />
      )}
    </Stack>
  );
}
