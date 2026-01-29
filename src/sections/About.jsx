import { Link } from "react-router-dom"

import aboutBg from "../assets/images/about-bg.png"
import iconLeaf from "../assets/images/icon-leaf.png"
import iconQuality from "../assets/images/icon-quality.png"

export default function About() {
  return (
    <section
      className="relative w-full bg-no-repeat bg-cover bg-[position:40%_center]"
      style={{
        backgroundImage: `url(${aboutBg})`,
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-16 py-28">
        <div className="grid lg:grid-cols-2">

          {/* LEFT EMPTY (image area) */}
          <div />

          {/* RIGHT CONTENT (ON IMAGE) */}
          <div className="max-w-xl text-[#243C3C]">

            {/* Label */}
            <p className="text-[#8DBA8F] italic mb-3">
              О нас
            </p>

            {/* Heading */}
            <h2 className="text-2xl lg:text-3xl font-extrabold mb-4">
              Мы работаем только с качественным сырьём от местных фермеров
            </h2>

            {/* Description */}
            <p className="text-sm text-gray-700 mb-8 leading-relaxed">
              Работа с местными фермерами приносит производственным компаниям
              преимущества в виде высококачественного сырья, укрепляет местное
              сообщество, снижает экологический след и способствует устойчивости
              цепочки поставок, обеспечивая надежность и прозрачность.
            </p>

            {/* Feature 1 */}
            <div className="flex gap-4 mb-6 items-start">
              <div className="h-14 w-14 rounded-2xl bg-white flex items-center justify-center shadow-sm">
                <img
                  src={iconLeaf}
                  alt=""
                  className="h-9 w-9"
                />
              </div>
              <div>
                <p className="font-semibold text-sm">
                  Только натуральная продукция
                </p>
                <p className="text-xs text-gray-700">
                  Мы предлагаем продукты без искусственных добавок,
                  гарантируя чистоту и качество.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="flex gap-4 mb-8 items-start">
              <div className="h-14 w-14 rounded-2xl bg-white flex items-center justify-center shadow-sm">
                <img
                  src={iconQuality}
                  alt=""
                  className="h-9 w-9"
                />
              </div>
              <div>
                <p className="font-semibold text-sm">
                  Высокие стандарты качества
                </p>
                <p className="text-xs text-gray-700">
                  На каждом этапе производства мы стремимся
                  к совершенству и превосходному вкусу.
                </p>
              </div>
            </div>

            {/* CTA → ABOUT PAGE */}
            <Link
              to="/about"
              className="inline-flex items-center gap-2 bg-[#243C3C] hover:bg-[#1d3232] transition text-white px-6 py-3 rounded-lg text-sm font-medium"
            >
              Подробнее
              <span className="h-2 w-2 rounded-full bg-white" />
            </Link>

          </div>
        </div>
      </div>
    </section>
  )
}
