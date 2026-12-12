import { OrderStatus } from "@/api/backend/models";

export const orderStatuses: Partial<
  Record<OrderStatus, { value: string; label: string }>
> = {
  preparing: { value: "delivering", label: "rider.orderStatus.startDelivery" },
  delivering: {
    value: "delivered",
    label: "rider.orderStatus.flagAsDelivered",
  },
  delivered: { value: "", label: "rider.orderStatus.completed" },
  cancelled: { value: "cancelled", label: "rider.orderStatus.cancelled" },
};

export const statusTransitions: Partial<Record<OrderStatus, OrderStatus[]>> = {
  preparing: ["cancelled"],
  delivering: [],
  delivered: [],
  cancelled: [],
};
