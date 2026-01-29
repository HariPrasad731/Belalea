import { useParams } from "react-router-dom"

import heroBg from "../assets/images/product-heroimg.png"
import oilImg from "../assets/images/oil.png"
import flourImg from "../assets/images/flour.png"
import subscribeBg from "../assets/images/subscribe-bg.png"

const PRODUCTS = [
  { id: 1, title: "Масло тыквенное, 250мл", category: "Масла", image: oilImg },
  { id: 2, title: "Масло кунжутное, 250мл", category: "Масла", image: oilImg },
  { id: 3, title: "Масло грецкого ореха, 250 мл", category: "Масла", image: oilImg },
  { id: 4, title: "Масло конопляное, 250мл", category: "Масла", image: oilImg },

  { id: 5, title: "Мука рисовая, 250 мл", category: "Мука", image: flourImg },
  { id: 6, title: "Мука рисовая, 250 мл", category: "Мука", image: flourImg },
  { id: 7, title: "Мука рисовая, 250 мл", category: "Мука", image: flourImg },
  { id: 8, title: "Мука рисовая, 250 мл", category: "Мука", image: flourImg },
]

export default function Product() {
  const { slug } = useParams()

  const product = PRODUCTS.find(p => p.id === Number(slug))

  if (!product) {
    return (
      <div className="py-40 text-center text-gray-500">
        Product not found
      </div>
    )
  }

  // ✅ FIX: show opposite category
  const relatedCategory =
    product.category === "Масла" ? "Мука" : "Масла"

  const related = PRODUCTS.filter(
    p => p.category === relatedCategory
  ).slice(0, 4)

  return (
    <main className="bg-white">

      {/* HERO */}
      <section
        className="relative w-full h-[260px] bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <h1 className="text-2xl lg:text-3xl font-extrabold text-[#243C3C]">
          {product.category}
        </h1>
      </section>

      {/* PRODUCT */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-16 grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* Image + thumbnails */}
          <div>
            <div className="bg-[#F9F9F9] rounded-3xl p-8 flex items-center justify-center mb-6">
              <img
                src={product.image}
                alt={product.title}
                className="max-h-[380px] object-contain"
              />
            </div>

            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map(i => (
                <div
                  key={i}
                  className="bg-[#F9F9F9] rounded-xl p-3 flex items-center justify-center"
                >
                  <img
                    src={product.image}
                    alt=""
                    className="h-20 object-contain"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Info */}
          <div>
            <h2 className="text-3xl font-extrabold text-[#243C3C] mb-4">
              {product.title}
            </h2>

            <p className="text-sm text-gray-600 mb-8 leading-relaxed">
              Simply dummy text of the printing and typesetting industry.
              Lorem Ipsum has been the industry standard dummy text ever since
              the 1500s.
            </p>

            <div className="flex gap-4">
              <button className="bg-[#C936A3] text-white px-8 py-3 rounded-lg font-medium">
                Wildberries
              </button>

              <button className="bg-[#3B3BF6] text-white px-8 py-3 rounded-lg font-medium">
                OZON
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* RELATED */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">

          <h3 className="text-2xl font-extrabold text-center text-[#243C3C] mb-12">
            Похожие продукты
          </h3>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map(item => (
              <div key={item.id} className="bg-[#EEF3EF] rounded-3xl p-4">
                <div className="bg-white rounded-2xl p-4">
                  <div className="h-[220px] flex items-center justify-center">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full object-contain"
                    />
                  </div>
                </div>

                <p className="text-center text-sm font-medium text-[#243C3C] mt-4">
                  {item.title}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SUBSCRIBE */}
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
