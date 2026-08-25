import {
  ArrowLeft,
  Plus,
  Star,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";

import { foods } from "../data/foods";
import { useCart } from "../context/CartContext";

export default function FoodDetails() {
  const { id } = useParams();

  const food = foods.find(
    (item) => item.id === Number(id)
  );

  const { addToCart } = useCart();

  if (!food) {
    return (
      <div className="px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">
          Food not found
        </h1>

        <Link
          to="/menu"
          className="mt-4 inline-block font-semibold text-orange-600"
        >
          Back to menu
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <Link
        to="/menu"
        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-orange-600"
      >
        <ArrowLeft size={17} />
        Back to menu
      </Link>

      <div className="mt-7 grid gap-8 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm md:grid-cols-2 md:p-7">
        <img
          src={food.image}
          alt={food.name}
          className="h-80 w-full rounded-2xl object-cover md:min-h-[420px] md:h-full"
        />

        <div className="flex flex-col justify-center">
          <span className="text-xs font-bold uppercase tracking-wider text-orange-500">
            {food.category}
          </span>

          <h1 className="mt-3 text-4xl font-bold text-slate-900">
            {food.name}
          </h1>

          <div className="mt-4 flex items-center gap-2">
            <Star
              size={18}
              className="fill-amber-400 text-amber-400"
            />

            <span className="font-semibold">
              {food.rating}
            </span>

            <span className="text-sm text-slate-400">
              customer rating
            </span>
          </div>

          <p className="mt-6 leading-8 text-slate-500">
            {food.description}
          </p>

          <div className="mt-8 text-3xl font-bold">
            ${food.price.toFixed(2)}
          </div>

          <button
            type="button"
            onClick={() => addToCart(food)}
            className="mt-7 flex h-13 items-center justify-center gap-2 rounded-xl bg-orange-500 text-sm font-bold text-white hover:bg-orange-600"
          >
            <Plus size={19} />
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
}