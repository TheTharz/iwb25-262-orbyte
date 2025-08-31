import { useState, useEffect } from "react";
import { MdElectricBike } from "react-icons/md";
import { HiMenu, HiX } from "react-icons/hi";
import { FaShieldAlt } from "react-icons/fa";
import { useAuthPopup } from "../utils/AuthPopupContext";
import Notification from "../components/Notification";
import { storageManagement } from "../utils/storageManagement";
import { useAuth } from "../utils/AuthContext";
import { LogOut } from "lucide-react";

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const { openSignIn, openSignUp } = useAuthPopup();
  const { role } = useAuth();

  const logout = () => {
    setIsLoggedIn(false);
    storageManagement.clearAll();
  };

  useEffect(() => {
    const token = storageManagement.get<string>("AUTHTOKEN");
    setIsLoggedIn(!!token);
  }, [storageManagement.get<string>("AUTHTOKEN")]);

  const navItems = role === "admin" ? [] : [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
  ];

  const adminNavItems = [
    { name: "Bikes", href: "/bikes-admin" },
    { name: "Rewards", href: "/rewards-admin" },
    { name: "Stations", href: "/stations-admin" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/10 backdrop-blur-lg">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <a href="/" className="flex items-center gap-2">
          <MdElectricBike className="text-4xl text-teal-400 drop-shadow-lg" />
          <span className="text-white font-bold text-xl">E-Bike</span>
        </a>

        <div className="hidden md:flex gap-6 items-center">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-gray-200 hover:text-white font-semibold transition"
            >
              {item.name}
            </a>
          ))}

          {isLoggedIn && role === "admin" &&
            adminNavItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="flex items-center text-gray-200 hover:text-white font-semibold gap-1 transition"
              >
                {item.name} <FaShieldAlt className="text-yellow-400" />
              </a>
            ))
          }

          <Notification />

          <div className="flex gap-3 ml-6">
            {isLoggedIn ? (
              <button onClick={logout} className="text-red-500 text-2xl">
                <LogOut />
              </button>
            ) : (
              <>
                <button
                  onClick={openSignIn}
                  className="px-4 py-1 border border-teal-400 text-teal-400 rounded-lg hover:bg-teal-400 hover:text-white transition"
                >
                  Sign In
                </button>
                <button
                  onClick={openSignUp}
                  className="px-4 py-1 bg-gradient-to-r from-teal-400 to-cyan-500 text-white rounded-lg hover:bg-teal-500 transition"
                >
                  Sign Up
                </button>
              </>
            )}
          </div>
        </div>

        <button
          className="md:hidden text-white text-3xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <HiX /> : <HiMenu />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white/10 backdrop-blur-lg border-t border-white/20">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="block px-4 py-2 text-gray-200 hover:text-white font-semibold transition"
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </a>
          ))}

          {isLoggedIn && role === "admin" &&
            adminNavItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="flex items-center px-4 py-2 text-gray-200 hover:text-white font-semibold gap-1 transition"
                onClick={() => setIsOpen(false)}
              >
                {item.name} <FaShieldAlt className="text-yellow-400" />
              </a>
            ))
          }

          <div className="px-4 py-3 flex gap-3">
            {isLoggedIn ? (
              <button onClick={logout} className="flex-1 text-red-500 text-2xl">
                <LogOut />
              </button>
            ) : (
              <>
                <button
                  onClick={() => {
                    setIsOpen(false);
                    openSignIn();
                  }}
                  className="flex-1 px-4 py-2 border border-teal-400 text-teal-400 rounded-lg hover:bg-teal-400 hover:text-white transition"
                >
                  Sign In
                </button>
                <button
                  onClick={() => {
                    setIsOpen(false);
                    openSignUp();
                  }}
                  className="flex-1 px-4 py-2 bg-teal-400 text-white rounded-lg hover:bg-teal-500 transition"
                >
                  Sign Up
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default NavBar;
