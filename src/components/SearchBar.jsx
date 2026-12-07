
import React from "react";
import { FaSearch } from "react-icons/fa";

const SearchBar = ({ search, setSearch }) => {
  return (
    <div className="  ">
      <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-gray-300 bg-white shadow-sm focus-within:ring-2 focus-within:ring-blue-950">
        <FaSearch className="text-gray-500" />

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full outline-none text-gray-800 bg-transparent"
        />

        {search && (
          <button
            onClick={() => setSearch("")}
            className="text-gray-500 hover:text-red-600"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
};

export default SearchBar;
