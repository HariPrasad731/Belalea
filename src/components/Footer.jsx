import logo from "../assets/images/logo.png"
import {
  FaInstagram,
  FaFacebookF,
  FaTwitter,
  FaPinterestP,
} from "react-icons/fa"

export default function Footer() {
  return (
    <footer className="bg-white border-t">
      <div className="max-w-7xl mx-auto px-6 lg:px-16 py-20">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">

          {/* Divider lines (desktop only) */}
          <div className="hidden md:block absolute left-1/3 top-0 h-full w-px bg-gray-200" />
          <div className="hidden md:block absolute right-1/3 top-0 h-full w-px bg-gray-200" />

          {/* LEFT — Contact */}
          <div className="text-center md:text-left">
            <h3 className="text-lg font-semibold text-[#243C3C] mb-6">
              Contact Us
            </h3>

            <div className="space-y-4 text-sm text-gray-600">
              <p>
                <span className="block font-medium text-[#243C3C]">Email</span>
                needhelp@Organia.com
              </p>
              <p>
                <span className="block font-medium text-[#243C3C]">Phone</span>
                666 888 888
              </p>
              <p>
                <span className="block font-medium text-[#243C3C]">Address</span>
                88 road, borklyn street, USA
              </p>
            </div>
          </div>

          {/* CENTER — Logo & Social */}
          <div className="flex flex-col items-center text-center">
            <img
              src={logo}
              alt="Belaléa"
              className="h-10 mb-6"
              draggable="false"
            />

            <p className="text-sm text-gray-600 max-w-xs mb-6">
              Следите за новостями и акциями
              <br />
              в наших социальных сетях, подпишитесь!
            </p>

            <div className="flex items-center gap-4">
              {[
                FaInstagram,
                FaFacebookF,
                FaTwitter,
                FaPinterestP,
              ].map((Icon, i) => (
                <button
                  key={i}
                  className="w-10 h-10 rounded-full bg-[#F1F8F4] flex items-center justify-center text-[#243C3C] hover:bg-[#8DBA8F] hover:text-white transition"
                >
                  <Icon size={16} />
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT — Utility Pages */}
          <div className="text-center md:text-right">
            <h3 className="text-lg font-semibold text-[#243C3C] mb-6">
              Utility Pages
            </h3>

            <ul className="space-y-3 text-sm text-gray-600">
              <li>Style Guide</li>
              <li>404 Not Found</li>
              <li>Password Protected</li>
              <li>Licences</li>
              <li>Changelog</li>
            </ul>
          </div>

        </div>
      </div>
    </footer>
  )
}
