import { useState } from "react";

import MenuOutlinedIcon from "@mui/icons-material/MenuOutlined";
import { Box, Drawer, IconButton } from "@mui/material";
import { useTranslation } from "react-i18next";

import PartnerProfileSidebarNavigation from "./ProfileSidebarNavigation";

import HeadingBlock from "@/components/common/HeadingBlock";

export default function ProfileDrawer() {
  const { t } = useTranslation();

  const [openDrawer, setOpenDrawer] = useState(false);

  return (
    <Box>
      <IconButton onClick={() => setOpenDrawer(true)}>
        <MenuOutlinedIcon />
      </IconButton>

      <Drawer open={openDrawer} onClose={() => setOpenDrawer(false)}>
        <Box sx={{ p: 2 }}>
          <HeadingBlock
            title={t("partner.profile.generalInformation")}
            description={t("partner.profile.generalInformationDescription")}
          />
        </Box>

        <PartnerProfileSidebarNavigation setOpenDrawer={setOpenDrawer} />
      </Drawer>
    </Box>
  );
}
