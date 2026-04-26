import { useState, useEffect, useRef } from "react";
import Api from "./Api";
import Main from "./Main";


const T = {
  KA: {
    home: "მთავარი", products: "პროდუქტები", about: "ჩვენ", trust: "ნდობა",
    gallery: "გალერეა", delivery: "მიწოდება", login: "შესვლა",
    register: " რეგისტრაცია",
    wishlist: "სურვილები", cart: "კალათა",
    peripherals: "პერიფერია", keyboards: "კლავიატურები", mice: "მაუსები",
    mousepads: "მაუსპადები", glasspads: "შუშის მაუსპადები", headsets: "ყურსასმენები",
    pcparts: "კომპიუტერის ნაწილები", motherboards: "დედაპლატები", cpus: "პროცესორები",
    gpus: "ვიდეობარათები", storage: "მეხსიერება", ram: "ოპერატიული მეხსიერება",
    psu: "კვების ბლოკები", cooling: "გაგრილება",
    accessories: "აქსესუარები", keycaps: "ქიქაფები", switches: "სვიჩები",
    cables: "კაბელები", phoneacc: "ტელეფონის აქსესუარები", otheracc: "სხვა აქსესუარები",
    loot: "ესენტ ლუთი", knives: "დანები", gloves: "ხელთათმანები", keychains: "ბრელოკები",
  },
  EN: {
    home: "Home", products: "Products", about: "About", trust: "Trust",
    gallery: "Gallery", delivery: "Delivery", login: "Login",
    register: "Register",
    wishlist: "Wishlist", cart: "Cart",
    peripherals: "Peripherals", keyboards: "Keyboards", mice: "Mice",
    mousepads: "Mousepads", glasspads: "Glass Pads", headsets: "Headsets",
    pcparts: "PC Parts", motherboards: "Motherboards", cpus: "Processors",
    gpus: "GPUs", storage: "Storage", ram: "RAM",
    psu: "Power Supplies", cooling: "Cooling",
    accessories: "Accessories", keycaps: "Keycaps", switches: "Switches",
    cables: "Cables", phoneacc: "Phone Accessories", otheracc: "Other Accessories",
    loot: "Essent Loot", knives: "Knives", gloves: "Gloves", keychains: "Keychains",
  },
};

