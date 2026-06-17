import { Search } from "lucide-react";

type MenuToolbarProps = {
  categories: string[];
  selectedCategory: string;
  searchText: string;
  onSelectCategory: (category: string) => void;
  onSearchTextChange: (searchText: string) => void;
};

export function MenuToolbar({
  categories,
  selectedCategory,
  searchText,
  onSelectCategory,
  onSearchTextChange
}: MenuToolbarProps) {
  return (
    <section className="toolbar" aria-label="Menu controls">
      <label className="search-box">
        <Search size={18} />
        <input
          value={searchText}
          onChange={(event) => onSearchTextChange(event.target.value)}
          placeholder="Search dishes"
        />
      </label>

      <div className="category-tabs">
        {categories.map((category) => (
          <button
            className={category === selectedCategory ? "active" : ""}
            key={category}
            onClick={() => onSelectCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>
    </section>
  );
}
