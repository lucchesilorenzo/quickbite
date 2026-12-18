import NotificationsIcon from "@mui/icons-material/Notifications";
import RestaurantMenuIcon from "@mui/icons-material/RestaurantMenu";
import {
  AppBar,
  Badge,
  IconButton,
  Stack,
  Toolbar,
  Tooltip,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

import { useNotifications } from "../contexts/NotificationsProvider";
import HeaderDrawer from "./HeaderDrawer";
import Navigation from "./Navigation";
import ProfileMenu from "./profile/ProfileMenu";

import LanguageSwitchPicker from "@/components/common/LanguageSwitchPicker";

export default function Header() {
  const { t } = useTranslation();
  const { notificationsData } = useNotifications();

  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("lg"));

  return (
    <AppBar position="relative" color="inherit" elevation={3}>
      <Toolbar sx={{ justifyContent: "space-between", gap: 1 }}>
        <Stack direction="row" spacing={1}>
          {isMobile && <HeaderDrawer />}

          <Stack
            direction="row"
            spacing={1}
            component={Link}
            to="/"
            sx={{ alignItems: "center", textDecoration: "none" }}
          >
            <RestaurantMenuIcon color="primary" />

            <Typography
              variant="h6"
              component="span"
              color="primary"
              sx={{ display: { xs: "none", md: "block" } }}
            >
              QuickBite
            </Typography>
          </Stack>
        </Stack>

        {!isMobile && <Navigation />}

        <Stack
          direction="row"
          spacing={isMobile ? 1 : 2}
          sx={{ alignItems: "center" }}
        >
          <Tooltip title={t("nav.notifications")}>
            <Link to="/rider/notifications">
              <IconButton aria-label={t("common.notifications")}>
                <Badge
                  badgeContent={notificationsData?.unread_count}
                  color="error"
                  max={20}
                >
                  <NotificationsIcon color="action" />
                </Badge>
              </IconButton>
            </Link>
          </Tooltip>

          <LanguageSwitchPicker />

          <ProfileMenu />
        </Stack>
      </Toolbar>
    </AppBar>
  );
}
