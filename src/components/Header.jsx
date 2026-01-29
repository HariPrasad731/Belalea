import { useState } from "react"
import { NavLink } from "react-router-dom"
import { FiMenu, FiX, FiSearch } from "react-icons/fi"
import logo from "../assets/images/logo.png"

const linkBase =
  "hover:text-primary transition relative after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-primary after:transition-all"

const linkActive = "text-primary after:w-full"

export default function Header() {
  const [open, setOpen] = useState(false)

  const closeMenu = () => setOpen(false)

  return (
    <header className="sticky top-0 z-50 bg-white border-b">
      <div className="max-w-7xl mx-auto px-4">
        <div className="h-20 flex items-center justify-between">

          {/* LOGO */}
          <NavLink to="/" className="flex items-center gap-2">
            <img
              src={logo}
              alt="Belaléa"
              className="h-10 w-auto"
              draggable="false"
            />
          </NavLink>

          {/* DESKTOP NAV */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-gray-700">
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `${linkBase} ${isActive ? linkActive : ""}`
              }
            >
              О нас
            </NavLink>

            <NavLink
              to="/catalog"
              className={({ isActive }) =>
                `${linkBase} flex items-center gap-1 ${isActive ? linkActive : ""}`
              }
            >
              Каталог
              <span className="text-xs">▼</span>
            </NavLink>

            {/* Intentionally goes to 404 */}
            <NavLink
              to="/dealers"
              className={({ isActive }) =>
                `${linkBase} ${isActive ? linkActive : ""}`
              }
            >
              Дилерам
            </NavLink>

            <NavLink
              to="/news"
              className={({ isActive }) =>
                `${linkBase} ${isActive ? linkActive : ""}`
              }
            >
              Новости
            </NavLink>
          </nav>

          {/* RIGHT ACTIONS */}
          <div className="flex items-center gap-3">

            {/* SEARCH (desktop only) */}
            <div className="hidden md:flex items-center bg-gray-100 rounded-full pl-4 pr-2 h-11 w-72">
              <input
                type="text"
                placeholder="Поиск"
                className="bg-transparent outline-none text-sm flex-1"
              />
              <button className="h-8 w-8 flex items-center justify-center rounded-full bg-primary text-white">
                <FiSearch size={16} />
              </button>
            </div>

            {/* CONTACTS */}
            <NavLink
              to="/contacts"
              className="hidden sm:flex items-center gap-3 border rounded-full px-4 h-11 hover:bg-gray-50 transition"
            >
              <span className="h-6 w-6 rounded-full bg-[#234C59]" />
              <span className="text-sm font-medium text-gray-800">
                Контакты
              </span>
            </NavLink>

            {/* HAMBURGER (mobile) */}
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden h-10 w-10 flex items-center justify-center rounded-lg hover:bg-gray-100 transition"
              aria-label="Toggle menu"
            >
              {open ? <FiX size={22} /> : <FiMenu size={22} />}
            </button>

          </div>
        </div>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="lg:hidden border-t bg-white">
          <nav className="flex flex-col px-6 py-6 gap-5 text-sm font-medium text-gray-700">

            <NavLink to="/about" onClick={closeMenu}>
              О нас
            </NavLink>

            <NavLink to="/catalog" onClick={closeMenu}>
              Каталог
            </NavLink>

            {/* Goes to 404 by design */}
            <NavLink to="/dealers" onClick={closeMenu}>
              Дилерам
            </NavLink>

            <NavLink to="/news" onClick={closeMenu}>
              Новости
            </NavLink>

            <NavLink
              to="/contacts"
              onClick={closeMenu}
              className="mt-4 inline-flex items-center justify-center border rounded-xl h-11"
            >
              Контакты
            </NavLink>

          </nav>
        </div>
      )}
    </header>
  )
}
