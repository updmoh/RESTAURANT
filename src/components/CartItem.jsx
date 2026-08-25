import {
  Minus,
  Plus,
  Trash2,
} from "lucide-react";

import { useCart } from "../context/CartContext";

export default function CartItem({ item }) {
  const {
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useCart();

  return (
    <div className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-4">
      <img
        src={item.image}
        alt={item.name}
        className="h-24 w-24 rounded-xl object-cover"
      />

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-semibold text-slate-900">
              {item.name}
            </h3>

            <p className="mt-1 text-xs text-slate-500">
              {item.category}
            </p>
          </div>

          <button
            type="button"
            onClick={() => removeFromCart(item.id)}
            className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-500"
          >
            <Trash2 size={16} />
          </button>
        </div>

        <div className="mt-4 flex items-center justify-between gap-4">
          <span className="font-bold text-slate-900">
            ${(item.price * item.quantity).toFixed(2)}
          </span>

          <div className="flex items-center gap-2 rounded-xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() =>
                decreaseQuantity(item.id)
              }
              className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-slate-600"
            >
              <Minus size={14} />
            </button>

            <span className="min-w-5 text-center text-sm font-semibold">
              {item.quantity}
            </span>

            <button
              type="button"
              onClick={() =>
                increaseQuantity(item.id)
              }
              className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-slate-600"
            >
              <Plus size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}