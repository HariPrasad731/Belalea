import { NavLink } from "react-router-dom"
import bg404 from "../assets/images/404.png" // flower background image

export default function NotFound() {
  return (
    <main className="bg-white">

      <section
        className="relative w-full min-h-[520px] bg-cover bg-center"
        style={{ backgroundImage: `url(${bg404})` }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-16 h-full">

          {/* GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[520px] items-center">

            {/* LEFT EMPTY (keeps flowers visible) */}
            <div />

            {/* RIGHT CONTENT */}
            <div className="max-w-lg">

              {/* 404 */}
              <h1 className="text-[120px] leading-none font-extrabold text-[#9FB3B0]">
                404
              </h1>

              {/* TITLE */}
              <h2 className="text-2xl lg:text-3xl font-extrabold text-[#243C3C] mt-4">
                Страница не найдена
              </h2>

              {/* SUBTITLE */}
              <p className="text-sm text-gray-600 mt-3 max-w-md">
                The page you are looking for doesn't exist or has been moved
              </p>

              {/* BUTTON */}
              <NavLink
                to="/catalog"
                className="inline-flex items-center gap-2 mt-8 bg-[#243C3C] text-white px-6 py-3 rounded-xl text-sm font-medium hover:opacity-90 transition"
              >
                В каталог
                <span className="text-lg">→</span>
              </NavLink>

            </div>
          </div>
        </div>
      </section>

    </main>
  )
}
