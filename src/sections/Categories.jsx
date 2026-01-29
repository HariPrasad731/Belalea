import oilImg from "../assets/images/category-oil.png"
import newImg from "../assets/images/category-new.jpg"
import flourImg from "../assets/images/category-flour.jpg"

const CATEGORIES = [
  {
    id: 1,
    label: "Натуральные масла",
    image: oilImg,
  },
  {
    id: 2,
    label: "Новинки",
    image: newImg,
  },
  {
    id: 3,
    label: "Полезная мука",
    image: flourImg,
  },
]

export default function Categories() {
  return (
    <section className="bg-[#EEF6F0]">
      <div className="max-w-7xl mx-auto px-6 lg:px-16 py-20">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CATEGORIES.map((item) => (
            <div
              key={item.id}
              className="
                relative
                h-[220px]
                rounded-2xl
                overflow-hidden
                bg-cover
                bg-center
              "
              style={{ backgroundImage: `url(${item.image})` }}
            >
              {/* Center button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span
                  className="
                    bg-white
                    text-[#243C3C]
                    text-sm
                    font-medium
                    px-6
                    py-2
                    rounded-full
                    shadow
                  "
                >
                  {item.label}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
