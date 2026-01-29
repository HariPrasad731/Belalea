import counterImage from "../assets/images/counter.png"

export default function Testimonials() {
  return (
    <section className="bg-white py-24">
      
      {/* Full-width image */}
      <div className="w-full">
        <img
          src={counterImage}
          alt="Отзывы и достижения"
          className="
            w-full
            h-auto
            object-cover
          "
          draggable="false"
        />
      </div>

    </section>
  )
}
