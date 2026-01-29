import oilImage from "../assets/images/oil.png"
import arrow from "../assets/images/arrow.png"

const OFFERS = [
  { id: 1, title: "Масло тыквенное, 250мл" },
  { id: 2, title: "Масло тыквенное, 250мл" },
  { id: 3, title: "Масло тыквенное, 250мл" },
  { id: 4, title: "Масло тыквенное, 250мл" },
]

export default function MonthlyOffers() {
  return (
    <section className="bg-[#8DBA8F]">
      <div className="max-w-7xl mx-auto px-6 lg:px-16 py-20">

        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-white text-xl lg:text-2xl font-bold">
            Лучшие предложения месяца
          </h2>

          <button className="inline-flex items-center gap-2 bg-[#F2CF63] text-[#243C3C] text-sm font-medium px-5 py-2.5 rounded-lg hover:opacity-90 transition">
            Смотреть все
            <img
              src={arrow}
              alt=""
              className="w-4 h-4"
              draggable="false"
            />
          </button>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {OFFERS.map((item) => (
            <div
              key={item.id}
              className="relative bg-[#EEF3EF] rounded-3xl p-4"
            >
              {/* Category badge */}
              <span className="absolute top-4 left-4 bg-[#243C3C] text-white text-xs px-3 py-1 rounded-full z-10">
                Масла
              </span>

              {/* Inner white card */}
              <div className="bg-white rounded-2xl p-4 mb-4">
                <div className="h-[220px] flex items-center justify-center">
                  <img
                    src={oilImage}
                    alt={item.title}
                    className="h-full object-contain"
                    draggable="false"
                  />
                </div>
              </div>

              {/* Title */}
              <p className="text-center text-sm font-medium text-[#243C3C]">
                {item.title}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
