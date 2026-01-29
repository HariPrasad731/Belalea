import heroBg from "../assets/images/hero-bg.png"
import label100 from "../assets/images/label-100.png"

export default function Hero() {
  return (
    <section
      className="relative w-full min-h-[600px] bg-no-repeat bg-cover bg-[position:75%_60%]"
      style={{
        backgroundImage: `url(${heroBg})`,
      }}
    >
      {/* Content wrapper */}
      <div className="max-w-7xl mx-auto px-6 lg:px-16 h-full flex">
        {/* Text block */}
        <div className="mt-28 max-w-xl">
          
          {/* 100% натуральное (IMAGE, exact) */}
          <img
            src={label100}
            alt="100% натуральное"
            className="w-[180px] h-auto mb-6"
            draggable="false"
          />

          {/* Heading */}
          <h1 className="text-4xl lg:text-5xl font-extrabold leading-tight mb-8 text-[#243C3C]">
            Масла и мука <br />
            из фермерского <br />
            сырья
          </h1>

          {/* CTA */}
          <button className="inline-flex items-center gap-2 bg-secondary hover:bg-secondary/90 transition text-black font-medium px-6 py-3 rounded-lg">
            В каталог
            <span className="h-2 w-2 rounded-full bg-[#243C3C]" />
          </button>
        </div>
      </div>
    </section>
  )
}
