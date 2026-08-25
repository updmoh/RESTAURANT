import { NavLink, Link } from "react-router-dom";
import { ShoppingBag, Utensils } from "lucide-react";

import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { totalItems } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500 text-white">
            <Utensils size={20} />
          </div>

          <div>
            <h1 className="text-lg font-bold text-slate-900">
              FoodGo
            </h1>
            <p className="text-[10px] text-slate-500">
              Food ordering
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "text-sm font-semibold text-orange-600"
                : "text-sm font-medium text-slate-600 hover:text-orange-600"
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/menu"
            className={({ isActive }) =>
              isActive
                ? "text-sm font-semibold text-orange-600"
                : "text-sm font-medium text-slate-600 hover:text-orange-600"
            }
          >
            Menu
          </NavLink>
        </nav>

        <Link
          to="/cart"
          className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-700 hover:bg-orange-50 hover:text-orange-600"
        >
          <ShoppingBag size={20} />

          {totalItems > 0 && (
            <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-orange-500 px-1 text-[10px] font-bold text-white">
              {totalItems}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}