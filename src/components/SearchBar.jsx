import { Search } from "lucide-react";

export default function SearchBar({ value = "", onChange = () => {} }) {
  return (
    <div className="relative w-full max-w-3xl mx-auto">
      <div className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/5 flex items-center justify-center pointer-events-none">
        <Search className="w-4 h-4 text-white/70" />
      </div>

      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search for movies or TV series"
        aria-label="Search"
        className="w-full rounded-full bg-[#0F1418] text-white placeholder:text-white/50 pl-14 pr-4 py-3 shadow-sm border border-transparent focus:outline-none focus:ring-0"
      />
    </div>
  );
}
