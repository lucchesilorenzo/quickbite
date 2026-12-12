import { useEffect } from "react";

import { Box } from "@mui/material";
import HomeHero from "@public/homepage/HomeHero";
import DownloadApp from "@public/homepage/download-app/DownloadApp";
import HowToOrder from "@public/homepage/how-to-order/HowToOrder";
import WhyChooseUs from "@public/homepage/why-choose-us/WhyChooseUs";
import { useTranslation } from "react-i18next";

export default function HomePage() {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.title = t("homepage.documentTitle");
  }, [t, i18n.resolvedLanguage]);

  return (
    <Box component="main">
      <HomeHero />
      <HowToOrder />
      <DownloadApp />
      <WhyChooseUs />
    </Box>
  );
}
