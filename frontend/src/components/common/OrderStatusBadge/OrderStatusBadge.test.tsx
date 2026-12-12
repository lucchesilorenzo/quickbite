import { render, screen } from "@testing-library/react";

import OrderStatusBadge from "./OrderStatusBadge";

import { OrderStatus } from "@/api/backend/models";
import { orderStatuses } from "@/lib/data/orders.data";
import i18n from "@/lib/i18n";

describe("OrderStatusBadge", () => {
  function renderComponent(status: OrderStatus) {
    render(<OrderStatusBadge orderStatus={status} />);
  }

  it.each(Object.values(orderStatuses))(
    "should render correct label for $value status",
    ({ value, label }) => {
      renderComponent(value);

      expect(screen.getByText(i18n.t(label))).toBeInTheDocument();
    },
  );
});
