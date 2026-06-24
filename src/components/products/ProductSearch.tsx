type ProductSearchProps = {
  value: string;
  onChange: (value: string) => void;
};

export function ProductSearch({ value, onChange }: ProductSearchProps) {
  return (
    <div className="min-w-0 flex-1">
      <label htmlFor="product-search" className="text-sm font-semibold text-slate-800">
        Search
      </label>
      <div className="mt-2 flex rounded-md border border-slate-200 bg-white shadow-sm focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-100">
        <input
          id="product-search"
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Search products, features, or filing needs"
          className="min-w-0 flex-1 rounded-md border-0 bg-transparent px-3 py-2 text-sm text-slate-950 outline-none placeholder:text-slate-400"
        />
        {value ? (
          <button
            type="button"
            onClick={() => onChange("")}
            className="px-3 text-sm font-semibold text-slate-500 transition hover:text-slate-900"
            aria-label="Clear product search"
          >
            Clear
          </button>
        ) : null}
      </div>
    </div>
  );
}
