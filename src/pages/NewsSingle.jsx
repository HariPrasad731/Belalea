import { useParams } from "react-router-dom"

import subscribeBg from "../assets/images/subscribe-bg.png"

import lettuceImg from "../assets/images/news-lettuce.png"
import tomatoImg from "../assets/images/news-tomato.png"
import vitaminCImg from "../assets/images/news-vitamin-c.png"
import farmerImg from "../assets/images/news-farmer.png"
import fruitsImg from "../assets/images/news-fruits.png"
import plasticImg from "../assets/images/news-plastic.png"

/* ================= NEWS DATA ================= */
const NEWS = [
  {
    id: 1,
    title: "The Benefits of Vitamin D & How to Get It",
    image: lettuceImg,
    content: [
      { type: "text", value: "Established fact that a reader will be distracted by the readable content of a page when looking at its layout." },
      { type: "heading", value: "Preferred Form of Vitamin D?" },
      {
        type: "list",
        value: [
          "Publishing packages and web page Lorem Ipsum as their default",
          "Content here, content here, making it look readable",
          "Packages and web page Lorem Ipsum as their default",
        ],
      },
      {
        type: "quote",
        value:
          "The first rule of any organic business is that nature applied to an efficient operation will magnify the efficiency.",
      },
      { type: "heading", value: "Make perfect organic product with us" },
      {
        type: "list",
        value: [
          "Publishing packages and web page",
          "Readable English content",
          "Packages and web page Lorem Ipsum",
          "More-or-less normal distribution of letters",
        ],
      },
    ],
  },

  {
    id: 2,
    title: "The Benefits of Vitamin D & How to Get It",
    image: tomatoImg,
    content: [
      { type: "text", value: "Tomatoes are packed with antioxidants that support heart health and boost immunity." },
      { type: "heading", value: "Why Tomatoes Are Essential?" },
      {
        type: "list",
        value: [
          "Rich in vitamin C and potassium",
          "Improve skin and eye health",
          "Support cardiovascular function",
        ],
      },
      {
        type: "quote",
        value:
          "Healthy eating is not about strict dietary limitations but about feeling great and having more energy.",
      },
      { type: "heading", value: "Daily Tomato Consumption Tips" },
      {
        type: "list",
        value: [
          "Use fresh tomatoes in salads",
          "Cook gently to preserve nutrients",
          "Combine with healthy fats for absorption",
        ],
      },
    ],
  },

  {
    id: 3,
    title: "Benefits of Vitamin C & How to Get It",
    image: vitaminCImg,
    content: [
      { type: "text", value: "Vitamin C plays a vital role in immune defense and collagen production." },
      { type: "heading", value: "Top Benefits of Vitamin C" },
      {
        type: "list",
        value: [
          "Boosts immune system",
          "Improves skin health",
          "Supports wound healing",
        ],
      },
      {
        type: "quote",
        value:
          "A balanced intake of vitamin C helps maintain overall wellness and vitality.",
      },
      { type: "heading", value: "Natural Sources" },
      {
        type: "list",
        value: [
          "Citrus fruits",
          "Berries",
          "Leafy green vegetables",
        ],
      },
    ],
  },

  {
    id: 4,
    title: "Research More Organic Foods",
    image: farmerImg,
    content: [
      { type: "text", value: "Organic foods are produced using methods that respect nature and biodiversity." },
      { type: "heading", value: "Why Choose Organic?" },
      {
        type: "list",
        value: [
          "No harmful chemicals",
          "Better soil quality",
          "Supports local farmers",
        ],
      },
      {
        type: "quote",
        value:
          "Organic farming ensures sustainability and long-term environmental balance.",
      },
      { type: "heading", value: "Our Commitment" },
      {
        type: "list",
        value: [
          "Ethical sourcing",
          "Eco-friendly farming",
          "High-quality standards",
        ],
      },
    ],
  },

  {
    id: 5,
    title: "Everyday Fresh Fruits",
    image: fruitsImg,
    content: [
      { type: "text", value: "Fresh fruits are essential for maintaining daily energy and nutrition." },
      { type: "heading", value: "Health Benefits of Fruits" },
      {
        type: "list",
        value: [
          "Rich in vitamins and minerals",
          "Improve digestion",
          "Support heart health",
        ],
      },
      {
        type: "quote",
        value:
          "Eating fresh fruits daily is one of the simplest ways to improve health.",
      },
      { type: "heading", value: "Recommended Intake" },
      {
        type: "list",
        value: [
          "At least 2 servings per day",
          "Prefer seasonal fruits",
          "Avoid added sugars",
        ],
      },
    ],
  },

  {
    id: 6,
    title: "Don’t Use Plastic Product! It’s Kill Nature",
    image: plasticImg,
    content: [
      { type: "text", value: "Plastic pollution is one of the biggest threats to our planet today." },
      { type: "heading", value: "Environmental Impact" },
      {
        type: "list",
        value: [
          "Harms wildlife",
          "Pollutes oceans",
          "Takes hundreds of years to decompose",
        ],
      },
      {
        type: "quote",
        value:
          "Nature provides enough for human needs, but not for human greed.",
      },
      { type: "heading", value: "What You Can Do" },
      {
        type: "list",
        value: [
          "Reduce plastic usage",
          "Reuse and recycle",
          "Choose sustainable alternatives",
        ],
      },
    ],
  },
]

export default function NewsSingle() {
  const { slug } = useParams()
  const article = NEWS.find(n => n.id === Number(slug))

  if (!article) {
    return (
      <div className="py-40 text-center text-gray-500">
        News not found
      </div>
    )
  }

  return (
    <main className="bg-white">

      {/* HERO */}
      <section className="relative h-[420px]">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover"
        />

        <div className="absolute bottom-[-60px] left-1/2 -translate-x-1/2 bg-white rounded-3xl shadow-lg p-10 max-w-4xl w-[90%]">
          <p className="text-sm text-gray-500 mb-2">
            Дата публикации: Январь 6, 2024
          </p>
          <h1 className="text-3xl font-extrabold text-[#243C3C]">
            {article.title}
          </h1>
        </div>
      </section>

      {/* CONTENT */}
      <section className="pt-32 pb-24">
        <div className="max-w-4xl mx-auto px-6 space-y-8 text-gray-700">
          {article.content.map((block, i) => {
            if (block.type === "text") return <p key={i}>{block.value}</p>
            if (block.type === "heading")
              return <h3 key={i} className="text-xl font-bold text-[#243C3C]">{block.value}</h3>
            if (block.type === "list")
              return (
                <ul key={i} className="list-disc pl-6 space-y-2">
                  {block.value.map((v, idx) => <li key={idx}>{v}</li>)}
                </ul>
              )
            if (block.type === "quote")
              return (
                <blockquote key={i} className="bg-[#F6F1EA] p-8 rounded-2xl text-center font-medium text-[#243C3C]">
                  “{block.value}”
                </blockquote>
              )
            return null
          })}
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
                <input className="flex-1 px-5 py-4 outline-none text-sm" placeholder="Введите ваш e-mail адрес" />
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
