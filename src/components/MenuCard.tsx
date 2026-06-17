import { Minus, Plus } from "lucide-react";
import type { MenuItem } from "../types";

type MenuCardProps = {
  item: MenuItem;
  quantity: number;
  onAdd: (itemId: number) => void;
  onRemove: (itemId: number) => void;
};

export function MenuCard({ item, quantity, onAdd, onRemove }: MenuCardProps) {
  return (
    <article className="menu-card">
      <img src={item.image} alt={item.name} />
      <div className="menu-card-content">
        <div className="item-row">
          <span className={item.isVeg ? "food-type veg" : "food-type non-veg"} />
          {item.isChefPick && <span className="chef-tag">Chef pick</span>}
          {!item.isAvailable && <span className="sold-out-tag">Sold out</span>}
        </div>
        <h2>{item.name}</h2>
        <p>{item.description}</p>
        <div className="price-row">
          <strong>Rs. {item.price}</strong>
          {quantity === 0 ? (
            <button className="add-button" disabled={!item.isAvailable} onClick={() => onAdd(item.id)}>
              <Plus size={18} /> Add
            </button>
          ) : (
            <div className="quantity-stepper">
              <button aria-label={`Remove ${item.name}`} onClick={() => onRemove(item.id)}>
                <Minus size={16} />
              </button>
              <span>{quantity}</span>
              <button aria-label={`Add ${item.name}`} onClick={() => onAdd(item.id)}>
                <Plus size={16} />
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
