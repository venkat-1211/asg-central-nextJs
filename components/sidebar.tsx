"use client";
import React, { useState } from 'react';
import { FaHome, FaUser, FaUsers, FaCalendarAlt, FaCogs, FaChevronDown, FaChevronRight } from 'react-icons/fa';
import Link from 'next/link';

const Sidebar = () => {
    const [isClientsOpen, setIsClientsOpen] = useState(false);
    const [isEmployeesOpen, setIsEmployeesOpen] = useState(false);
    const [isLeaveOpen, setIsLeaveOpen] = useState(false);
    const [isRosteringOpen, setIsRosteringOpen] = useState(false);
    const [isRosteringTasksOpen, setIsRosteringTasksOpen] = useState(false);
    const [isTimeCardOpen, setIsTimeCardOpen] = useState(false);
    const [isReportingOpen, setIsReportingOpen] = useState(false);
    const [isKPIOpen, setIsKPIOpen] = useState(false);
    const [isAppraisalsOpen, setIsAppraisalsOpen] = useState(false);

    const toggleDropdown = (setState: React.Dispatch<React.SetStateAction<boolean>>) => {
        setState((prevState) => !prevState);
    };

    return (
        <div className="bg-blue-900 text-white w-64 min-h-screen flex flex-col">
            {/* Logo Section */}
            <div className="flex items-center justify-center py-4 border-b border-blue-700">
                <img
                    src="/login/login-logo.jpg" // Replace with your logo path
                    alt="Central ASG Platform"
                    className="w-12 h-12"
                />
                <div className="ml-2">
                    <h1 className="text-lg font-semibold">CENTRAL</h1>
                    <p className="text-sm text-blue-300">ASG Platform</p>
                </div>
            </div>

            {/* Profile Section */}
            <div className="flex flex-col items-center px-4 py-6 border-b border-blue-700">
                <img
                    src="/user-profile.png" // Replace with the user's profile picture
                    alt="User Profile"
                    className="mt-4 w-14 h-14 rounded-full border-2 border-blue-300"
                />
                <div className="text-center">
                    <p className="font-semibold text-lg">Super Admin</p>
                    <p className="text-sm text-blue-300">Administrator</p>
                </div>
            </div>

            {/* Navigation Menu */}
            <nav className="flex-1 mt-6">
                <ul>
                    {/* Global Search */}
                    <li className="hover:bg-blue-700">
                        <Link href="/dashboard" className="flex items-center px-4 py-3 space-x-3">
                            <FaHome className="text-lg" />
                            <span>Global Search</span>
                        </Link>
                    </li>

                    {/* Onboarding */}
                    <li className="hover:bg-blue-700">
                        <a href="#" className="flex items-center px-4 py-3 space-x-3">
                            <FaUsers className="text-lg" />
                            <span>Onboarding</span>
                        </a>
                    </li>

                    {/* Crime Check */}
                    <li className="hover:bg-blue-700">
                        <a href="#" className="flex items-center px-4 py-3 space-x-3">
                            <FaUser className="text-lg" />
                            <span>Crime Check</span>
                        </a>
                    </li>

                    {/* Functional Assessments */}
                    <li className="hover:bg-blue-700">
                        <a href="#" className="flex items-center px-4 py-3 space-x-3">
                            <FaCalendarAlt className="text-lg" />
                            <span>Functional Assessments</span>
                        </a>
                    </li>

                    {/* Clients Dropdown */}
                    <li className="hover:bg-blue-700">
                        <a
                            href="#"
                            onClick={() => toggleDropdown(setIsClientsOpen)}
                            className="flex items-center px-4 py-3 space-x-3"
                        >
                            <FaUsers className="text-lg" />
                            <span>Clients</span>
                            <span className="ml-2">{isClientsOpen ? <FaChevronDown /> : <FaChevronRight />}</span>
                        </a>
                        {isClientsOpen && (
                            <ul className="pl-6">
                                <li>
                                    <a href="#" className="flex items-center px-4 py-3 space-x-3">
                                        <span>Client 1</span>
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="flex items-center px-4 py-3 space-x-3">
                                        <span>Client 2</span>
                                    </a>
                                </li>
                            </ul>
                        )}
                    </li>

                    {/* Contacts */}
                    <li className="hover:bg-blue-700">
                        <a href="#" className="flex items-center px-4 py-3 space-x-3">
                            <FaUser className="text-lg" />
                            <span>Contacts</span>
                        </a>
                    </li>

                    {/* Employees Dropdown */}
                    <li className="hover:bg-blue-700">
                        <a
                            href="#"
                            onClick={() => toggleDropdown(setIsEmployeesOpen)}
                            className="flex items-center px-4 py-3 space-x-3"
                        >
                            <FaUsers className="text-lg" />
                            <span>Employees</span>
                            <span className="ml-2">{isEmployeesOpen ? <FaChevronDown /> : <FaChevronRight />}</span>
                        </a>
                        {isEmployeesOpen && (
                            <ul className="pl-6">
                                <li>
                                    <Link href="/candidates" className="flex items-center px-4 py-3 space-x-3">
                                        <span>Candidates</span>
                                    </Link>
                                </li>
                                <li>
                                    <a href="#" className="flex items-center px-4 py-3 space-x-3">
                                        <span>OPW Candidates</span>
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="flex items-center px-4 py-3 space-x-3">
                                        <span>Unavailability</span>
                                    </a>
                                </li>

                                {/* Leave Dropdown */}
                                <li className="hover:bg-blue-700">
                                    <a
                                        href="#"
                                        onClick={() => toggleDropdown(setIsLeaveOpen)}
                                        className="flex items-center px-4 py-3 space-x-3"
                                    >
                                        <FaCalendarAlt className="text-lg" />
                                        <span>Leave</span>
                                        <span className="ml-2">{isLeaveOpen ? <FaChevronDown /> : <FaChevronRight />}</span>
                                    </a>
                                    {isLeaveOpen && (
                                        <ul className="pl-6">
                                            <li>
                                                <a href="#" className="flex items-center px-4 py-3 space-x-3">
                                                    <span>Leave Calendar</span>
                                                </a>
                                            </li>
                                            <li>
                                                <a href="#" className="flex items-center px-4 py-3 space-x-3">
                                                    <span>Leave Requests</span>
                                                </a>
                                            </li>
                                            <li>
                                                <a href="#" className="flex items-center px-4 py-3 space-x-3">
                                                    <span>Leave Process</span>
                                                </a>
                                            </li>
                                        </ul>
                                    )}
                                </li>
                            </ul>
                        )}
                    </li>

                    {/* Rostering Dropdown */}
                    <li className="hover:bg-blue-700">
                        <a
                            href="#"
                            onClick={() => toggleDropdown(setIsRosteringOpen)}
                            className="flex items-center px-4 py-3 space-x-3"
                        >
                            <FaUsers className="text-lg" />
                            <span>Rostering</span>
                            <span className="ml-2">{isRosteringOpen ? <FaChevronDown /> : <FaChevronRight />}</span>
                        </a>
                        {isRosteringOpen && (
                            <ul className="pl-6">
                                <li>
                                    <a href="#" className="flex items-center px-4 py-3 space-x-3">
                                        <span>Rostering Item 1</span>
                                    </a>
                                </li>
                            </ul>
                        )}
                    </li>

                    {/* Rostering Tasks Dropdown */}
                    <li className="hover:bg-blue-700">
                        <a
                            href="#"
                            onClick={() => toggleDropdown(setIsRosteringTasksOpen)}
                            className="flex items-center px-4 py-3 space-x-3"
                        >
                            <FaUsers className="text-lg" />
                            <span>Rostering Tasks</span>
                            <span className="ml-2">{isRosteringTasksOpen ? <FaChevronDown /> : <FaChevronRight />}</span>
                        </a>
                        {isRosteringTasksOpen && (
                            <ul className="pl-6">
                                <li>
                                    <a href="#" className="flex items-center px-4 py-3 space-x-3">
                                        <span>Task 1</span>
                                    </a>
                                </li>
                            </ul>
                        )}
                    </li>

                    {/* Time Card Dropdown */}
                    <li className="hover:bg-blue-700">
                        <a
                            href="#"
                            onClick={() => toggleDropdown(setIsTimeCardOpen)}
                            className="flex items-center px-4 py-3 space-x-3"
                        >
                            <FaCalendarAlt className="text-lg" />
                            <span>Time Card</span>
                            <span className="ml-2">{isTimeCardOpen ? <FaChevronDown /> : <FaChevronRight />}</span>
                        </a>
                        {isTimeCardOpen && (
                            <ul className="pl-6">
                                <li>
                                    <a href="#" className="flex items-center px-4 py-3 space-x-3">
                                        <span>Card 1</span>
                                    </a>
                                </li>
                            </ul>
                        )}
                    </li>

                    {/* Compliance */}
                    <li className="hover:bg-blue-700">
                        <a href="#" className="flex items-center px-4 py-3 space-x-3">
                            <FaCogs className="text-lg" />
                            <span>Compliance</span>
                        </a>
                    </li>

                    {/* Job Orders */}
                    <li className="hover:bg-blue-700">
                        <a href="#" className="flex items-center px-4 py-3 space-x-3">
                            <FaCogs className="text-lg" />
                            <span>Job Orders</span>
                        </a>
                    </li>

                    {/* Messaging */}
                    <li className="hover:bg-blue-700">
                        <a href="#" className="flex items-center px-4 py-3 space-x-3">
                            <FaCogs className="text-lg" />
                            <span>Messaging</span>
                        </a>
                    </li>

                    {/* Reporting Dropdown */}
                    <li className="hover:bg-blue-700">
                        <a
                            href="#"
                            onClick={() => toggleDropdown(setIsReportingOpen)}
                            className="flex items-center px-4 py-3 space-x-3"
                        >
                            <FaCogs className="text-lg" />
                            <span>Reporting</span>
                            <span className="ml-2">{isReportingOpen ? <FaChevronDown /> : <FaChevronRight />}</span>
                        </a>
                        {isReportingOpen && (
                            <ul className="pl-6">
                                <li>
                                    <a href="#" className="flex items-center px-4 py-3 space-x-3">
                                        <span>Report 1</span>
                                    </a>
                                </li>
                            </ul>
                        )}
                    </li>

                    {/* KPI's Dropdown */}
                    <li className="hover:bg-blue-700">
                        <a
                            href="#"
                            onClick={() => toggleDropdown(setIsKPIOpen)}
                            className="flex items-center px-4 py-3 space-x-3"
                        >
                            <FaCogs className="text-lg" />
                            <span>KPI's</span>
                            <span className="ml-2">{isKPIOpen ? <FaChevronDown /> : <FaChevronRight />}</span>
                        </a>
                        {isKPIOpen && (
                            <ul className="pl-6">
                                <li>
                                    <a href="#" className="flex items-center px-4 py-3 space-x-3">
                                        <span>KPI 1</span>
                                    </a>
                                </li>
                            </ul>
                        )}
                    </li>

                    {/* Appraisals Dropdown */}
                    <li className="hover:bg-blue-700">
                        <a
                            href="#"
                            onClick={() => toggleDropdown(setIsAppraisalsOpen)}
                            className="flex items-center px-4 py-3 space-x-3"
                        >
                            <FaCogs className="text-lg" />
                            <span>Appraisals</span>
                            <span className="ml-2">{isAppraisalsOpen ? <FaChevronDown /> : <FaChevronRight />}</span>
                        </a>
                        {isAppraisalsOpen && (
                            <ul className="pl-6">
                                <li>
                                    <a href="#" className="flex items-center px-4 py-3 space-x-3">
                                        <span>Appraisal 1</span>
                                    </a>
                                </li>
                            </ul>
                        )}
                    </li>
                </ul>
            </nav>

            {/* Footer Section */}
            <div className="text-center text-sm py-4 border-t border-blue-700">
                <p>&copy; 2025 ASG Central. All Rights Reserved.</p>
            </div>
        </div>
    );
};

export default Sidebar;
