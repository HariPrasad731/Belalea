import Hero from "../sections/Hero"
import Promo from "../sections/Promo"
import About from "../sections/About"
import Products from "../sections/Products"
import Testimonials from "../sections/Testimonials"
import MonthlyOffers from "../sections/MonthlyOffers"
import WhoWeAre from "../sections/WhoWeAre"
import Categories from "../sections/Categories"
import News from "../sections/News"
import SubscribeBanner from "../sections/SubscribeBanner"

export default function Home() {
  return (
    <>
      <Hero />
      <Promo />
      <About/>
      <Products />
      <Testimonials/>
      <MonthlyOffers/>
      <WhoWeAre/>
      <Categories/>
      <News/>
      <SubscribeBanner/>
    </>
  )
}
