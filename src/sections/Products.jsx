import { Link } from "react-router-dom"

import oilImage from "../assets/images/oil.png"
import flourImage from "../assets/images/flour.png"
import categoriesLabel from "../assets/images/categories-label.png"
import arrow from "../assets/images/arrow.png"

const PRODUCTS = [
  // Oils
  {
    id: 1,
    title: "Масло тыквенное, 250мл",
    category: "Масла",
    image: oilImage,
  },
  {
    id: 2,
    title: "Масло кунжутное, 250мл",
    category: "Масла",
    image: oilImage,
  },
  {
    id: 3,
    title: "Масло грецкого ореха, 250 мл",
    category: "Масла",
    image: oilImage,
  },
  {
    id: 4,
    title: "Масло конопляное, 250мл",
    category: "Масла",
    image: oilImage,
  },

  // Flour
  {
    id: 5,
    title: "Мука рисовая, 250 мл",
    category: "Мука",
    image: flourImage,
  },
  {
    id: 6,
    title: "Мука рисовая, 250 мл",
    category: "Мука",
    image: flourImage,
  },
  {
    id: 7,
    title: "Мука рисовая, 250 мл",
    category: "Мука",
    image: flourImage,
  },
  {
    id: 8,
    title: "Мука рисовая, 250 мл",
    category: "Мука",
    image: flourImage,
  },
]

export default function Products() {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-16 py-24">

        {/* Section header */}
        <div className="text-center mb-14 flex flex-col items-center">
          <img
            src={categoriesLabel}
            alt="Категории"
            className="h-10 mb-3"
            draggable="false"
          />

          <h2 className="text-2xl lg:text-3xl font-extrabold text-[#243C3C]">
            Наши продукты
          </h2>
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRODUCTS.map((product) => (
            <Link
              key={product.id}
              to={`/product/${product.id}`}
              className="relative bg-[#EEF3EF] rounded-3xl p-4 block hover:shadow-md transition"
            >
              {/* Category badge */}
              <span className="absolute top-4 left-4 bg-[#243C3C] text-white text-xs px-3 py-1 rounded-full z-10">
                {product.category}
              </span>

              {/* Inner white card */}
              <div className="bg-white rounded-2xl p-4 mb-4">
                <div className="h-[220px] flex items-center justify-center">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="h-full object-contain"
                    draggable="false"
                  />
                </div>
              </div>

              {/* Title */}
              <p className="text-center text-sm font-medium text-[#243C3C]">
                {product.title}
              </p>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="flex justify-center mt-12">
          <Link
            to="/catalog"
            className="inline-flex items-center gap-2 bg-[#243C3C] hover:bg-[#1d3232] transition text-white px-8 py-3 rounded-lg text-sm font-medium"
          >
            Смотреть всё
            <img
              src={arrow}
              alt=""
              className="w-4 h-4"
              draggable="false"
            />
          </Link>
        </div>

      </div>
    </section>
  )
}
