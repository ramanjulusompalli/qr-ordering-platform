import { CheckCircle2, Clock3, ReceiptText } from "lucide-react";
import type { Order } from "../types";

type OrderConfirmationProps = {
  order: Order;
  onStartNewOrder: () => void;
};

export function OrderConfirmation({ order, onStartNewOrder }: OrderConfirmationProps) {
  return (
    <section className="order-confirmation" aria-label="Order confirmation">
      <div className="success-icon">
        <CheckCircle2 size={34} />
      </div>

      <p className="eyebrow dark"><ReceiptText size={16} /> Order {order.id}</p>
      <h2>Order sent to kitchen</h2>
      <p className="confirmation-copy">
        Your order for {order.tableLabel} is placed. The kitchen team can now prepare it.
      </p>

      <div className="status-row">
        <Clock3 size={18} />
        <span>Status: {order.status}</span>
      </div>

      <div className="order-summary">
        {order.items.map((item) => (
          <div className="order-line" key={item.menuItemId}>
            <span>{item.quantity} x {item.name}</span>
            <strong>Rs. {item.lineTotal}</strong>
          </div>
        ))}
        <div className="order-total">
          <span>Total</span>
          <strong>Rs. {order.totalAmount}</strong>
        </div>
      </div>

      <button className="primary-action" onClick={onStartNewOrder}>
        Add more items
      </button>
    </section>
  );
}
