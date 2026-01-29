import offerBanner from "../assets/images/offer-banner.png"

export default function Promo() {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-16 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* LEFT CARD */}
          <div
            className="h-[220px] rounded-3xl overflow-hidden bg-no-repeat"
            style={{
              backgroundImage: `url(${offerBanner})`,
              backgroundSize: "200% auto",
              backgroundPosition: "0% center",
            }}
          />

          {/* RIGHT CARD */}
          <div
            className="h-[220px] rounded-3xl overflow-hidden bg-no-repeat"
            style={{
              backgroundImage: `url(${offerBanner})`,
              backgroundSize: "200% auto",
              backgroundPosition: "100% center",
            }}
          />

        </div>
      </div>
    </section>
  )
}
