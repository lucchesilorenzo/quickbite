import HotelClassIcon from "@mui/icons-material/HotelClass";
import LocalActivityIcon from "@mui/icons-material/LocalActivity";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import LunchDiningIcon from "@mui/icons-material/LunchDining";
import RoomServiceIcon from "@mui/icons-material/RoomService";
import StarRateIcon from "@mui/icons-material/StarRate";
import type { TFunction } from "i18next";

export function getOrderSteps(t: TFunction) {
  return [
    {
      title: t("homepage.orderSteps.step1.title"),
      subtitle: t("homepage.orderSteps.step1.subtitle"),
      icon: LocationOnIcon,
    },
    {
      title: t("homepage.orderSteps.step2.title"),
      subtitle: t("homepage.orderSteps.step2.subtitle"),
      icon: LunchDiningIcon,
    },
    {
      title: t("homepage.orderSteps.step3.title"),
      subtitle: t("homepage.orderSteps.step3.subtitle"),
      icon: RoomServiceIcon,
    },
  ];
}

export function getWhyChooseUsFeatures(t: TFunction) {
  return [
    {
      icon: StarRateIcon,
      title: t("homepage.whyChooseUsFeatures.loyalty.title"),
      details: [t("homepage.whyChooseUsFeatures.loyalty.details.0")],
    },
    {
      icon: LocalActivityIcon,
      title: t("homepage.whyChooseUsFeatures.promise.title"),
      details: [
        t("homepage.whyChooseUsFeatures.promise.details.0"),
        t("homepage.whyChooseUsFeatures.promise.details.1"),
      ],
    },
    {
      icon: HotelClassIcon,
      title: t("homepage.whyChooseUsFeatures.benefits.title"),
      details: [
        t("homepage.whyChooseUsFeatures.benefits.details.0"),
        t("homepage.whyChooseUsFeatures.benefits.details.1"),
        t("homepage.whyChooseUsFeatures.benefits.details.2"),
      ],
    },
  ];
}
