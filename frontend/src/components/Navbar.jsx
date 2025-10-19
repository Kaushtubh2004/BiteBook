import React, { useEffect, useState } from "react";
import Modal from "./Modal";
import InputForm from "./InputForm";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  let token = localStorage.getItem("token");
  const [isLogin, setIsLogin] = useState(token ? false : true);
  let user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    setIsLogin(token ? false : true);
  }, [token]);

  const checkLogin = () => {
    if (token) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      setIsLogin(true);
    } else {
      setIsOpen(true);
    }
  };

  return (
    <>
      <header className="flex justify-center">
        <nav className="flex items-center bg-black text-white px-10 py-4 shadow-lg space-x-6 w-full justify-between">
          {/* Brand Icon */}
          <div className="bg-white text-black h-8 rounded-full flex items-center justify-center font-bold">
            <img src="../l.png" className="w-8 rounded-full" />
            <div className="pr-4 pl-1">BiteBook</div>
          </div>

          {/* Nav Links */}
          <ul className="flex space-x-6 text-sm">
            <li>
              <NavLink to="/" className="hover:text-gray-300 transition">
                Home
              </NavLink>
            </li>
            <li onClick={() => isLogin && setIsOpen(true)}>
              <NavLink
                to={!isLogin ? "/myRecipe" : "/"}
                className="hover:text-gray-300 transition"
              >
                My Recipe
              </NavLink>
            </li>
            <li onClick={() => isLogin && setIsOpen(true)}>
              <NavLink
                to={!isLogin ? "/favRecipe" : "/"}
                className="hover:text-gray-300 transition"
              >
                Favourites
              </NavLink>
            </li>
          </ul>

          {/* Login / Logout Button */}
          <button
            onClick={checkLogin}
            className="ml-4 bg-white text-black px-3 py-1 rounded-full text-sm font-medium hover:bg-gray-100 transition"
          >
            {isLogin ? "Login" : "Logout"}
            {user?.email ? ` (${user.email})` : ""}
          </button>
        </nav>
      </header>

      {/* Modal for Login */}
      {isOpen && (
        <Modal onClose={() => setIsOpen(false)}>
          <InputForm setIsOpen={() => setIsOpen(false)} />
        </Modal>
      )}
    </>
  );
}


