import { useState } from "react";

import Logout from "@mui/icons-material/Logout";
import Settings from "@mui/icons-material/Settings";
import { Box, IconButton, Typography, useMediaQuery } from "@mui/material";
import Avatar from "@mui/material/Avatar";
import Divider from "@mui/material/Divider";
import ListItemIcon from "@mui/material/ListItemIcon";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { useLogout } from "@partner/hooks/auth/useLogout";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

import { useAuth } from "@/contexts/AuthProvider";
import { getColorByName } from "@/lib/utils/colors.utils";

export default function ProfileMenu() {
  const { t } = useTranslation();
  const { user } = useAuth();

  const { mutate: logoutPartner, isPending: isLoggingOut } = useLogout();

  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("sm"));

  function handleClick(e: React.MouseEvent<HTMLButtonElement>) {
    setAnchorEl(e.currentTarget);
  }

  function handleLogoutPartner() {
    logoutPartner();
  }

  return (
    <Box>
      <IconButton
        onClick={handleClick}
        aria-controls={anchorEl ? "profile-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={anchorEl ? "true" : undefined}
      >
        <Avatar
          alt={`${user?.first_name} ${user?.last_name}`}
          sx={{
            width: 32,
            height: 32,
            bgcolor: getColorByName(user?.first_name),
          }}
        >
          {user?.first_name[0]}
        </Avatar>
      </IconButton>

      <Menu
        id="profile-menu"
        anchorEl={anchorEl}
        open={!!anchorEl}
        onClose={() => setAnchorEl(null)}
        onClick={() => setAnchorEl(null)}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
      >
        <MenuItem component={Link} to="/partner/profile/general">
          <ListItemIcon>
            <Settings fontSize="small" />
          </ListItemIcon>

          <Typography variant={isMobile ? "body2" : "body1"}>
            {t("partner.profile.settings")}
          </Typography>
        </MenuItem>

        <Divider />

        <MenuItem onClick={handleLogoutPartner} disabled={isLoggingOut}>
          <ListItemIcon>
            <Logout fontSize="small" />
          </ListItemIcon>

          <Typography variant={isMobile ? "body2" : "body1"}>
            {t("partner.profile.logout")}
          </Typography>
        </MenuItem>
      </Menu>
    </Box>
  );
}
