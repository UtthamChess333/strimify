import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const SideBar = () => {
  const isMenuOpen = useSelector((store) => store.app.isMenuOpen);

  return (
    <div
      className={`p-4 shadow-lg bg-white h-screen transition-all duration-300
      ${isMenuOpen ? "w-full" : "w-56"} min-w-[224px]`}
    >
      <ul className="space-y-5">
        <li className="flex items-center space-x-3">
          <span className="text-2xl min-w-[32px]">🏠</span>
          <span className={`truncate ${isMenuOpen ? "block w-full" : "block w-10"}`}>
            <Link
              to="/"
              className={`text-lg font-medium hover:text-blue-600`}
            >
              Home
            </Link>
          </span>
        </li>
        <li className="flex items-center space-x-3">
          <span className="text-2xl min-w-[32px]">🎬</span>
          <span className={`truncate ${isMenuOpen ? "block w-full" : "block w-10"}`}>Shorts</span>
        </li>
        <li className="flex items-center space-x-3">
          <span className="text-2xl min-w-[32px]">📺</span>
          <span className={`truncate ${isMenuOpen ? "block w-full" : "block w-10"}`}>Videos</span>
        </li>
        <li className="flex items-center space-x-3">
          <span className="text-2xl min-w-[32px]">🔴</span>
          <span className={`truncate ${isMenuOpen ? "block w-full" : "block w-10"}`}>Live</span>
        </li>
      </ul>

      <h1 className={`font-bold pt-6 ${isMenuOpen ? "block" : "hidden"}`}>Subscriptions</h1>
      <ul className="space-y-5">
        <li className="flex items-center space-x-3">
          <span className="text-2xl min-w-[32px]">🎵</span>
          <span className={`truncate ${isMenuOpen ? "block w-full" : "block w-10"}`}>Music</span>
        </li>
        <li className="flex items-center space-x-3">
          <span className="text-2xl min-w-[32px]">🏆</span>
          <span className={`truncate ${isMenuOpen ? "block w-full" : "block w-10"}`}>Sports</span>
        </li>
        <li className="flex items-center space-x-3">
          <span className="text-2xl min-w-[32px]">🎮</span>
          <span className={`truncate ${isMenuOpen ? "block w-full" : "block w-10"}`}>Gaming</span>
        </li>
        <li className="flex items-center space-x-3">
          <span className="text-2xl min-w-[32px]">🎥</span>
          <span className={`truncate ${isMenuOpen ? "block w-full" : "block w-10"}`}>Movies</span>
        </li>
      </ul>

      <h1 className={`font-bold pt-6 ${isMenuOpen ? "block" : "hidden"}`}>Watch Later</h1>
      <ul className="space-y-5">
        <li className="flex items-center space-x-3">
          <span className="text-2xl min-w-[32px]">🎵</span>
          <span className={`truncate ${isMenuOpen ? "block w-full" : "block w-10"}`}>Music</span>
        </li>
        <li className="flex items-center space-x-3">
          <span className="text-2xl min-w-[32px]">🏆</span>
          <span className={`truncate ${isMenuOpen ? "block w-full" : "block w-10"}`}>Sports</span>
        </li>
        <li className="flex items-center space-x-3">
          <span className="text-2xl min-w-[32px]">🎮</span>
          <span className={`truncate ${isMenuOpen ? "block w-full" : "block w-10"}`}>Gaming</span>
        </li>
        <li className="flex items-center space-x-3">
          <span className="text-2xl min-w-[32px]">🎥</span>
          <span className={`truncate ${isMenuOpen ? "block w-full" : "block w-10"}`}>Movies</span>
        </li>
      </ul>
    </div>
  );
};

export default SideBar;
