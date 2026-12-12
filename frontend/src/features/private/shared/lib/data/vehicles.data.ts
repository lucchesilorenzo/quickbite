import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import MopedIcon from "@mui/icons-material/Moped";

import { VehicleType } from "@/api/backend/models";

type VehicleIcon = typeof DirectionsCarIcon;

export const vehicles: {
  label: string;
  value: VehicleType;
  icon: VehicleIcon;
}[] = [
  { label: "rider.vehicles.scooter", value: "scooter", icon: MopedIcon },
  { label: "rider.vehicles.car", value: "car", icon: DirectionsCarIcon },
];
