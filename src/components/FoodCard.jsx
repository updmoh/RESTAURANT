import {
  Eye,
  Plus,
  Star,
} from "lucide-react";
import { Link } from "react-router-dom";

import { useCart } from "../context/CartContext";

export default function FoodCard({ food }) {
  const { addToCart } = useCart();

  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <Link to={`/food/${food.id}`}>
        <img
          src={food.image}
          alt={food.name}
          className="h-52 w-full object-cover"
        />
      </Link>

      <div className="p-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wide text-orange-500">
            {food.category}
          </span>

          <span className="flex items-center gap-1 text-xs font-semibold text-slate-600">
            <Star
              size={14}
              className="fill-amber-400 text-amber-400"
            />
            {food.rating}
          </span>
        </div>

        <Link to={`/food/${food.id}`}>
          <h3 className="mt-2 text-lg font-bold text-slate-900 hover:text-orange-600">
            {food.name}
          </h3>
        </Link>

        <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-500">
          {food.description}
        </p>

        <div className="mt-4 flex items-center justify-between gap-2">
          <span className="text-xl font-bold text-slate-900">
            ${food.price.toFixed(2)}
          </span>

          <div className="flex gap-2">
            <Link
              to={`/food/${food.id}`}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200"
            >
              <Eye size={17} />
            </Link>

            <button
              type="button"
              onClick={() => addToCart(food)}
              className="flex h-10 items-center gap-2 rounded-xl bg-orange-500 px-3 text-sm font-semibold text-white hover:bg-orange-600"
            >
              <Plus size={17} />
              Add
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}