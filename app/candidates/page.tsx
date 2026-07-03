"use client";
import React, { useState } from 'react';
import Sidebar from '@/components/sidebar'; // Import your Sidebar component
import Header from '@/components/header'; // Import your Header component
import { FaEye, FaEdit, FaEnvelope, FaCog, FaTrashAlt } from 'react-icons/fa';

const Candidates = () => {
  // Sample data
  const data = [
    {
      sms: "Sent",
      email: "temp@example.com",
      candidateId: "12345",
      firstName: "John",
      preferredName: "Johnny",
      lastName: "Doe",
      suburb: "Sydney",
      rating: 4.5,
      mobile: "123-456-7890",
      status: "Active",
    },
    {
      sms: "Pending",
      email: "jane@example.com",
      candidateId: "54321",
      firstName: "Jane",
      preferredName: "Janey",
      lastName: "Smith",
      suburb: "Melbourne",
      rating: 3.8,
      mobile: "987-654-3210",
      status: "Inactive",
    },
    // Add more rows here
  ];

  const [filter, setFilter] = useState('');
  
  // Filter the data based on the filter input
  const filteredData = data.filter((row) => {
    return (
      row.firstName.toLowerCase().includes(filter.toLowerCase()) ||
      row.preferredName.toLowerCase().includes(filter.toLowerCase()) ||
      row.lastName.toLowerCase().includes(filter.toLowerCase()) ||
      row.email.toLowerCase().includes(filter.toLowerCase())
    );
  });

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="w-4/5 bg-gray-100">
        {/* Header */}
        <Header />

        {/* Filter */}
        <div className="p-8">

          {/* Table */}
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-2xl font-bold text-gray-800">Candidate Table</h1>
            <div className="flex items-center space-x-2 mb-4">
              {/* Filter label */}
              <span className="text-gray-700 font-medium">Filter:</span>
              {/* Filter input */}
              <input
                type="text"
                placeholder="Search by name or email..."
                className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              />
            </div>
          </div>

          <div className="bg-white shadow rounded-lg overflow-hidden">
            <table className="w-full table-auto border-collapse">
              <thead className="bg-gray-200 text-gray-600 uppercase text-sm leading-normal">
                <tr>
                  <th className="py-3 px-6 text-left">SMS</th>
                  <th className="py-3 px-6 text-left">Email</th>
                  <th className="py-3 px-6 text-left">Candidate ID</th>
                  <th className="py-3 px-6 text-left">First Name</th>
                  <th className="py-3 px-6 text-left">Preferred Name</th>
                  <th className="py-3 px-6 text-left">Last Name</th>
                  <th className="py-3 px-6 text-left">Suburb</th>
                  <th className="py-3 px-6 text-left">Rating</th>
                  <th className="py-3 px-6 text-left">Mobile</th>
                  <th className="py-3 px-6 text-left">Status</th>
                  <th className="py-3 px-6 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="text-gray-600 text-sm font-light">
                {filteredData.length > 0 ? (
                  filteredData.map((row, index) => (
                    <tr
                      key={index}
                      className="border-b border-gray-200 hover:bg-gray-100"
                    >
                      <td className="py-3 px-6 text-left">{row.sms}</td>
                      <td className="py-3 px-6 text-left">{row.email}</td>
                      <td className="py-3 px-6 text-left">{row.candidateId}</td>
                      <td className="py-3 px-6 text-left">{row.firstName}</td>
                      <td className="py-3 px-6 text-left">{row.preferredName}</td>
                      <td className="py-3 px-6 text-left">{row.lastName}</td>
                      <td className="py-3 px-6 text-left">{row.suburb}</td>
                      <td className="py-3 px-6 text-left">{row.rating}</td>
                      <td className="py-3 px-6 text-left">{row.mobile}</td>
                      <td
                        className={`py-3 px-6 text-left ${
                          row.status === "Active"
                            ? "text-green-600 font-semibold"
                            : "text-red-600 font-semibold"
                        }`}
                      >
                        {row.status}
                      </td>
                      <td className="py-3 px-6 text-center">
                        <div className="flex items-center justify-center space-x-2">
                          <button className="text-blue-500 hover:text-blue-700">
                            <FaEye />
                          </button>
                          <button className="text-yellow-500 hover:text-yellow-700">
                            <FaEdit />
                          </button>
                          <button className="text-gray-500 hover:text-gray-700">
                            <FaEnvelope />
                          </button>
                          <button className="text-green-500 hover:text-green-700">
                            <FaCog />
                          </button>
                          <button className="text-red-500 hover:text-red-700">
                            <FaTrashAlt />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={11} className="text-center py-3 px-6">
                      No candidates found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Candidates;
