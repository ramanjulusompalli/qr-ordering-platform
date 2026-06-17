import { ShoppingBag } from "lucide-react";

type CartBarProps = {
  selectedTableLabel: string;
  cartCount: number;
  cartTotal: number;
  onPlaceOrder: () => void;
};

export function CartBar({ selectedTableLabel, cartCount, cartTotal, onPlaceOrder }: CartBarProps) {
  return (
    <aside className="cart-bar" aria-label="Cart summary">
      <div>
        <span><ShoppingBag size={18} /> {selectedTableLabel || "Select table"} - {cartCount} items</span>
        <strong>Rs. {cartTotal}</strong>
      </div>
      <button disabled={cartCount === 0 || !selectedTableLabel} onClick={onPlaceOrder}>Place order</button>
    </aside>
  );
}
