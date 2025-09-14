import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleMenu } from "../utils/appSlice";
import { YOUTUBE_SEARCH_API } from "../utils/constants";
import { cacheResults } from "../utils/searchSlice";

const Header = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchCache = useSelector((store) => store.search);

  const dispatch = useDispatch();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchCache[searchQuery]) {
        setSuggestions(searchCache[searchQuery]);
      } else {
        getSearchSuggestions();
      }
    }, 200);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const getSearchSuggestions = async () => {
    if (!searchQuery) return;
    try {
      const data = await fetch(YOUTUBE_SEARCH_API + searchQuery);
      const json = await data.json();
      setSuggestions(json[1]);
      dispatch(
        cacheResults({
          [searchQuery]: json[1],
        })
      );
    } catch (err) {
      console.error("Error fetching suggestions:", err);
    }
  };

  const toggleMenuHandler = () => {
    dispatch(toggleMenu());
  };

  return (
    <div className="grid grid-flow-col items-center p-3 px-5 shadow-md bg-white sticky top-0 z-50">
      {/* Left: Menu + Logo */}
      <div className="flex items-center col-span-1">
        <img
          onClick={toggleMenuHandler}
          className="h-7 w-7 cursor-pointer hover:bg-gray-200 rounded-full p-1 transition"
          alt="menu"
          src="https://img.icons8.com/material-rounded/24/000000/menu.png"
        />
        <a href="/" className="flex items-center ml-3">
          <img
            className="h-6 sm:h-7"
            alt="YouTube-logo"
            src="https://upload.wikimedia.org/wikipedia/commons/b/b8/YouTube_Logo_2017.svg"
          />
        </a>
      </div>

      {/* Middle: Search Bar */}
      <div className="col-span-10 flex justify-center relative">
        <div className="flex w-[60%] max-w-2xl">
          <input
            className="flex-grow py-2 px-4 border border-gray-300 rounded-l-full focus:outline-none focus:ring-1 focus:ring-blue-500"
            type="text"
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
          />
          <button className="px-4 bg-gray-100 border border-l-0 border-gray-300 rounded-r-full hover:bg-gray-200 transition">
            🔍
          </button>
        </div>

        {/* Suggestions Dropdown */}
        {showSuggestions && suggestions.length > 0 && (
          <div className="absolute top-12 bg-white py-2 w-[60%] max-w-2xl shadow-lg rounded-lg border border-gray-200">
            <ul>
              {suggestions.map((s) => (
                <li
                  key={s}
                  className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 cursor-pointer transition"
                >
                  🔍 <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Right: User Icon */}
      <div className="flex justify-end col-span-1">
        <img
          className="h-9 w-9 rounded-full cursor-pointer hover:ring-2 hover:ring-gray-300 transition"
          alt="user-icon"
          src="https://tse4.mm.bing.net/th/id/OIP.jixXH_Els1MXBRmKFdMQPAHaHa?pid=Api&P=0&h=180"
        />
      </div>
    </div>
  );
};

export default Header;
