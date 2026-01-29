import { Link } from "react-router-dom"

import heroBg from "../assets/images/news-hero.png"
import subscribeBg from "../assets/images/subscribe-bg.png"

import lettuceImg from "../assets/images/news-lettuce.png"
import tomatoImg from "../assets/images/news-tomato.png"
import vitaminCImg from "../assets/images/news-vitamin-c.png"
import farmerImg from "../assets/images/news-farmer.png"
import fruitsImg from "../assets/images/news-fruits.png"
import plasticImg from "../assets/images/news-plastic.png"

/* ================= NEWS DATA ================= */
const NEWS = [
  {
    id: 1,
    title: "The Benefits of Vitamin D & How to Get It",
    desc: "Simply dummy text of the printing and typesetting industry.",
    date: "25 Nov",
    image: lettuceImg,
  },
  {
    id: 2,
    title: "The Benefits of Vitamin D & How to Get It",
    desc: "Simply dummy text of the printing and typesetting industry.",
    date: "25 Nov",
    image: tomatoImg,
  },
  {
    id: 3,
    title: "Benefits of Vitamin C & How to Get It",
    desc: "Simply dummy text of the printing and typesetting industry.",
    date: "25 Nov",
    image: vitaminCImg,
  },
  {
    id: 4,
    title: "Research More Organic Foods",
    desc: "Simply dummy text of the printing and typesetting industry.",
    date: "25 Nov",
    image: farmerImg,
  },
  {
    id: 5,
    title: "Everyday Fresh Fruits",
    desc: "Simply dummy text of the printing and typesetting industry.",
    date: "25 Nov",
    image: fruitsImg,
  },
  {
    id: 6,
    title: "Don’t Use Plastic Product! It’s Kill Nature",
    desc: "Simply dummy text of the printing and typesetting industry.",
    date: "25 Nov",
    image: plasticImg,
  },
]

export default function News() {
  return (
    <main className="bg-white">

      {/* ================= HERO ================= */}
      <section
        className="relative w-full h-[260px] bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <h1 className="text-3xl lg:text-4xl font-extrabold text-[#243C3C]">
          Новости
        </h1>
      </section>

      {/* ================= NEWS GRID ================= */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <div className="grid sm:grid-cols-2 gap-8">

            {NEWS.map(item => (
              <Link
                key={item.id}
                to={`/news/${item.id}`} // ✅ IMPORTANT
                className="relative rounded-3xl overflow-hidden block hover:shadow-lg transition"
              >
                {/* Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-[320px] w-full object-cover"
                  draggable="false"
                />

                {/* Date */}
                <span className="absolute top-4 left-4 bg-white rounded-full h-14 w-14 flex items-center justify-center text-xs font-semibold text-[#243C3C]">
                  {item.date}
                </span>

                {/* Card */}
                <div className="absolute bottom-4 left-4 right-4 bg-white rounded-2xl p-6 shadow-md">
                  <h3 className="font-semibold text-[#243C3C] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-4">
                    {item.desc}
                  </p>
                  <span className="text-sm font-medium text-[#243C3C] flex items-center gap-2">
                    Читать дальше
                    <span className="h-2 w-2 rounded-full bg-[#243C3C]" />
                  </span>
                </div>
              </Link>
            ))}

          </div>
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