export default function Nav({ onCartClick }) {
  const [lang, setLang] = useState("KA");
  const [scrolled, setScrolled] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobExp, setMobExp] = useState(null);
  const [activePage, setActivePage] = useState("home");

  const dropRef = useRef(null);
  const mobInputRef = useRef(null);
  const tr = T[lang];

  // Scroll listener for sticky nav effect
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 4);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  // Disable scroll on mobile menu open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [mobileOpen]);

  // Close dropdown when mouse leaves dropdown area
  useEffect(() => {
    const handleMouseLeave = (e) => {
      if (
        dropRef.current &&
        !dropRef.current.contains(e.relatedTarget)
      ) {
        setDropOpen(false);
      }
    };
    if (dropOpen) {
      dropRef.current?.addEventListener("mouseleave", handleMouseLeave);
    }
    return () => {
      dropRef.current?.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [dropOpen]);

  // Search input ref for desktop search
  const searchInputRef = useRef(null);

  // Handle desktop search icon click to open input focus
  const handleSearchClick = () => {
    setSearchOpen(true);
    setTimeout(() => {
      searchInputRef.current?.focus();
    }, 100);
  };

  // Menu items data
  const menuItems = [
    { key: "home", label: tr.home, href: "/" },
    {
      key: "products",
      label: tr.products,
      href: "/products",
      children: [
        { label: tr.peripherals, sub: [tr.keyboards, tr.mice, tr.mousepads, tr.glasspads, tr.headsets] },
        { label: tr.pcparts, sub: [tr.motherboards, tr.cpus, tr.gpus, tr.storage, tr.ram, tr.psu, tr.cooling] },
        { label: tr.accessories, sub: [tr.keycaps, tr.switches, tr.cables, tr.phoneacc, tr.otheracc] },
        { label: tr.loot, sub: [tr.knives, tr.gloves, tr.keychains] },
      ]
    },
    { key: "about", label: tr.about, href: "/" },
    { key: "gallery", label: tr.gallery, href: "/Gallery" },
    { key: "delivery", label: tr.delivery, href: "/Contact" },
  ];


  return (
    <div className="w-full block ">

      {/* TOP BAR */}
      <div className={`bg-[#0d0d2b] border-b border-white/10 overflow-hidden transition-all duration-400 ${scrolled ? "max-h-0 opacity-0" : "max-h-11 opacity-100"}`}>
        <div className="max-w-275 mx-auto px-8 h-10 flex items-center justify-between">
          {/* LANG */}
          <div className="flex items-center gap-1">
            {["EN", "KA"].map((l, i) => (
              <span key={l} className="flex items-center gap-1">
                {i > 0 && <span className="text-white/30 text-[11px]">|</span>}
                <button
                  onClick={() => setLang(l)}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-xs transition ${lang === l ? "text-white font-extrabold" : "text-white/30 font-light"
                    }`}
                >
                  <img src={`./NavImages/${l}.png`} className="w-7 h-6" />
                  {l}
                </button>
              </span>
            ))}
          </div>

          {/* SOCIALS */}
          <div className="max-[980px]:hidden flex items-center gap-1">
            {[["https://facebook.com", "facebook-f-brands-solid.png", "Facebook"], ["https://instagram.com", "instagram-brands-solid.png", "Instagram"], ["https://youtube.com", "youtube-brands-solid.png", "YouTube"]].map(([href, src, label]) => (
              <a key={label} href={href} className="flex items-center justify-center w-8.5 h-8.5 rounded hover:bg-[#9b82ff] transition">
                <img src={`./NavImages/${src}`} className="w-4.5 h-4.5" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* NAV */}
      <nav className={`sticky top-0 z-1000 w-full border-b border-white/10 transition-all duration-300 ${scrolled ? "bg-[rgba(12,12,38,0.96)] backdrop-blur-lg shadow-[0_2px_40px_rgba(0,0,0,0.6)]" : "bg-[#11112f]"
        }`}>

        {/* MOBILE SEARCH */}
        <div className={`min-[981px]:hidden ${searchOpen ? "flex" : "hidden"} items-center gap-2.5 px-5 h-16.5`}>
          <button onClick={() => setSearchOpen(false)} className="flex items-center gap-2 px-4 h-10 rounded-full border border-white/20 text-white text-sm">Back</button>
          <div className="relative flex-1">
            <input
              ref={mobInputRef}
              className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-sm text-white outline-none"
              placeholder={lang === "KA" ? "ძიება..." : "Search..."}
            />
          </div>
          <button onClick={() => setSearchOpen(false)} className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center"><img src="./NavImages/xmark-solid.png" alt="X" className="w-4 h-4" /></button>
        </div>

        {/* NORMAL NAV */}
        <div className={`${searchOpen ? "hidden min-[981px]:grid" : "grid"} max-w-275 mx-auto w-full`}>

          {/* DESKTOP */}
          <div className="max-[980px]:hidden grid grid-cols-[auto_1fr_auto] items-center gap-6 px-8 min-h-18">

            {/* LOGO */}
            <a href="#" className="flex items-center mr-6">
              <img src="./NavImages/Logo.png" className="h-20 object-contain" />
            </a>

            {/* MENU */}
            <ul className="flex justify-center items-center w-full">
              {menuItems.map((item) =>
                item.children ? (
                  <li key={item.key} className="relative"
                    onMouseEnter={() => setDropOpen(true)}
                    onMouseLeave={() => setDropOpen(false)}
                  >
                    <button
                      onClick={() => setDropOpen(v => !v)}
                      className="flex items-center gap-2 px-3 py-2 text-sm text-white/85 hover:text-[#9b82ff]"
                    >
                      {item.label}
                    </button>

                    {/* DROPDOWN */}
                    <div
                      ref={dropRef}
                      className={`absolute left-1/2 top-full -translate-x-1/2 transition-opacity duration-300 ease-in-out
                      ${dropOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-1 pointer-events-none"}
                      bg-[#16163a] shadow-[0_20px_60px_rgba(0,0,0,0.65)] min-w-170 max-w-215`}
                    >
                      <div className="flex gap-10 px-10 py-8">
                        {item.children.map(col => (
                          <div key={col.label} className="flex-1 min-w-35">
                            <span className="block mb-2 pb-2 border-b border-white/10 text-white text-[11px] uppercase">{col.label}</span>
                            {col.sub.map(s => (
                              <a key={s} href={item.href} className="block py-2 text-white/50 text-sm hover:text-[#8b7fff]">{s}</a>
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>
                  </li>
                ) : (
                  <li key={item.key}>
                    <a href={item.href} onClick={() => setActivePage(item.key)} className={`px-3 py-2 text-sm ${activePage === item.key ? "text-[#7c6dfa]" : "text-white/85"} hover:text-[#9b82ff]`}>{item.label}</a>
                  </li>
                )
              )}
            </ul>

            {/* RIGHT SIDE */}
            <div className="flex items-center gap-1">

              {/* SEARCH BTN */}
              <div className="relative">
                {!searchOpen ? (
                  <button
                    onClick={handleSearchClick}
                    className="w-6.5 h-6.5 flex items-center justify-center rounded hover:bg-[#9b82ff]"
                  >
                    <img src="./NavImages/magnifying-glass-solid.png" alt="" />
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <input
                      ref={searchInputRef}
                      className="w-48 bg-white/10 border border-white/20 rounded-lg px-3 py-1.5 text-sm text-white outline-none"
                      placeholder={lang === "KA" ? "ძიება..." : "Search..."}
                    />
                    <button
                      onClick={() => setSearchOpen(false)}
                      className="w-7 h-7 flex items-center justify-center rounded hover:bg-[#9b82ff]"
                    >
                      <img src="./NavImages/xmark-solid.png" className="w-3 h-3" />
                    </button>
                  </div>
                )}
              </div>
              {/* register ------------------------- */}
              <a href="Login" className="text-white/60 text-sm px-1 hover:text-[#9b82ff]">{tr.login}</a>  <span className="text-gray-500">|</span>
              <a href="Register" className="text-white/60 text-sm px-1 hover:text-[#9b82ff]">{tr.register}</a>

              <div className="w-px h-5 bg-white/20 mx-2"></div>

              <button className="w-9.5 h-9.5 flex items-center justify-center rounded hover:bg-[#9b82ff]"><img src="./NavImages/heart-regular.png" alt="💓" className="w-5.6 h-5.5" /></button>

              <button
                onClick={onCartClick}
                className="relative w-9.5 h-9.5 flex items-center justify-center rounded hover:bg-[#9b82ff]"
              >
                <img src="./NavImages/cart-shopping-solid.png" alt="Cart" className="w-4.6 h-4.5" />
                <span className="absolute top-0 right-0 bg-[#6c5ce7] text-white text-[10px] px-1 rounded-full">0</span>
              </button>

            </div>
          </div>

          {/* MOBILE */}
          <div className={` min-[981px]:hidden grid grid-cols-[1fr_auto_1fr] items-center gap-3 px-5 h-16.5 ${mobileOpen ? "hidden" : "grid"
            }`}>
            <button onClick={() => setMobileOpen(true)} className="justify-self-start flex items-center gap-2 px-4 h-10 border border-white/20 rounded-full text-white">
              <img src="./NavImages/bars-solid.png" alt="" className="w-4.5 h-4.5" />
            </button>

            <a href="#" className="flex justify-center">
              <img src="./NavImages/Logo.png" className="h-14.5" />
            </a>

            <button onClick={() => setSearchOpen(true)} className="justify-self-end flex items-center gap-2 px-4 h-10 border border-white/20 rounded-full text-white">
              <img src="./NavImages/magnifying-glass-solid.png" alt="" className="w-4 h-4" />
            </button>
          </div>
        </div>
      </nav>

      {/* BACKDROP */}
      <div
        onClick={() => setMobileOpen(false)}
        className={`fixed inset-0 bg-black/60 z-985 transition-opacity duration-300 ${mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
      />

      {/* DRAWER */}
      <div className={`fixed top-0 left-0 bottom-0 z-990 w-[65vw] max-w-90 bg-[#0d0d2b] flex flex-col transition-transform duration-300 ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}>
        {/* HEADER */}
        <div className="flex justify-between items-center px-5 h-17 border-b border-white/10">
          <img src="./NavImages/Logo.png" className="h-12.5" />
          <button onClick={() => setMobileOpen(false)} className="w-7 h-7 border border-white/20 rounded">
            <img src="./NavImages/xmark-solid.png" alt="" />
          </button>
        </div>

        {/* BODY */}
        <div className="flex-1 p-5 overflow-y-auto">
          {menuItems.map(item => (
            <div key={item.key} className="border-b border-white/10">
              {item.children ? (
                <>
                  <button
                    onClick={() => setMobExp(v => v === item.key ? null : item.key)}
                    className="w-full flex justify-between py-4 text-white"
                  >
                    {item.label}
                  </button>

                  {mobExp === item.key && (
                    <div className="pl-3 pb-5">
                      {item.children.map(col => (
                        <div key={col.label} className="mb-4">
                          <span className="text-xs text-white/70 uppercase">{col.label}</span>
                          {col.sub.map(s => (
                            <a key={s} href="#" className="block py-1 text-white/50">{s}</a>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <a href="#" className="block py-4 text-white">{item.label}</a>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}