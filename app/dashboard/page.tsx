// dashboard/page.tsx
import React from 'react';
import Sidebar from '@/components/sidebar'; // Import your Sidebar component
import Header from '@/components/header'; // Import your Header component

const Dashboard = () => {
    return (
        <div className="flex h-screen bg-gray-100">
            {/* Sidebar Section */}
            <Sidebar />

            {/* Main Content Section */}
            <div className="flex-1 flex flex-col">
                {/* Header Section */}
                <Header />

                {/* Dashboard Content */}
                <main className="flex-1 p-6 overflow-y-auto">

                    {/* User Name */}
                    <div className='flex justify-between'>
                        <h2><b>Temp TEST - 1034301329</b></h2>
                    </div>
                    {/* Save & Next and Save Buttons */}
                    <div className="flex justify-end space-x-4 mb-6">
                        <button className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-500">
                            Save & Next
                        </button>
                        <button className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-500">
                            Save
                        </button>
                    </div>

                    {/* Button Row (Single Row Layout) */}
                    <div className="flex flex-wrap gap-2 mb-6">
                        <button className="bg-gray-500 text-white py-1 px-3 rounded-full hover:bg-gray-400 text-xs">Basic Details</button>
                        <button className="bg-gray-500 text-white py-1 px-3 rounded-full hover:bg-gray-400 text-xs">Clients Association</button>
                        <button className="bg-gray-500 text-white py-1 px-3 rounded-full hover:bg-gray-400 text-xs">Unavailability</button>
                        <button className="bg-gray-500 text-white py-1 px-3 rounded-full hover:bg-gray-400 text-xs">Leave Request</button>
                        <button className="bg-gray-500 text-white py-1 px-3 rounded-full hover:bg-gray-400 text-xs">Induction Checklist</button>
                        <button className="bg-gray-500 text-white py-1 px-3 rounded-full hover:bg-gray-400 text-xs">Training</button>
                        <button className="bg-gray-500 text-white py-1 px-3 rounded-full hover:bg-gray-400 text-xs">Profile</button>
                        <button className="bg-gray-500 text-white py-1 px-3 rounded-full hover:bg-gray-400 text-xs">LSQ</button>
                        <button className="bg-gray-500 text-white py-1 px-3 rounded-full hover:bg-gray-400 text-xs">Tags</button>
                        <button className="bg-gray-500 text-white py-1 px-3 rounded-full hover:bg-gray-400 text-xs">Roles</button>
                        <button className="bg-gray-500 text-white py-1 px-3 rounded-full hover:bg-gray-400 text-xs">Job Orders</button>
                        <button className="bg-gray-500 text-white py-1 px-3 rounded-full hover:bg-gray-400 text-xs">NTR</button>
                        <button className="bg-gray-500 text-white py-1 px-3 rounded-full hover:bg-gray-400 text-xs">Comments</button>
                        <button className="bg-gray-500 text-white py-1 px-3 rounded-full hover:bg-gray-400 text-xs">Job Comments</button>
                        <button className="bg-gray-500 text-white py-1 px-3 rounded-full hover:bg-gray-400 text-xs">POI</button>
                        <button className="bg-gray-500 text-white py-1 px-3 rounded-full hover:bg-gray-400 text-xs">Logs</button>
                        <button className="bg-gray-500 text-white py-1 px-3 rounded-full hover:bg-gray-400 text-xs">Onboarding</button>
                    </div>

                    {/* Form */}
                    <form className="space-y-6 bg-white p-6 rounded-lg shadow">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Salutation */}
                            <div>
                                <label htmlFor="salutation" className="block text-sm font-medium text-gray-700">
                                    Salutation
                                </label>
                                <select
                                    id="salutation"
                                    name="salutation"
                                    className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                                >
                                    <option>Mr.</option>
                                    <option>Mrs.</option>
                                    <option>Ms.</option>
                                </select>
                            </div>

                            {/* First Name */}
                            <div>
                                <label htmlFor="firstName" className="block text-sm font-medium text-gray-700">
                                    First Name
                                </label>
                                <input
                                    id="firstName"
                                    name="firstName"
                                    type="text"
                                    className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-red-500"
                                    placeholder="Enter first name"
                                />
                            </div>

                            {/* Middle Name */}
                            <div>
                                <label htmlFor="middleName" className="block text-sm font-medium text-gray-700">
                                    Middle Name
                                </label>
                                <input
                                    id="middleName"
                                    name="middleName"
                                    type="text"
                                    className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="Enter middle name"
                                />
                            </div>

                            {/* Last Name */}
                            <div>
                                <label htmlFor="lastName" className="block text-sm font-medium text-gray-700">
                                    Last Name
                                </label>
                                <input
                                    id="lastName"
                                    name="lastName"
                                    type="text"
                                    className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="Enter last name"
                                />
                            </div>

                            {/* Prefered Name */}
                            <div>
                                <label htmlFor="preferredName" className="block text-sm font-medium text-gray-700">
                                    Preferred Name
                                </label>
                                <input
                                    id="preferredName"
                                    name="preferredName"
                                    type="text"
                                    className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="Enter preferred name"
                                />
                            </div>

                            {/* Email */}
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                                    Email
                                </label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="Enter email"
                                />
                            </div>

                            {/* Mobile */}
                            <div>
                                <label htmlFor="mobile" className="block text-sm font-medium text-gray-700">
                                    Mobile
                                </label>
                                <input
                                    id="mobile"
                                    name="mobile"
                                    type="text"
                                    className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="Enter mobile number"
                                />
                            </div>

                            {/* Location */}
                            <div>
                                <label htmlFor="location" className="block text-sm font-medium text-gray-700">
                                    Location
                                </label>
                                <input
                                    id="location"
                                    name="location"
                                    type="text"
                                    className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="Enter location"
                                />
                            </div>

                            {/* Google Address */}
                            <div>
                                <label htmlFor="googleAddress" className="block text-sm font-medium text-gray-700">
                                    Google Address
                                </label>
                                <input
                                    id="googleAddress"
                                    name="googleAddress"
                                    type="text"
                                    className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="Enter Google address"
                                />
                            </div>

                            {/* Recommendation/Profile */}
                            <div>
                                <label htmlFor="recommendation" className="block text-sm font-medium text-gray-700">
                                    Recommendation/Profile
                                </label>
                                <textarea
                                    id="recommendation"
                                    name="recommendation"
                                    rows={4}
                                    className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="Enter recommendation or profile details"
                                />
                            </div>

                            {/* Assignments to avoid/ Special Notes */}
                            <div>
                                <label htmlFor="assignments" className="block text-sm font-medium text-gray-700">
                                    Assignments to avoid/ Special Notes
                                </label>
                                <textarea
                                    id="assignments"
                                    name="assignments"
                                    rows={4}
                                    className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="Enter assignments to avoid or special notes"
                                />
                            </div>

                            {/* Search Tag */}
                            <div>
                                <label htmlFor="searchTag" className="block text-sm font-medium text-gray-700">
                                    Search Tag
                                </label>
                                <select
                                    id="searchTag"
                                    name="searchTag"
                                    className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                                >
                                    <option>Tag 1</option>
                                    <option>Tag 2</option>
                                    <option>Tag 3</option>
                                </select>
                            </div>
                        </div>

                        {/* Save & Close Button */}
                        <div className="flex justify-end mt-6">
                            <button className="bg-gray-600 text-white px-6 py-2 rounded-md hover:bg-gray-500">
                                Save & Close
                            </button>
                        </div>
                    </form>
                </main>
            </div>
        </div>
    );
};

export default Dashboard;
