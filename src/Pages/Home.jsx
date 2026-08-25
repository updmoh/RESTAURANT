import { ArrowRight, Search, Star } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import { foods } from "../data/foods";
import CategoryBar from "../components/CategoryBar";
import FoodCard from "../components/FoodCard";

export default function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredFoods = useMemo(() => {
    return foods.filter((food) => {
      const matchesSearch =
        food.name.toLowerCase().includes(
          search.toLowerCase()
        );

      const matchesCategory =
        category === "All" ||
        food.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <section className="overflow-hidden rounded-3xl bg-gradient-to-r from-orange-500 to-amber-400">
        <div className="grid items-center gap-8 px-6 py-12 sm:px-10 lg:grid-cols-2 lg:px-14">
          <div className="text-white">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-100">
              Delicious • Fast • Simple
            </p>

            <h2 className="mt-3 text-4xl font-bold leading-tight sm:text-5xl">
              Your favorite food,
              <br />
              delivered.
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-7 text-orange-50 sm:text-base">
              Discover delicious meals, add them to your cart,
              and place your order in just a few clicks.
            </p>

            <Link
              to="/menu"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-orange-600 hover:bg-orange-50"
            >
              Explore Menu
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="hidden lg:block">
            <img
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
              alt="Food"
              className="h-72 w-full rounded-3xl object-cover shadow-2xl"
            />
          </div>
        </div>
      </section>

      <section className="mt-10">
        <div className="mb-5">
          <p className="text-xs font-bold uppercase tracking-wider text-orange-500">
            Browse
          </p>
          <h2 className="mt-1 text-2xl font-bold text-slate-900">
            What are you craving?
          </h2>
        </div>

        <CategoryBar
          active={category}
          onChange={setCategory}
        />
      </section>

      <section className="mt-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-orange-500">
              Menu
            </p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900">
              Popular meals
            </h2>
          </div>

          <div className="relative w-full sm:w-72">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              placeholder="Search food..."
              className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
            />
          </div>
        </div>

        {filteredFoods.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-12 text-center">
            <p className="text-slate-500">
              No meals found.
            </p>
          </div>
        ) : (
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredFoods.map((food) => (
              <FoodCard key={food.id} food={food} />
            ))}
          </div>
        )}
      </section>

      <section className="mt-12 grid gap-4 md:grid-cols-3">
        {[
          {
            title: "Fast delivery",
            text: "Fresh meals delivered quickly to your door.",
          },
          {
            title: "Fresh ingredients",
            text: "Quality ingredients in every meal.",
          },
          {
            title: "Easy ordering",
            text: "Simple shopping and secure checkout flow.",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-slate-200 bg-white p-5"
          >
            <div className="flex items-center gap-2">
              <Star
                size={17}
                className="fill-orange-400 text-orange-400"
              />
              <h3 className="font-bold text-slate-900">
                {item.title}
              </h3>
            </div>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              {item.text}
            </p>
          </div>
        ))}
      </section>
    </div>
  );
}