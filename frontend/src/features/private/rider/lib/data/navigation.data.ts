import RestaurantIcon from "@mui/icons-material/Restaurant";
import WorkIcon from "@mui/icons-material/Work";

export const riderRoutes = [
  {
    label: "rider.nav.jobPosts",
    href: "/rider/job-posts",
    icon: WorkIcon,
  },
  {
    label: "rider.nav.myRestaurant",
    href: "/rider/my-restaurant",
    icon: RestaurantIcon,
  },
] as const;
