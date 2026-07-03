import React from 'react';
import { FaMoon, FaArrowRight, FaArrowLeft, FaRegCommentDots, FaFilter, FaUserCircle, FaBars } from 'react-icons/fa';

const Header = () => {
    return (
        <header className="bg-white shadow-md px-6 py-4 flex items-center justify-between">
            {/* Search Bar */}
            <div className="flex items-center space-x-4">
                <button className="text-blue-600 text-xl">
                    <FaBars />
                </button>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center space-x-6">

                {/* SELECT Filter Box */}
                <select
                    name=""
                    id=""
                    className="form-control border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600 text-gray-700"
                >
                    <option value="">All Selected (35)</option>
                </select>

                {/* Filter Button (Blue) */}
                <button className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-500">
                    <FaFilter className="text-xl" />
                </button>

                {/* Back Button (Gray) */}
                <button className="bg-gray-500 text-white p-2 rounded-full hover:bg-gray-400">
                    <FaArrowLeft className="text-xl" />
                </button>

                {/* Forward Button (Yellow) */}
                <button className="bg-yellow-500 text-white p-2 rounded-full hover:bg-yellow-400">
                    <FaArrowRight className="text-xl" />
                </button>

                {/* Quick SMS Button (Red) */}
                <button className="bg-red-600 text-white p-2 rounded-full hover:bg-red-500">
                    <FaRegCommentDots className="text-xl" />
                </button>

                {/* Moon Icon */}
                <button className="text-gray-600 hover:text-blue-600">
                    <FaMoon className="text-2xl" />
                </button>

                {/* User Profile */}
                <div className="flex items-center space-x-3">
                    <FaUserCircle className="text-3xl text-gray-600" />
                </div>
            </div>
        </header>
    );
};

export default Header;
