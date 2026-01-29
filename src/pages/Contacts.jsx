import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiHome,
  FiInstagram,
  FiFacebook,
  FiTwitter,
  FiYoutube,
} from "react-icons/fi"

import heroBg from "../assets/images/contacts-hero.png"
import fruitsImg from "../assets/images/contacts-fruits.png"
import leafBg from "../assets/images/contacts-leaf.png"
import subscribeBg from "../assets/images/subscribe-bg.png"

export default function Contacts() {
  return (
    <main className="bg-white">

      {/* ================= HERO ================= */}
      <section
        className="relative w-full h-[260px] bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <h1 className="text-3xl lg:text-4xl font-extrabold text-[#243C3C]">
          Контакты
        </h1>
      </section>

      {/* ================= INTRO ================= */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-16 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          <div className="flex justify-center">
            <img
              src={fruitsImg}
              alt="Fruits"
              className="rounded-3xl max-w-md w-full"
              draggable="false"
            />
          </div>

          <div>
            <h2 className="text-2xl lg:text-3xl font-extrabold text-[#243C3C] mb-6">
              Мы с удовольствием поговорим о том, <br />
              как мы можем работать вместе.
            </h2>

            <p className="text-gray-600 text-sm mb-8 max-w-md">
              Simply dummy text of the printing and typesetting industry.
              Lorem Ipsum has ceased to be the industry standard.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-4 bg-gray-50 rounded-xl p-4 max-w-sm">
                <FiMail className="text-green-600 text-lg" />
                <div>
                  <p className="text-xs text-gray-500">Сообщение</p>
                  <p className="text-sm font-medium">support@belalea.by</p>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-gray-50 rounded-xl p-4 max-w-sm">
                <FiPhone className="text-green-600 text-lg" />
                <div>
                  <p className="text-xs text-gray-500">Звонок</p>
                  <p className="text-sm font-medium">+375 (29) 789 78 95</p>
                </div>
              </div>
            </div>

            {/* Socials */}
            <div className="flex gap-4 mt-6">
              <span className="h-9 w-9 rounded-full bg-gray-100 flex items-center justify-center">
                <FiInstagram />
              </span>
              <span className="h-9 w-9 rounded-full bg-gray-100 flex items-center justify-center">
                <FiFacebook />
              </span>
              <span className="h-9 w-9 rounded-full bg-gray-100 flex items-center justify-center">
                <FiTwitter />
              </span>
              <span className="h-9 w-9 rounded-full bg-gray-100 flex items-center justify-center">
                <FiYoutube />
              </span>
            </div>
          </div>

        </div>
      </section>

      {/* ================= ADDRESS ================= */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">

          <div className="relative rounded-3xl overflow-hidden h-[420px]">
            <div
              className="absolute inset-0 bg-cover bg-no-repeat"
              style={{
                backgroundImage: `url(${leafBg})`,
                backgroundPosition: "left center",
              }}
            />

            <div className="relative z-10 h-full flex items-center justify-end pr-6">
              <div className="bg-white rounded-3xl p-8 max-w-sm shadow-xl">
                <p className="text-green-500 mb-2 italic">
                  Где мы?
                </p>

                <h3 className="text-2xl font-extrabold text-[#243C3C] mb-4">
                  Наш адрес
                </h3>

                <p className="text-sm text-gray-600 mb-6">
                  Мы находимся в самом экологически чистом районе Беларуси.
                </p>

                <div className="space-y-4 text-sm">
                  <div className="flex gap-3">
                    <FiMapPin className="text-green-600 mt-1" />
                    <p>
                      <strong>Офис:</strong><br />
                      г. Клецк, ул. Автисова
                    </p>
                  </div>

                  <div className="flex gap-3">
                    <FiHome className="text-green-600 mt-1" />
                    <p>
                      <strong>Производство:</strong><br />
                      г. Клецк, ул. Нагдаляна
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ================= FORM ================= */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <form className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <input className="border rounded-xl px-4 py-3 text-sm" placeholder="Как вас зовут?" />
            <input className="border rounded-xl px-4 py-3 text-sm" placeholder="Ваша почта" />
            <input className="border rounded-xl px-4 py-3 text-sm" placeholder="Компания" />
            <input className="border rounded-xl px-4 py-3 text-sm" placeholder="Тема обращения" />

            <textarea
              rows="5"
              placeholder="Сообщение"
              className="md:col-span-2 border rounded-xl px-4 py-3 text-sm"
            />

            <button className="bg-[#243C3C] text-white px-8 py-3 rounded-xl text-sm font-medium w-fit">
              Отправить
            </button>

          </form>
        </div>
      </section>

      {/* ================= SUBSCRIBE ================= */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <div className="relative overflow-hidden rounded-[28px] bg-[#FF8A3D]">
            <img
              src={subscribeBg}
              alt=""
              className="absolute inset-0 w-full h-full object-cover rotate-[-4deg] scale-110"
            />
            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6 px-8 lg:px-14 py-14">
              <h3 className="text-white text-2xl lg:text-3xl font-extrabold">
                Узнайте первыми <br /> о новых акциях!
              </h3>
              <div className="flex w-full max-w-xl bg-white rounded-xl overflow-hidden">
                <input className="flex-1 px-5 py-4 outline-none text-sm" placeholder="Введите ваш e-mail адрес" />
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
