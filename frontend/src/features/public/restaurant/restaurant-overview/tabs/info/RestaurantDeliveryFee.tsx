import { useEffect, useRef } from "react";

import ReceiptIcon from "@mui/icons-material/Receipt";
import { Box, Card, Stack, Typography, useMediaQuery } from "@mui/material";
import { grey } from "@mui/material/colors";
import { useTranslation } from "react-i18next";

import { useRestaurant } from "@/contexts/RestaurantProvider";
import { formatCurrency } from "@/lib/utils/formatting.utils";

export default function RestaurantDeliveryFee() {
  const { t } = useTranslation();
  const { restaurantData, scrollToDeliveryFee, setScrollToDeliveryFee } =
    useRestaurant();

  const deliveryFeeRef = useRef<HTMLDivElement | null>(null);

  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("lg"));

  useEffect(() => {
    if (scrollToDeliveryFee && deliveryFeeRef.current) {
      deliveryFeeRef.current.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });

      setScrollToDeliveryFee(false);
    }
  }, [scrollToDeliveryFee, deliveryFeeRef, setScrollToDeliveryFee]);

  return (
    <Box ref={deliveryFeeRef} sx={{ mb: 2 }}>
      <Stack direction="row" spacing={1} sx={{ alignItems: "center", mb: 1 }}>
        <ReceiptIcon />

        <Typography
          variant={isMobile ? "body1" : "h6"}
          component="div"
          sx={{ fontWeight: 700 }}
        >
          {t("common.deliveryFee")}
        </Typography>
      </Stack>

      <Card variant="outlined" sx={{ bgcolor: grey[100], p: 2 }}>
        {restaurantData.data.min_amount > 0 && (
          <Stack
            direction="row"
            sx={{ alignItems: "center", justifyContent: "space-between" }}
          >
            <Typography variant={isMobile ? "body2" : "body1"} component="div">
              {t("area.minimumOrderAmount")}
            </Typography>

            <Typography variant={isMobile ? "body2" : "body1"}>
              {formatCurrency(restaurantData.data.min_amount)}
            </Typography>
          </Stack>
        )}

        <Stack
          direction="row"
          sx={{ alignItems: "center", justifyContent: "space-between" }}
        >
          <Typography variant={isMobile ? "body2" : "body1"} component="div">
            {t("common.deliveryFee")}
          </Typography>

          <Typography variant={isMobile ? "body2" : "body1"}>
            {restaurantData.data.delivery_fee === 0
              ? t("common.free")
              : formatCurrency(restaurantData.data.delivery_fee)}
          </Typography>
        </Stack>
      </Card>
    </Box>
  );
}
