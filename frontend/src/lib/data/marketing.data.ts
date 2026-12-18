import HotelClassIcon from "@mui/icons-material/HotelClass";
import LocalActivityIcon from "@mui/icons-material/LocalActivity";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import LunchDiningIcon from "@mui/icons-material/LunchDining";
import RoomServiceIcon from "@mui/icons-material/RoomService";
import StarRateIcon from "@mui/icons-material/StarRate";

export const orderSteps = [
  {
    title: "homepage.orderSteps.step1.title",
    subtitle: "homepage.orderSteps.step1.subtitle",
    icon: LocationOnIcon,
  },
  {
    title: "homepage.orderSteps.step2.title",
    subtitle: "homepage.orderSteps.step2.subtitle",
    icon: LunchDiningIcon,
  },
  {
    title: "homepage.orderSteps.step3.title",
    subtitle: "homepage.orderSteps.step3.subtitle",
    icon: RoomServiceIcon,
  },
] as const;

export const whyChooseUsFeatures = [
  {
    icon: StarRateIcon,
    title: "homepage.whyChooseUsFeatures.loyalty.title",
    details: ["homepage.whyChooseUsFeatures.loyalty.details.0"],
  },
  {
    icon: LocalActivityIcon,
    title: "homepage.whyChooseUsFeatures.promise.title",
    details: [
      "homepage.whyChooseUsFeatures.promise.details.0",
      "homepage.whyChooseUsFeatures.promise.details.1",
    ],
  },
  {
    icon: HotelClassIcon,
    title: "homepage.whyChooseUsFeatures.benefits.title",
    details: [
      "homepage.whyChooseUsFeatures.benefits.details.0",
      "homepage.whyChooseUsFeatures.benefits.details.1",
      "homepage.whyChooseUsFeatures.benefits.details.2",
    ],
  },
] as const;
