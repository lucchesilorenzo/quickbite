import { useState } from "react";

import TabContext from "@mui/lab/TabContext";
import TabList from "@mui/lab/TabList";
import TabPanel from "@mui/lab/TabPanel";
import { Tab } from "@mui/material";
import { useTranslation } from "react-i18next";

import DeliveryTimesTab from "./DeliveryTimesTab";

export default function DeliveryTimesTabs() {
  const { t } = useTranslation();
  const [tabToOpen, setTabToOpen] = useState("delivery");

  function handleChange(_e: React.SyntheticEvent, newValue: "delivery") {
    setTabToOpen(newValue);
  }

  return (
    <TabContext value={tabToOpen}>
      <TabList
        onChange={handleChange}
        aria-label={t("restaurant.about.ariaLabel")}
        textColor="inherit"
        sx={{
          ".MuiTabs-indicator": {
            bgcolor: "info.main",
            height: 3,
          },
        }}
      >
        <Tab label={t("partner.settings.delivery")} value="delivery" />
      </TabList>

      <TabPanel value="delivery" sx={{ px: 0 }}>
        <DeliveryTimesTab />
      </TabPanel>
    </TabContext>
  );
}
