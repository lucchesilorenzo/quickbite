export const orderStatuses = {
  pending: { value: "pending", label: "orderStatus.pending", color: "default" },
  accepted: {
    value: "accepted",
    label: "orderStatus.accepted",
    color: "success",
  },
  rejected: {
    value: "rejected",
    label: "orderStatus.rejected",
    color: "error",
  },
  preparing: {
    value: "preparing",
    label: "orderStatus.preparing",
    color: "default",
  },
  delivering: {
    value: "delivering",
    label: "orderStatus.delivering",
    color: "primary",
  },
  delivered: {
    value: "delivered",
    label: "orderStatus.delivered",
    color: "success",
  },
  cancelled: {
    value: "cancelled",
    label: "orderStatus.cancelled",
    color: "error",
  },
} as const;
