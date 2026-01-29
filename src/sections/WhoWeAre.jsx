import ecoSectionImage from "../assets/images/who-we-are.png"

export default function EcoSection() {
  return (
    <section className="w-full bg-white">
      <div className="max-w-[1600px]">
        <img
          src={ecoSectionImage}
          alt="Eco Friendly"
          className="
            w-[75%]
            max-w-none
            h-auto
            object-contain
            block
          "
          draggable="false"
        />
      </div>
    </section>
  )
}
