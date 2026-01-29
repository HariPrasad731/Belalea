import { Routes, Route, Navigate } from "react-router-dom"

import Header from "./components/Header"
import Footer from "./components/Footer"
import ScrollToTop from "./components/ScrollToTop"

import Home from "./pages/Home"
import About from "./pages/About"
import Catalog from "./pages/Catalog"
import Product from "./pages/Product"
import News from "./pages/News"
import NewsSingle from "./pages/NewsSingle"
import Contacts from "./pages/Contacts"
import NotFound from "./pages/NotFound"

export default function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      {/* ✅ GLOBAL SCROLL HANDLER */}
      <ScrollToTop />

      <main className="flex-1">
        <Routes>
          {/* Home */}
          <Route path="/" element={<Home />} />

          {/* About */}
          <Route path="/about" element={<About />} />

          {/* Catalog */}
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/catalog/:category" element={<Catalog />} />

          {/* Product */}
          <Route path="/product/:slug" element={<Product />} />

          {/* News */}
          <Route path="/news" element={<News />} />
          <Route path="/news/:slug" element={<NewsSingle />} />

          {/* Contacts */}
          <Route path="/contacts" element={<Contacts />} />

          {/* 404 PAGE */}
          <Route path="/404" element={<NotFound />} />

          {/* FALLBACK → 404 */}
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Routes>
      </main>

      <Footer />
    </div>
  )
}
