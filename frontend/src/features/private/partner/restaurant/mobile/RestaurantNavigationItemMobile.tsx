import { SvgIconComponent } from "@mui/icons-material";
import {
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import { grey } from "@mui/material/colors";
import { useTranslation } from "react-i18next";
import { Link, useLocation } from "react-router-dom";

type RestaurantNavigationItemMobileProps = {
  route: {
    href: string;
    label: string;
    icon: SvgIconComponent;
  };
  setOpenDrawer: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function RestaurantNavigationItemMobile({
  route,
  setOpenDrawer,
}: RestaurantNavigationItemMobileProps) {
  const { t } = useTranslation();
  const { pathname } = useLocation();

  return (
    <ListItem disableGutters>
      <ListItemButton
        component={Link}
        to={route.href}
        selected={pathname === route.href}
        onClick={() => setOpenDrawer(false)}
        sx={{
          "&.Mui-selected": { bgcolor: grey[200] },
          "&.Mui-selected:hover": { bgcolor: grey[200] },
        }}
      >
        <ListItemIcon>
          <route.icon />
        </ListItemIcon>

        <ListItemText primary={t(route.label)} />
      </ListItemButton>
    </ListItem>
  );
}
