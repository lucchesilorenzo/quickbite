import {
  Document,
  Image,
  Page,
  StyleSheet,
  Text,
  View,
} from "@react-pdf/renderer";
import { useTranslation } from "react-i18next";

import { OrderResource } from "@/api/backend/models";
import i18n from "@/lib/i18n";
import {
  formatCurrency,
  formatLocalizedDate,
} from "@/lib/utils/formatting.utils";

type OrderReceiptToPDFProps = {
  order: OrderResource;
  base64Logo?: string;
};

export default function OrderReceiptToPDF({
  order,
  base64Logo,
}: OrderReceiptToPDFProps) {
  const { t } = useTranslation();

  const paymentMethod =
    order.payment_method === "cash"
      ? t("checkout.cash")
      : order.payment_method_type;

  return (
    <Document
      language={i18n.resolvedLanguage}
      title={t("viewOrder.orderReceipt", { code: order.order_code })}
    >
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.section}>
          <View style={styles.headingRow}>
            {base64Logo && <Image src={base64Logo} style={styles.logo} />}
            <Text style={styles.subtitle}>{order.restaurant?.name}</Text>
          </View>

          <Text>
            {t("viewOrder.address")}: {order.restaurant?.full_address}
          </Text>
          <Text>
            {t("viewOrder.email")}: {order.restaurant?.email}
          </Text>
        </View>

        {/* Order Info */}
        <View style={styles.section}>
          <Text style={styles.subtitle}>
            {t("viewOrder.orderReceipt", { code: order.order_code })}
          </Text>

          <Text>
            {t("viewOrder.customer")}: {order.first_name} {order.last_name}
          </Text>

          <Text>
            {t("customer.checkout.deliveryTime")}:{" "}
            {formatLocalizedDate(
              new Date(order.delivery_time),
              "dd/MM/yyyy, HH:mm",
            )}
          </Text>

          <View style={{ flexDirection: "row", gap: 2 }}>
            <Text>{t("customer.checkout.payment")}:</Text>
            <Text style={{ textTransform: "capitalize" }}>{paymentMethod}</Text>
          </View>

          {order.notes && (
            <Text>
              {t("viewOrder.notes")}: {order.notes}
            </Text>
          )}
        </View>

        {/* Items */}
        <View style={styles.section}>
          <Text style={styles.subtitle}>
            {t("common.itemCount", { count: order.order_items?.length ?? 0 })}
          </Text>

          {(order.order_items ?? []).map((item) => (
            <View key={item.id} style={styles.itemRow}>
              <Text>
                {item.quantity} {item.name}
              </Text>

              <Text>{formatCurrency(item.item_total)}</Text>
            </View>
          ))}
        </View>

        {/* Fees and Totals */}
        <View style={styles.section}>
          <Text style={styles.subtitle}>{t("viewOrder.feesAndDiscounts")}</Text>

          <View style={styles.row}>
            <Text>{t("common.subtotal")}</Text>
            <Text>{formatCurrency(order.subtotal)}</Text>
          </View>

          <View style={styles.row}>
            <Text>{t("common.deliveryFee")}</Text>
            <Text>
              {order.delivery_fee > 0
                ? formatCurrency(order.delivery_fee)
                : t("common.free")}
            </Text>
          </View>

          {order.service_fee > 0 && (
            <View style={styles.row}>
              <Text>{t("common.serviceFee")}</Text>
              <Text>{formatCurrency(order.service_fee)}</Text>
            </View>
          )}

          {order.discount > 0 && (
            <View style={styles.row}>
              <Text>{t("viewOrder.discount")}</Text>
              <Text>-{formatCurrency(order.discount)}</Text>
            </View>
          )}
        </View>

        <View style={styles.divider} />

        {/* Total */}
        <View style={styles.row}>
          <Text style={styles.bold}>{t("common.total")}</Text>
          <Text style={styles.bold}>{formatCurrency(order.total)}</Text>
        </View>
      </Page>
    </Document>
  );
}

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontSize: 12,
    fontFamily: "Helvetica",
    lineHeight: 1.5,
  },
  logo: {
    objectFit: "cover",
    width: 30,
    height: 30,
  },
  headingRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 4,
    marginBottom: 10,
  },
  section: {
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: 700,
    marginBottom: 4,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  bold: {
    fontWeight: 700,
  },
  itemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 2,
  },
  divider: {
    marginVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
  },
});
