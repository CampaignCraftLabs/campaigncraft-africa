import { useEffect, useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Link, NavLink, useLocation } from "react-router-dom";

import logo from "../../assets/logos/campaigncraft-primary.png";
import { PRIMARY_NAVIGATION, ROUTES } from "../../data/siteNavigation";
import "./Navbar.css";

function NavItem({ item, onNavigate }) {
  return (
    <NavLink
      className={({ isActive }) =>
        `navbar__link${isActive ? " navbar__link--active" : ""}`
      }
      to={item.to}
      onClick={onNavigate}
    >
      {item.label}
    </NavLink>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const menuId = useId();
  const { pathname } = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <header className="navbar" data-open={isOpen}>
      <div className="container navbar__inner">
        <Link className="navbar__brand" to={ROUTES.home} aria-label="CampaignCraft Africa home">
          <img
            className="navbar__logo"
            src={logo}
            alt="CampaignCraft Africa — Strategy. Stories. Trust."
          />
        </Link>

        <nav className="navbar__desktop" aria-label="Primary navigation">
          <div className="navbar__links">
            {PRIMARY_NAVIGATION.map((item) => (
              <NavItem key={item.to} item={item} />
            ))}
          </div>

          <Link className="button button--primary navbar__cta" to={ROUTES.campaignAudit}>
            Request an Audit
            <ArrowUpRight aria-hidden="true" size={18} />
          </Link>
        </nav>

        <button
          className="navbar__toggle"
          type="button"
          aria-expanded={isOpen}
          aria-controls={menuId}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setIsOpen((current) => !current)}
        >
          {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      <AnimatePresence initial={false}>
        {isOpen ? (
          <motion.div
            id={menuId}
            className="navbar__mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <nav className="container navbar__mobile-panel" aria-label="Mobile navigation">
              <div className="navbar__mobile-links">
                {PRIMARY_NAVIGATION.map((item) => (
                  <NavItem
                    key={item.to}
                    item={item}
                    onNavigate={() => setIsOpen(false)}
                  />
                ))}
              </div>

              <Link
                className="button button--primary button--full"
                to={ROUTES.campaignAudit}
                onClick={() => setIsOpen(false)}
              >
                Request a Campaign Clarity Audit
                <ArrowUpRight aria-hidden="true" size={18} />
              </Link>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
