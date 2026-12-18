import { Alert, Button, Typography } from "@mui/material";
import { PDFDownloadLink } from "@react-pdf/renderer";
import { useTranslation } from "react-i18next";

import OrderReceiptToPDF from "../OrderReceiptToPDF";

import { OrderResource } from "@/api/backend/models";
import { useGetBase64RestaurantLogo } from "@/hooks/restaurants/useGetBase64RestaurantLogo";

type ViewOrderReceiptProps = {
  order: OrderResource;
};

export default function ViewOrderReceipt({ order }: ViewOrderReceiptProps) {
  const { t } = useTranslation();
  const {
    data: logoData,
    isLoading: isLoadingLogo,
    error: logoError,
  } = useGetBase64RestaurantLogo({ restaurantId: order.restaurant?.id ?? "" });

  if (isLoadingLogo) {
    return (
      <Typography role="progressbar" variant="body2">
        {t("common.loading")}
      </Typography>
    );
  }

  if (logoError) {
    return <Alert severity="error">{logoError.message}</Alert>;
  }

  return (
    <PDFDownloadLink
      document={<OrderReceiptToPDF order={order} base64Logo={logoData?.logo} />}
      fileName={t("viewOrder.filename", { code: order.order_code })}
    >
      {({ loading, error }) => (
        <Button
          variant="text"
          color={error ? "error" : "primary"}
          loading={loading}
          loadingIndicator={t("common.loading")}
          size="large"
          sx={{ fontWeight: 700 }}
        >
          {!error
            ? t("viewOrder.viewReceipt")
            : t("viewOrder.errorSavingReceipt")}
        </Button>
      )}
    </PDFDownloadLink>
  );
}
