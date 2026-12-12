import BarChartIcon from "@mui/icons-material/BarChart";
import BusinessCenterIcon from "@mui/icons-material/BusinessCenter";
import DashboardIcon from "@mui/icons-material/Dashboard";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import PersonIcon from "@mui/icons-material/Person";
import RateReviewIcon from "@mui/icons-material/RateReview";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import RestaurantMenuIcon from "@mui/icons-material/RestaurantMenu";
import SettingsIcon from "@mui/icons-material/Settings";

export function partnerRestaurantRoutes(restaurantId?: string) {
  return [
    {
      href: `/partner/restaurants/${restaurantId}/dashboard`,
      label: "partner.nav.dashboard",
      icon: DashboardIcon,
    },
    {
      href: `/partner/restaurants/${restaurantId}/settings`,
      label: "partner.nav.settings",
      icon: SettingsIcon,
    },
    {
      href: `/partner/restaurants/${restaurantId}/menu`,
      label: "partner.nav.menu",
      icon: RestaurantMenuIcon,
    },
    {
      href: `/partner/restaurants/${restaurantId}/orders`,
      label: "partner.nav.orders",
      icon: ReceiptLongIcon,
    },
    {
      href: `/partner/restaurants/${restaurantId}/offers`,
      label: "partner.nav.offers",
      icon: LocalOfferIcon,
    },
    {
      href: `/partner/restaurants/${restaurantId}/reviews`,
      label: "partner.nav.reviews",
      icon: RateReviewIcon,
    },
    {
      href: `/partner/restaurants/${restaurantId}/stats`,
      label: "partner.nav.stats",
      icon: BarChartIcon,
    },
    {
      href: `/partner/restaurants/${restaurantId}/job-posts`,
      label: "partner.nav.jobPosts",
      icon: BusinessCenterIcon,
    },
    {
      href: `/partner/restaurants/${restaurantId}/staff`,
      label: "partner.nav.staff",
      icon: PersonIcon,
    },
  ] as const;
}
