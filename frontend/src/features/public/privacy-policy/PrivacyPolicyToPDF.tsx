import { Document, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import { useTranslation } from "react-i18next";

import { privacyPolicy } from "@/lib/data/content.data";

export default function PrivacyPolicyToPDF() {
  const { t, i18n } = useTranslation();

  return (
    <Document language={i18n.resolvedLanguage} title={t("nav.privacyPolicy")}>
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>{t("nav.privacyPolicy")}</Text>

        {privacyPolicy.map(({ title, content }, titleIndex) => (
          <View key={titleIndex} style={styles.section}>
            <View style={styles.titleRow}>
              <Text style={styles.titleIndex}>{titleIndex + 1}.</Text>
              <Text style={styles.titleText}>{t(title)}</Text>
            </View>

            {content.map((item, itemIndex) => (
              <View key={itemIndex}>
                {item.type === "paragraph" && (
                  <Text style={styles.paragraph}>{t(item.text)}</Text>
                )}

                {item.type === "list" &&
                  item.items.map((listItem, listItemIndex) => (
                    <Text key={listItemIndex} style={styles.listItem}>
                      &bull; {t(listItem)}
                    </Text>
                  ))}
              </View>
            ))}
          </View>
        ))}
      </Page>
    </Document>
  );
}

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontSize: 10,
    fontFamily: "Helvetica",
  },
  title: {
    fontSize: 20,
    marginBottom: 20,
    textAlign: "center",
    fontWeight: 700,
  },
  section: {
    marginBottom: 12,
  },
  titleRow: {
    flexDirection: "row",
    marginBottom: 4,
  },
  titleIndex: {
    fontWeight: 700,
    marginRight: 4,
  },
  titleText: {
    fontWeight: 700,
  },
  paragraph: {
    marginBottom: 4,
  },
  listItem: {
    marginLeft: 10,
    marginBottom: 2,
  },
});
