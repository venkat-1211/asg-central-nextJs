import React from "react";

const Menu = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="text-center">
        {/* Logo */}
        <div className="text-center mb-6 flex items-center justify-center space-x-4">
              <img
                src="/login/login-logo.jpg" // Replace with your logo path
                alt="Central ASG Platform"
                className="w-16 h-16" // Adjust the size of the logo as needed
              />
              <div>
                <h2 className="text-xl font-semibold">CENTRAL</h2>
                <p className="text-sm text-gray-500">ASG PLATFORM</p>
              </div>
        </div>

        {/* Menu Items */}
        <div className="space-y-4">
          <button className="w-full py-4 text-white bg-purple-600 rounded-md hover:bg-purple-700">
            Recruitment
          </button>
          <button className="w-full py-4 text-white bg-blue-600 rounded-md hover:bg-blue-700">
            OnBoarding
          </button>
          <button className="w-full py-4 text-white bg-green-600 rounded-md hover:bg-green-700">
            CMS
          </button>
          <button className="w-full py-4 text-white bg-red-600 rounded-md hover:bg-red-700">
            Rostering
          </button>
          <button className="w-full py-4 text-white bg-blue-600 rounded-md hover:bg-blue-700">
            Time & Attendance
          </button>
          <button className="w-full py-4 text-white bg-green-600 rounded-md hover:bg-green-700">
            Reports
          </button>
        </div>
      </div>
    </div>
  );
};

export default Menu;
