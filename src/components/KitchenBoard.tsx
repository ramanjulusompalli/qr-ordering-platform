import { ChefHat, Clock3 } from "lucide-react";
import type { Order } from "../types";

type KitchenBoardProps = {
  orders: Order[];
  onUpdateStatus: (orderId: string, status: Order["status"]) => void;
};

const nextStatus: Record<Order["status"], Order["status"] | null> = {
  Placed: "Accepted",
  Accepted: "Preparing",
  Preparing: "Ready",
  Ready: "Served",
  Served: null
};

export function KitchenBoard({ orders, onUpdateStatus }: KitchenBoardProps) {
  const activeOrders = orders.filter((order) => order.status !== "Served");

  return (
    <section className="kitchen-board" aria-label="Kitchen orders">
      <div className="section-heading">
        <div>
          <p className="eyebrow dark"><ChefHat size={16} /> Kitchen display</p>
          <h2>Active orders</h2>
        </div>
        <span className="selected-table">{activeOrders.length} active</span>
      </div>

      {activeOrders.length === 0 ? (
        <div className="empty-state">
          <Clock3 size={28} />
          <h3>No active orders</h3>
          <p>New customer orders will appear here after they are placed.</p>
        </div>
      ) : (
        <div className="kitchen-grid">
          {activeOrders.map((order) => {
            const actionStatus = nextStatus[order.status];

            return (
              <article className="kitchen-card" key={order.id}>
                <div className="kitchen-card-top">
                  <div>
                    <span className="order-id">{order.id}</span>
                    <h3>{order.tableLabel}</h3>
                  </div>
                  <span className={`status-pill ${order.status.toLowerCase()}`}>{order.status}</span>
                </div>

                <div className="kitchen-items">
                  {order.items.map((item) => (
                    <div className="kitchen-line" key={item.menuItemId}>
                      <span>{item.quantity} x {item.name}</span>
                    </div>
                  ))}
                </div>

                <div className="kitchen-card-bottom">
                  <strong>Rs. {order.totalAmount}</strong>
                  {actionStatus && (
                    <button onClick={() => onUpdateStatus(order.id, actionStatus)}>
                      Mark {actionStatus}
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
