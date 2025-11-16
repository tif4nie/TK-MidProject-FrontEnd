const Navigation = ({ currentPage, onNavigate }) => {
  const navItems = ["Home", "About", "Skills", "Contact"];

  return (
    <nav
      className="
        fixed top-0 left-0 w-full z-50
        bg-white/70 backdrop-blur-xl
        rounded-b-[50px]
        shadow-[0_10px_35px_rgba(255,90,180,0.25)]
        border-b-2 border-pink-400
        animate-[pinkGlow_3s_ease-in-out_infinite]
      "
    >
      <div className="mx-auto px-10 py-6 flex justify-center">
        <ul className="flex items-center gap-16">
          {navItems.map((item, index) => {
            const isActive = currentPage === index;

            return (
              <li key={item}>
                <button
                  onClick={() => onNavigate(index)}
                  className={`
                    relative text-2xl font-bold transition-all duration-300
                    ${
                      isActive
                        ? "text-pink-600 drop-shadow-[0_0_8px_rgba(255,90,180,0.6)]"
                        : "text-gray-700 hover:text-pink-500"
                    }
                  `}
                >
                  {item}

                  {/* ACTIVE INDICATOR */}
                  {isActive && (
                    <span
                      className="
                        absolute -bottom-1 left-1/2 -translate-x-1/2
                        w-12 h-[4px]
                        bg-pink-500 rounded-full
                        shadow-[0_0_10px_rgba(255,90,180,0.8)]
                      "
                    ></span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* KEYFRAME ANIMATION */}
      <style>{`
        @keyframes pinkGlow {
          0%   { box-shadow: 0 10px 30px rgba(255, 90, 180, 0.18); }
          50%  { box-shadow: 0 10px 45px rgba(255, 90, 180, 0.35); }
          100% { box-shadow: 0 10px 30px rgba(255, 90, 180, 0.18); }
        }
      `}</style>
    </nav>
  );
};

export default Navigation;
