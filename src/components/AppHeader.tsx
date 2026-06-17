import { ChefHat, Menu as MenuIcon } from "lucide-react";

type AppHeaderProps = {
  currentView: "customer" | "kitchen";
  onChangeView: (view: "customer" | "kitchen") => void;
};

export function AppHeader({ currentView, onChangeView }: AppHeaderProps) {
  return (
    <header className="app-header">
      <div className="brand-mark">
        <MenuIcon size={20} />
        <span>QR Order Platform</span>
      </div>

      <nav className="view-switcher" aria-label="App views">
        <button
          className={currentView === "customer" ? "active" : ""}
          onClick={() => onChangeView("customer")}
        >
          Menu
        </button>
        <button
          className={currentView === "kitchen" ? "active" : ""}
          onClick={() => onChangeView("kitchen")}
        >
          <ChefHat size={16} /> Kitchen
        </button>
      </nav>
    </header>
  );
}
