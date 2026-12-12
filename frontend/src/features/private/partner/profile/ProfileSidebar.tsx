import { Box } from "@mui/material";
import { useTranslation } from "react-i18next";

import ProfileSidebarNavigation from "./ProfileSidebarNavigation";

import HeadingBlock from "@/components/common/HeadingBlock";

export default function ProfileSidebar() {
  const { t } = useTranslation();

  return (
    <Box>
      <HeadingBlock
        title={t("partner.profile.profileSettings")}
        description={t("partner.profile.profileSettingsDescription")}
      />

      <ProfileSidebarNavigation />
    </Box>
  );
}
