import { useEffect, useState } from "react";

import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import { Box, Fab, Fade, useMediaQuery, useScrollTrigger } from "@mui/material";
import { useTranslation } from "react-i18next";

import { useMultiCart } from "@/contexts/MultiCartProvider";
import { useRestaurant } from "@/contexts/RestaurantProvider";

export default function RetaurantNavigateToTopFloatingButton() {
  const { t } = useTranslation();
  const { restaurantData } = useRestaurant();
  const { isEmpty } = useMultiCart();

  const trigger = useScrollTrigger({
    disableHysteresis: true,
    threshold: 100,
  });

  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("lg"));

  const [isFooterVisible, setIsFooterVisible] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);

  useEffect(() => {
    function checkDialogOpen() {
      const isDialogOpen = !!document.querySelector('[role="dialog"]');
      setDialogOpen(isDialogOpen);
    }

    const observer = new MutationObserver(checkDialogOpen);
    observer.observe(document.body, { childList: true, subtree: true });

    checkDialogOpen();

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const footer = document.querySelector("#footer");
    if (!footer) return;

    const observer = new IntersectionObserver(([entry]) => {
      setIsFooterVisible(entry.isIntersecting);
    });

    observer.observe(footer);

    return () => observer.disconnect();
  }, []);

  function handleClick() {
    const anchor = document.querySelector("#back-to-top");

    if (anchor) {
      anchor.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  return (
    <Fade in={trigger && !isFooterVisible && !dialogOpen}>
      <Box
        onClick={handleClick}
        role="presentation"
        sx={{
          position: "fixed",
          bottom: isMobile && !isEmpty(restaurantData.data.id) ? 100 : 16,
          right: !isMobile && !isEmpty(restaurantData.data.id) ? 340 : 16,
          zIndex: 2000,
        }}
      >
        <Fab
          color="warning"
          aria-label={t("common.scrollBackToTop")}
          size="large"
        >
          <KeyboardArrowUpIcon fontSize="large" />
        </Fab>
      </Box>
    </Fade>
  );
}
