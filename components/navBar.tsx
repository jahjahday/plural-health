import { useState, useRef, useEffect } from "react";
import HeaderDateTime from "@/utils/headerDateTime";
import Image from "next/image";
import Icon from "@/components/icons/icons";

export default function NavBar() {
  const [showDropdown, setShowDropdown] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
        setShowMobileMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="flex justify-between items-center mb-2 px-4 lg:px-6 relative">
      {/* Logo */}
      <Image
        src="/logo/plural-logo.png"
        alt="Logo"
        width={100}
        height={40}
        className="h-10 w-auto"
      />

      <div className="hidden md:block">
        <HeaderDateTime />
      </div>

      <div className="hidden md:flex relative items-center gap-4">
        <span className="text-darkPrimary font-bold text-[1.125rem]">Hi Mr Daniel</span>
        <Icon name="bell" className="cursor-pointer" />

        <div
          className="cursor-pointer"
          onClick={() => setShowDropdown(!showDropdown)}
          ref={dropdownRef}
        >
          <Icon name="profile2" />
        </div>

        {showDropdown && (
          <div className="absolute right-0 top-12 w-80 bg-[#F7F8FA] shadow-lg rounded-lg border border-gray-200 z-50">
            <UserDropdown />
          </div>
        )}
      </div>

      <div className="flex md:hidden items-center gap-3">
        <Icon name="bell" className="cursor-pointer" />

        <div
          className="cursor-pointer"
          onClick={() => setShowDropdown(!showDropdown)}
          ref={dropdownRef}
        >
          <Icon name="profile2" />
        </div>

        <button onClick={() => setShowMobileMenu(!showMobileMenu)}>
          <Icon name="menu" />
        </button>

        {showDropdown && (
          <div className="absolute right-2 top-[55px] w-72 bg-white border shadow-lg rounded-lg z-50">
            <UserDropdown />
          </div>
        )}
      </div>

      {showMobileMenu && (
        <div className="absolute top-[60px] right-0 w-full bg-white shadow-lg border-t border-gray-200 p-4 z-50 md:hidden">
          <MobileMenu />
        </div>
      )}
    </nav>
  );
}

const UserDropdown = () => (
  <div>
    <section className="p-4 border-b border-[#DFE2E9] flex justify-between items-center">
      <div className="flex items-center gap-1.5">
        <Icon name="profile2" />
        <div>
          <p className="text-darkPrimary font-semibold leading-4">Gbenga Arakanmi</p>
          <p className="text-[#677597] text-sm">Front Desk Analyst</p>
        </div>
      </div>
      <p className="text-[#677597] font-semibold text-sm bg-[#EFF1F4] rounded-md px-3 py-2">
        Primary
      </p>
    </section>

    <section className="flex flex-col py-4">
      {[
        ["profile", "Profile"],
        ["switch", "Switch role"],
        ["messages", "Messages"],
        ["upload", "Upload paper records"],
        ["review", "Review paper records"],
        ["view", "View rejected paper records"],
        ["calendar", "Calendar"],
        ["feedback", "Give feedback"],
        ["signout", "Sign out"],
      ].map(([icon, label]) => (
        <div key={label} className="flex items-center px-4 hover:bg-[#E7E7FC]">
          <Icon name={icon} />
          <button
            className={`px-4 py-3 text-left font-medium w-full ${label === "Sign out" ? "text-[#FF4D4D]" : "text-darkPrimary"
              }`}
          >
            {label}
          </button>
        </div>
      ))}
    </section>
  </div>
);

const MobileMenu = () => (
  <div className="flex flex-col gap-3">
    {[
      "Profile",
      "Switch role",
      "Messages",
      "Calendar",
      "Upload paper records",
      "Give feedback",
      "Sign out",
    ].map((label) => (
      <button
        key={label}
        className={`text-left py-2 border-b ${label === "Sign out" ? "text-[#FF4D4D] font-medium" : "text-darkPrimary"
          }`}
      >
        {label}
      </button>
    ))}
  </div>
);
