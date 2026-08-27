import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import "./Breadcrumbs.css";

export default function Breadcrumbs({ items, theme = "light" }) {
  return (
    <nav
      className={`breadcrumbs breadcrumbs--${theme}`}
      aria-label="Breadcrumb"
    >
      <ol>
        {items.map((item, index) => {
          const isCurrent = index === items.length - 1;

          return (
            <li key={`${item.label}-${item.to ?? "current"}`}>
              {index > 0 ? (
                <ChevronRight
                  className="breadcrumbs__separator"
                  aria-hidden="true"
                  size={15}
                />
              ) : null}

              {isCurrent || !item.to ? (
                <span aria-current={isCurrent ? "page" : undefined}>
                  {item.label}
                </span>
              ) : (
                <Link to={item.to}>{item.label}</Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
