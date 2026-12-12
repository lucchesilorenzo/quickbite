import { useEffect } from "react";

import { useGetOrder } from "@customer/hooks/orders/useGetOrder";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import ReportGmailerrorredIcon from "@mui/icons-material/ReportGmailerrorred";
import { Button, Stack, Typography, useMediaQuery } from "@mui/material";
import { Trans, useTranslation } from "react-i18next";
import { Link, useParams } from "react-router-dom";

import FullPageSpinner from "@/components/common/FullPageSpinner";

export default function CheckoutSuccessPage() {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.title = `${t("checkoutSuccess.title")} | QuickBite`;
  }, [t, i18n.resolvedLanguage]);

  const { orderId } = useParams();

  const {
    data: orderData,
    isLoading: isOrderLoading,
    error: orderError,
  } = useGetOrder({ orderId });

  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("lg"));

  if (isOrderLoading) {
    return <FullPageSpinner />;
  }

  if (orderError) {
    return (
      <Stack
        spacing={2}
        sx={{
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100vh",
        }}
      >
        <ReportGmailerrorredIcon fontSize="large" color="error" />

        <Typography
          variant={isMobile ? "h6" : "h5"}
          component="p"
          sx={{ textAlign: "center" }}
        >
          {orderError?.message || t("common.somethingWentWrong")}
        </Typography>
      </Stack>
    );
  }

  return (
    <Stack
      spacing={4}
      sx={{
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
      }}
    >
      <Stack spacing={1} sx={{ alignItems: "center" }}>
        <CheckCircleOutlineIcon fontSize="large" color="success" />

        <Typography
          variant={isMobile ? "h6" : "h5"}
          component="p"
          sx={{ textAlign: "center" }}
        >
          <Trans
            i18nKey="checkoutSuccess.orderPlaced"
            values={{ code: orderData?.data.order_code }}
            components={{
              strong: (
                <Typography
                  variant={isMobile ? "h6" : "h5"}
                  component="span"
                  sx={{ fontWeight: 700 }}
                />
              ),
            }}
          />
        </Typography>
      </Stack>

      <Button variant="contained" component={Link} to="/">
        {t("checkoutSuccess.backToHome")}
      </Button>
    </Stack>
  );
}
