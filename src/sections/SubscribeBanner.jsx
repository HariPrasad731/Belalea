import subscribeBg from "../assets/images/subscribe-bg.png"

export default function SubscribeBanner() {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-16 pb-24">

        {/* Card */}
        <div className="relative rounded-3xl overflow-hidden min-h-[190px]">

          {/* Rotated background image (KEY FIX) */}
          <div
            className="absolute inset-[-75%]"
            style={{
              backgroundImage: `url(${subscribeBg})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              transform: "rotate(-15deg)",
            }}
          />

          {/* Content */}
          <div className="relative z-10 h-full px-8 lg:px-14 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 py-10">

            {/* Text */}
            <h3 className="text-white text-2xl lg:text-3xl font-extrabold max-w-md leading-tight">
              Узнайте первыми <br />
              о новых акциях!
            </h3>

            {/* Form */}
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex w-full max-w-xl gap-3"
            >
              <input
                type="email"
                placeholder="Введите ваш e-mail адрес"
                className="flex-1 px-5 py-3 rounded-xl text-sm outline-none"
              />

              <button
                type="submit"
                className="bg-[#79B58A] hover:bg-[#6aa77b] transition text-white px-6 py-3 rounded-xl text-sm font-medium whitespace-nowrap"
              >
                Подписаться
              </button>
            </form>

          </div>
        </div>

      </div>
    </section>
  )
}
