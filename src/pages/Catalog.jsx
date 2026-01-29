import { Link, useParams } from "react-router-dom"

import heroBg from "../assets/images/catalog-hero.png"
import oilImg from "../assets/images/oil.png"
import flourImg from "../assets/images/flour.png"
import subscribeBg from "../assets/images/subscribe-bg.png"

/* ================= PRODUCTS ================= */
const PRODUCTS = [
  { id: 1, title: "Масло тыквенное, 250мл", category: "Масла", image: oilImg },
  { id: 2, title: "Масло кунжутное, 250мл", category: "Масла", image: oilImg },
  { id: 3, title: "Масло грецкого ореха, 250 мл", category: "Масла", image: oilImg },
  { id: 4, title: "Масло конопляное, 250мл", category: "Масла", image: oilImg },

  { id: 5, title: "Мука рисовая, 250 мл", category: "Мука", image: flourImg },
  { id: 6, title: "Мука рисовая, 250 мл", category: "Мука", image: flourImg },
  { id: 7, title: "Мука рисовая, 250 мл", category: "Мука", image: flourImg },
  { id: 8, title: "Мука рисовая, 250 мл", category: "Мука", image: flourImg },

  { id: 9, title: "Масло тыквенное, 250мл", category: "Масла", image: oilImg },
  { id: 10, title: "Масло кунжутное, 250мл", category: "Масла", image: oilImg },
  { id: 11, title: "Масло грецкого ореха, 250 мл", category: "Масла", image: oilImg },
  { id: 12, title: "Масло конопляное, 250мл", category: "Масла", image: oilImg },
]

export default function Catalog() {
  const { category } = useParams()

  // 🔹 SAFE FILTER (no breaking)
  const filteredProducts = category
    ? PRODUCTS.filter(p =>
        category === "oils" ? p.category === "Масла" : p.category === "Мука"
      )
    : PRODUCTS

  return (
    <main className="bg-white">

      {/* ================= HERO ================= */}
      <section
        className="relative w-full h-[260px] bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <h1 className="text-2xl lg:text-3xl font-extrabold text-[#243C3C]">
          {category === "oils"
            ? "Масла"
            : category === "flour"
            ? "Мука"
            : "Каталог"}
        </h1>
      </section>

      {/* ================= PRODUCTS GRID ================= */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map(product => (
              <Link
                key={product.id}
                to={`/product/${product.id}`}
                className="bg-[#F9F9F9] rounded-3xl p-4 block hover:shadow-md transition"
              >
                {/* INNER WHITE CARD */}
                <div className="bg-white rounded-2xl p-4 relative h-full">

                  {/* Badge */}
                  <span className="absolute top-4 left-4 bg-[#243C3C] text-white text-xs px-3 py-1 rounded-full">
                    {product.category}
                  </span>

                  {/* Image */}
                  <div className="h-[220px] flex items-center justify-center mb-4">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="h-full object-contain"
                      draggable="false"
                    />
                  </div>

                  {/* Title */}
                  <p className="text-center text-sm font-medium text-[#243C3C]">
                    {product.title}
                  </p>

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
