import { Sparkles, Utensils } from "lucide-react";
import type { Tenant } from "../types";

type HeroProps = {
  tenant: Tenant;
};

export function Hero({ tenant }: HeroProps) {
  return (
    <section className="hero" aria-label="Restaurant introduction">
      <div>
        <p className="eyebrow"><Utensils size={16} /> {tenant.branch.name}</p>
        <h1>{tenant.name}</h1>
        <p className="hero-copy">{tenant.tagline}</p>
      </div>
      <div className="hero-badge">
        <Sparkles size={18} />
        Chef picks ready today
      </div>
    </section>
  );
}
