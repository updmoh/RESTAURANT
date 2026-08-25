import {
  ArrowRight,
  ShoppingBag,
} from "lucide-react";
import { Link } from "react-router-dom";

import CartItem from "../components/CartItem";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const {
    cart,
    subtotal,
    deliveryFee,
    total,
  } = useCart();

  if (cart.length === 0) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-4xl flex-col items-center justify-center px-4 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-orange-50 text-orange-500">
          <ShoppingBag size={32} />
        </div>

        <h1 className="mt-5 text-3xl font-bold">
          Your cart is empty
        </h1>

        <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
          Add some delicious meals to your cart to start
          your order.
        </p>

        <Link
          to="/menu"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-bold text-white"
        >
          Explore Menu
          <ArrowRight size={17} />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <p className="text-xs font-bold uppercase tracking-wider text-orange-500">
        Your Order
      </p>

      <h1 className="mt-1 text-3xl font-bold">
        Shopping Cart
      </h1>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          {cart.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>

        <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold">
            Order Summary
          </h2>

          <div className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-500">
                Subtotal
              </span>

              <span>
                ${subtotal.toFixed(2)}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-500">
                Delivery
              </span>

              <span>
                ${deliveryFee.toFixed(2)}
              </span>
            </div>
          </div>

          <div className="my-5 border-t border-slate-200" />

          <div className="flex items-center justify-between">
            <span className="font-semibold">
              Total
            </span>

            <span className="text-2xl font-bold">
              ${total.toFixed(2)}
            </span>
          </div>

          <Link
            to="/checkout"
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 py-3 text-sm font-bold text-white hover:bg-orange-600"
          >
            Checkout
            <ArrowRight size={17} />
          </Link>
        </aside>
      </div>
    </div>
  );
}