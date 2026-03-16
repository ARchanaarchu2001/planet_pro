import React, { useState, useEffect, useRef } from "react";

const Navbar = () => {
  const [activeItem, setActiveItem] = useState("home");
  const [isOpen, setIsOpen] = useState(false);
  const clickSoundRef = useRef(null);

  const navItems = ["home", "about", "services", "contact"];
  const navLabels = {
    home: "Home",
    about: "About",
    services: "Services",
    contact: "Contact",
  };

  const itemPadX = "px-5"; // fixed padding

  useEffect(() => {
    const sections = document.querySelectorAll("section[id], main section[id]");
    let currentActive = "";

    const observer = new IntersectionObserver(
      (entries) => {
        let maxRatio = 0;
        let mostVisibleSection = "";
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > maxRatio) {
            maxRatio = entry.intersectionRatio;
            mostVisibleSection = entry.target.id.toLowerCase();
          }
        });
        if (mostVisibleSection && mostVisibleSection !== currentActive) {
          currentActive = mostVisibleSection;
          setActiveItem(mostVisibleSection);
        }
      },
      { threshold: 0.3 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => sections.forEach((section) => observer.unobserve(section));
  }, []);

  const playClickSound = () => {
    if (clickSoundRef.current) {
      clickSoundRef.current.currentTime = 0;
      clickSoundRef.current.play();
    }
  };

  const handleScrollTo = (item) => {
    playClickSound();
    setActiveItem(item);
    document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-4 z-50 w-full px-4" dir="ltr">
      <audio ref={clickSoundRef} src="/sounds/1.mp3" preload="auto" />

      {/* Desktop */}
      <div
        className="
          hidden md:flex items-center gap-2 flex-nowrap overflow-x-auto no-scrollbar
          px-10 py-2 rounded-full backdrop-blur-xl bg-white/10
          border border-[#126736]/30 shadow-lg
          md:left-1/2 md:absolute md:-translate-x-1/2
          max-w-[95vw]
        "
      >
        {/* Logo */}
        <div className="flex items-center shrink-0">
          <img src="/logo.png" alt="Logo" className="h-20 w-auto object-contain mx-6 rounded-md" />
        </div>

        {/* Nav items */}
        <div className="flex gap-2 flex-nowrap">
          {navItems.map((item) => {
            const isActive = activeItem === item;
            return (
              <button
                key={item}
                onClick={() => handleScrollTo(item)}
                aria-current={isActive ? "page" : undefined}
                className={`relative font-semibold ${itemPadX} py-2.5 rounded-full transition-all duration-300
                            group overflow-hidden whitespace-nowrap shrink-0 leading-none cursor-pointer
                  ${
                    isActive
                      ? "bg-[#126736] text-white shadow-lg scale-105"
                      : "bg-white text-[#126736] hover:bg-white/90 hover:shadow-md hover:scale-105"
                  }`}
              >
                <span className="absolute left-[-100%] top-0 h-full w-full bg-gradient-to-r from-transparent via-white to-transparent opacity-30 group-hover:animate-shine" />
                <span className="relative z-10 text-sm">{navLabels[item]}</span>
                {isActive && (
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile top bar */}
      <div className="md:hidden flex items-center justify-between">
        <img src="/logo.png" alt="Logo" className="h-12 w-auto object-contain rounded-md" />
        <button
          onClick={() => {
            playClickSound();
            setIsOpen((p) => !p);
          }}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          className="bg-white/90 p-2 rounded-full shadow-md border border-[#126736]/30"
        >
          <svg className="w-6 h-6 text-[#126736]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile dropdown */}
      {isOpen && (
        <div
          id="mobile-menu"
          className="md:hidden absolute left-4 right-4 top-[4.25rem] bg-white rounded-xl shadow-lg py-2 px-4 border border-[#126736]/10"
        >
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => handleScrollTo(item)}
              className={`block w-full text-left py-3 text-sm font-semibold rounded-lg 
                ${activeItem === item ? "text-[#126736]" : "text-[#126736]"} hover:bg-[#126736]/10`}
            >
              {navLabels[item]}
            </button>
          ))}
        </div>
      )}

      <style>{`
        @keyframes shine { 0% { left: -100%; } 100% { left: 100%; } }
        .animate-shine { animation: shine 1.2s ease-in-out infinite; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
      `}</style>
    </nav>
  );
};

export default Navbar;
