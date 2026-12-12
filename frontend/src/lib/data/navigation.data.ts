import DeliveryDiningOutlinedIcon from "@mui/icons-material/DeliveryDiningOutlined";
import RestaurantOutlinedIcon from "@mui/icons-material/RestaurantOutlined";

export const headerDialogOptions = [
  {
    href: "/rider/auth/register",
    label: "nav.becomeARider",
    icon: DeliveryDiningOutlinedIcon,
  },
  {
    href: "/partner/auth/register",
    label: "nav.becomeAPartner",
    icon: RestaurantOutlinedIcon,
  },
] as const;

export const footerLinks = [
  { href: "/rider/auth/register", label: "nav.jobs" },
  { href: "/partner/auth/register", label: "nav.signUpARestaurant" },
  { href: "/terms-and-conditions", label: "nav.termsOfService" },
  { href: "/privacy-policy", label: "nav.privacyStatement" },
] as const;
