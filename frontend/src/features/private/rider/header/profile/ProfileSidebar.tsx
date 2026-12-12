import { Box } from "@mui/material";
import { useTranslation } from "react-i18next";

import ProfileSidebarNavigation from "./ProfileSidebarNavigation";

import HeadingBlock from "@/components/common/HeadingBlock";

export default function ProfileSidebar() {
  const { t } = useTranslation();

  return (
    <Box>
      <HeadingBlock
        title={t("rider.profile.profileSettings")}
        description={t("rider.profile.profileSettingsDescription")}
      />

      <ProfileSidebarNavigation />
    </Box>
  );
}
