import { Link } from "react-router-dom"

import newsTitle from "../assets/images/news-title.png"
import lettuceImg from "../assets/images/news-lettuce.png"
import tomatoImg from "../assets/images/news-tomato.png"
import arrow from "../assets/images/arrow.png"

const NEWS = [
  {
    id: 1,
    image: lettuceImg,
    date: "25 Авг.",
    title: "Витаминная заправка для летнего салата",
    desc: "Simply dummy text of the printing and typesetting industry. Lorem Ipsum",
  },
  {
    id: 2,
    image: tomatoImg,
    date: "25 Окт.",
    title: "Каких витаминов не хватает осенью?",
    desc: "Simply dummy text of the printing and typesetting industry. Lorem Ipsum",
  },
]

export default function News() {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-16 py-24">

        {/* ================= HEADER ================= */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 mb-14">
          <div>
            <img
              src={newsTitle}
              alt="Новости"
              className="h-10 mb-3"
              draggable="false"
            />
            <h2 className="text-2xl lg:text-3xl font-extrabold text-[#243C3C] max-w-xl">
              Новости об органических продуктах и многом другом
            </h2>
          </div>

          {/* 👉 OPEN FULL NEWS PAGE */}
          <Link
            to="/news"
            className="inline-flex items-center gap-2 border border-[#243C3C] text-[#243C3C] px-6 py-3 rounded-xl text-sm font-medium hover:bg-[#243C3C] hover:text-white transition"
          >
            Больше новостей
            <img src={arrow} alt="" className="w-4 h-4" />
          </Link>
        </div>

        {/* ================= NEWS CARDS ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {NEWS.map((item) => (
            <div
              key={item.id}
              className="relative h-[420px] rounded-3xl overflow-hidden bg-cover bg-center"
              style={{ backgroundImage: `url(${item.image})` }}
            >
              {/* Date */}
              <div className="absolute top-6 left-6 bg-white w-14 h-14 rounded-full flex items-center justify-center text-sm font-semibold text-[#243C3C] text-center leading-tight z-10">
                {item.date}
              </div>

              {/* White content card */}
              <div className="absolute left-6 right-6 bottom-6 bg-white rounded-3xl p-6 shadow-xl">
                <h3 className="text-[#243C3C] font-bold mb-2">
                  {item.title}
                </h3>

                <p className="text-sm text-gray-600 mb-4">
                  {item.desc}
                </p>

                {/* 👉 OPEN SINGLE NEWS PAGE */}
                <Link
                  to={`/news/${item.id}`}
                  className="inline-flex items-center gap-2 bg-[#F2CF63] text-[#243C3C] px-6 py-3 rounded-xl text-sm font-medium hover:opacity-90 transition"
                >
                  Подробнее
                  <img src={arrow} alt="" className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
