import { BookHeart, Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { to: "#home", label: "Home" },
  { to: "#entries", label: "My Entries" },
  { to: "#entry-form", label: "New Entry" },
];

const linkClass =
  "rounded-full px-4 py-2 text-sm text-[#62594f] transition-colors hover:bg-[#f1eee6]";

function Navbar({ onNewEntry }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);
  const handleNewEntry = () => {
    closeMenu();
    onNewEntry();
  };

  return (
    <header className="border-b border-[#e8e3d9] bg-[#fffdf8]">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-8">
        <a
          href="#home"
          onClick={closeMenu}
          className="flex items-center gap-2 text-xl font-semibold tracking-tight text-[#3f352b]"
        >
          <BookHeart aria-hidden="true" size={23} strokeWidth={1.7} className="text-[#71816c]" />
          <span>DearDiary</span>
        </a>

        <button
          type="button"
          className="rounded-lg p-2 text-[#62594f] hover:bg-[#f1eee6] sm:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        <div className="hidden items-center gap-1 sm:flex">
          {links.map((link) => link.label === "New Entry" ? (
            <button
              key={link.to}
              type="button"
              onClick={handleNewEntry}
              className={linkClass}
            >
              {link.label}
            </button>
          ) : (
            <a
              key={link.to}
              href={link.to}
              className={linkClass}
            >
              {link.label}
            </a>
          ))}
        </div>

        {menuOpen && (
          <div className="flex w-full flex-col gap-1 border-t border-[#e8e3d9] pt-3 sm:hidden">
            {links.map((link) => link.label === "New Entry" ? (
              <button
                key={link.to}
                type="button"
                onClick={handleNewEntry}
                className={`${linkClass} text-left`}
              >
                {link.label}
              </button>
            ) : (
              <a
                key={link.to}
                href={link.to}
                onClick={closeMenu}
                className={linkClass}
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
