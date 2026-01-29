import heroBg from "../assets/images/about-hero.png"
import saladImg from "../assets/images/about-salad.png"
import aboutLabel from "../assets/images/about-label.png"

import techIcon from "../assets/images/icon-tech.svg"
import noHormonesIcon from "../assets/images/icon-no-hormones.svg"

import whyLabel from "../assets/images/why-label.png"
import whyGridImg from "../assets/images/why-grid.png"

import iconAvailability from "../assets/images/icon-availability.png"
import iconFresh from "../assets/images/icon-fresh.png"
import iconSupport from "../assets/images/icon-support.png"

import subscribeBg from "../assets/images/subscribe-bg.png"
import oilImg from "../assets/images/oil.png"
import arrow from "../assets/images/arrow.png"

/* ================= MONTHLY OFFERS DATA ================= */
const OFFERS = [
  { id: 1, title: "Масло тыквенное, 250мл" },
  { id: 2, title: "Масло тыквенное, 250мл" },
  { id: 3, title: "Масло тыквенное, 250мл" },
  { id: 4, title: "Масло тыквенное, 250мл" },
]

export default function About() {
  return (
    <main className="bg-white">

      {/* ================= HERO ================= */}
      <section
        className="relative w-full h-[260px] bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <h1 className="text-2xl lg:text-3xl font-extrabold text-[#243C3C]">
          О нас
        </h1>
      </section>

      {/* ================= ABOUT INTRO ================= */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            <img
              src={saladImg}
              alt="Натуральные продукты"
              className="w-full max-w-[520px]"
            />

            <div>
              <img src={aboutLabel} className="h-8 mb-4" />

              <h2 className="text-2xl lg:text-3xl font-extrabold text-[#243C3C] mb-6">
                Натуральные продукты – <br /> здоровое население
              </h2>

              <p className="text-gray-600 text-sm mb-4">
                Simply dummy text of the printing and typesetting industry.
              </p>

              <p className="text-gray-600 text-sm mb-8">
                Simply dummy text of the printing and typesetting industry.
              </p>

              <div className="flex gap-10 mb-10">
                <IconBlock img={techIcon} text="Современная сельхоз. техника" />
                <IconBlock img={noHormonesIcon} text="Выращивание без гормонов" />
              </div>

              <button className="inline-flex items-center gap-2 bg-[#243C3C] text-white px-6 py-3 rounded-lg">
                Контакты
                <img src={arrow} className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* ================= WHY US ================= */}
      <section className="bg-[#FAFAFA] py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <img src={whyLabel} className="h-9 mb-4" />

              <h2 className="text-3xl lg:text-4xl font-extrabold text-[#243C3C] mb-6">
                Мы закупаем семена и <br /> орехи у лучших фермеров.
              </h2>

              <p className="text-gray-600 text-sm mb-8">
                Simply dummy text of the printing and typesetting industry.
              </p>

              <div className="space-y-6">
                <Bullet text="100% Натуральные продукты" />
                <Bullet text="Сертификаты качества и соответствия" />
              </div>
            </div>

            <img
              src={whyGridImg}
              className="w-full max-w-md rounded-2xl"
            />
          </div>

          {/* ICON CARDS */}
          <div className="grid sm:grid-cols-3 gap-6 mt-20">
            <InfoCard icon={iconAvailability} title="Доступность">
              Наша продукция во всех гипермаркетах
            </InfoCard>

            <InfoCard icon={iconFresh} title="100% Свежесть">
              Мы – местный производитель
            </InfoCard>

            <InfoCard icon={iconSupport} title="Поддержка">
              Мы всегда готовы ответить на все вопросы
            </InfoCard>
          </div>

        </div>
      </section>

      {/* ================= MONTHLY OFFERS ================= */}
      <section className="bg-[#8DBA8F] py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">

          <div className="flex items-center justify-between mb-10">
            <h2 className="text-white text-xl lg:text-2xl font-bold">
              Лучшие предложения месяца
            </h2>

            <button className="bg-[#F2CF63] px-6 py-3 rounded-lg font-medium">
              Смотреть все
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {OFFERS.map(item => (
              <div key={item.id} className="bg-white rounded-2xl p-4">
                <span className="text-xs bg-[#243C3C] text-white px-3 py-1 rounded-full">
                  Масла
                </span>

                <div className="h-[220px] flex items-center justify-center my-4">
                  <img src={oilImg} className="h-full object-contain" />
                </div>

                <p className="text-center text-sm font-medium text-[#243C3C]">
                  {item.title}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ================= SUBSCRIBE (ABOUT FOOTER TOP) ================= */}
      <section className="pt-24 pb-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <div className="relative overflow-hidden rounded-[28px] bg-[#FF8A3D]">

            <img
              src={subscribeBg}
              alt=""
              className="absolute inset-0 w-full h-full object-cover rotate-[-4deg] scale-110"
            />

            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6 px-10 lg:px-16 py-16">
              <h3 className="text-white text-2xl lg:text-3xl font-extrabold">
                Узнайте первыми <br /> о новых акциях!
              </h3>

              <div className="flex w-full max-w-xl bg-white rounded-xl overflow-hidden">
                <input
                  type="email"
                  placeholder="Введите ваш e-mail адрес"
                  className="flex-1 px-5 py-4 outline-none text-sm"
                />
                <button className="bg-[#7DBA8E] text-white px-8 text-sm font-medium">
                  Подписаться
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

    </main>
  )
}

/* ================= REUSABLE ================= */

function IconBlock({ img, text }) {
  return (
    <div className="flex items-center gap-3">
      <img src={img} className="w-10 h-10" />
      <span className="text-sm font-medium text-[#243C3C]">{text}</span>
    </div>
  )
}

function Bullet({ text }) {
  return (
    <p className="flex gap-3 text-sm font-medium">
      <span className="h-3 w-3 mt-2 bg-[#8DBA8F] rounded-full" />
      {text}
    </p>
  )
}

function InfoCard({ icon, title, children }) {
  return (
    <div className="bg-white rounded-2xl p-8 text-center shadow-sm">
      <img src={icon} className="h-12 mx-auto mb-4" />
      <h4 className="font-semibold text-[#243C3C] mb-2">{title}</h4>
      <p className="text-sm text-gray-600">{children}</p>
    </div>
  )
}
