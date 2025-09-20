import React, { useState, useEffect, useRef } from "react";

const NavLink: React.FC<React.PropsWithChildren<{ href?: string }>> = ({ href = "#", children }) => (
  <a
    href={href}
    className="px-3 py-2 text-sm text-gray-700 hover:text-blue-600 transition"
  >
    {children}
  </a>
);

const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement | null>(null);

  // ปิดเมนูเมื่อคลิกนอกกรอบ
  useEffect(() => {
    function handle(e: MouseEvent) {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    if (open) document.addEventListener("mousedown", handle);
    return () => document.removeEventListener("mousedown", handle);
  }, [open]);

  return (
    <nav className="bg-white/95 backdrop-blur shadow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* layout 3 ส่วน: ซ้าย โลโก้ / กลาง ลิงก์ (desktop) / ขวา hamburger (mobile) */}
        <div className="grid grid-cols-3 items-center h-16">
          {/* โลโก้ */}
          <div className="flex items-center">
            <a href="#" className="text-xl font-extrabold text-blue-600">
              MySite
            </a>
          </div>

          {/* ลิงก์ (แสดงเฉพาะ md ขึ้นไป) */}
          <div className="hidden md:flex justify-center">
            <div className="flex items-center space-x-3">
              <NavLink>Home</NavLink>
              <NavLink>About</NavLink>
              <NavLink>Services</NavLink>
              <NavLink>Contact</NavLink>
            </div>
          </div>

          {/* ปุ่ม Hamburger (แสดงเฉพาะ < md) */}
          <div className="flex justify-end md:hidden">
            <button
              aria-label="Open menu"
              onClick={() => setOpen((v) => !v)}
              className="p-2 rounded-md text-gray-600 hover:text-blue-600 hover:bg-gray-100 transition"
            >
              {/* icon burger / close */}
              {!open ? (
                <svg className="w-6 h-6" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2">
                  <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              ) : (
                <svg className="w-6 h-6" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2">
                  <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* เมนูมือถือ: การ์ดขาวมีเงา + ปุ่มปิดมุมขวา */}
      {open && (
        <div className="relative md:hidden">
          <div
            ref={panelRef}
            className="absolute right-4 top-2 w-56 bg-white border border-gray-200 shadow-xl rounded-xl p-3 origin-top-right animate-in fade-in zoom-in duration-150"
          >
            <div className="flex items-center justify-between px-2 pb-2">
              <span className="text-blue-600 font-bold">MySite</span>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-100"
              >
                {/* X */}
                <svg className="w-4 h-4" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2">
                  <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="flex flex-col">
              <a className="px-3 py-2 rounded-md text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-600" href="#">Home</a>
              <a className="px-3 py-2 rounded-md text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-600" href="#">About</a>
              <a className="px-3 py-2 rounded-md text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-600" href="#">Services</a>
              <a className="px-3 py-2 rounded-md text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-600" href="#">Contact</a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
