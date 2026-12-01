import { ChevronRight, Home } from "lucide-react";
import { Link } from "react-router-dom";
import { useT, useTx } from "@/i18n/LanguageProvider";

interface BreadcrumbProps {
  items: { label: string; href?: string }[];
}

/** Static (no entrance animation) breadcrumb trail; "Home" is always first. */
const Breadcrumb = ({ items }: BreadcrumbProps) => {
  const t = useT();
  const tx = useTx();
  const trail = items.filter((item) => item.href !== "/" && item.label !== "Home" && item.label !== t("Home"));

  return (
    <nav aria-label="Breadcrumb" className="py-4 bg-muted/50">
      <div className="container mx-auto px-4">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
          <li>
            <Link to="/" className="flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors">
              <Home size={14} aria-hidden />
              <span>{tx("Home")}</span>
            </Link>
          </li>
          {trail.map((item, index) => {
            const last = index === trail.length - 1;
            return (
              <li key={item.label} className="flex items-center gap-2">
                <ChevronRight size={14} className="text-muted-foreground/50" aria-hidden />
                {item.href && !last ? (
                  <Link to={item.href} className="text-muted-foreground hover:text-primary transition-colors">
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-foreground font-medium" aria-current={last ? "page" : undefined}>
                    {item.label}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
};

export default Breadcrumb;
