import { useState } from "react";
import { NavLink } from "react-router";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { navItems } from "~/components/constant";

export function Navbar() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const linkClass = ({
    isActive,
  }: {
    isActive: boolean;
  }) => `relative py-2 text-sm font-medium transition-colors duration-200
    ${isActive ? "text-blue-600" : "text-slate-600 hover:text-blue-600"}
    after:absolute after:bottom-0 after:left-0 after:h-0.5
    after:bg-blue-600 after:transition-all after:duration-300
    ${isActive ? "after:w-full" : "after:w-0 hover:after:w-full"}`;
  const desktopNav = (
    <div className="hidden items-center gap-9 md:flex">
      {navItems.map((item) => (
        <NavLink
          key={item.label}
          to={item.path}
          end={item.path === "/"}
          className={linkClass}
        >
          {item.label}
        </NavLink>
      ))}
    </div>
  );
  const desktopCTA = (
    <NavLink
      to="/contact"
      className="hidden items-center gap-2 rounded-full border border-blue-600 px-5 py-2.5 text-sm font-semibold text-blue-600 transition-all duration-200 hover:bg-blue-600 hover:text-white md:inline-flex"
    >
      Get in touch
      <ArrowUpRight size={16} />
    </NavLink>
  );
  const mobileNav = (
    <div
      id="mobile-navigation"
      className="border-t border-slate-100 bg-white px-6 py-5 md:hidden"
    >
      <div className="flex flex-col gap-4">
        {navItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.path}
            end={item.path === "/"}
            onClick={() => setIsOpen(false)}
            className={({ isActive }) =>
              `text-sm font-semibold transition-colors ${
                isActive
                  ? "text-blue-600"
                  : "text-slate-600 hover:text-blue-600"
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </div>
    </div>
  );

  const mobileCTA = (
    <NavLink
      to="/contact"
      onClick={() => setIsOpen(false)}
      className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
    >
      Get in touch
      <ArrowUpRight size={16} />
    </NavLink>
  );
  const mobileMenu = (
    <button
      type="button"
      aria-label={isOpen ? "Close navigation" : "Open navigation"}
      aria-expanded={isOpen}
      aria-controls="mobile-navigation"
      onClick={() => setIsOpen((prev) => !prev)}
      className="rounded-lg p-2 text-slate-700 transition hover:bg-slate-100 md:hidden"
    >
      {isOpen ? <X size={24} /> : <Menu size={24} />}
    </button>
  );
  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/90 backdrop-blur-lg">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <NavLink to="/" className="flex items-center gap-2">
          <span className="text-3xl font-extrabold tracking-tighter text-blue-600">
            //
          </span>
          <span className="text-lg font-bold tracking-tight text-slate-900">
            Zatil Imani
          </span>
        </NavLink>
        {desktopNav}
        {desktopCTA}
        {mobileMenu}
        {isOpen && mobileNav}
        {isOpen && mobileCTA}
      </nav>
    </header>
  );
}
