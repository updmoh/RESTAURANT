const categories = [
  "All",
  "Burgers",
  "Pizza",
  "Main Course",
  "Pasta",
  "Salads",
  "Wraps",
  "Desserts",
  "Drinks",
];

export default function CategoryBar({ active, onChange }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onChange(category)}
          className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition ${
            active === category
              ? "bg-orange-500 text-white"
              : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-orange-50 hover:text-orange-600"
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}