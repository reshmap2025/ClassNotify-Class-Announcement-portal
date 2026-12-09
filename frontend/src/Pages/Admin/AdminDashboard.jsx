
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {

    const navigate = useNavigate();

    const [department, setDepartment] = useState("");
    const [year, setYear] = useState("");
    const [section, setSection] = useState("");

    function logout() {
        navigate("/admin/login");
    }

    function handleSubmit() {

        if (!department || !year || !section) {
            alert("Please select all fields");
            return;
        }

        navigate("/admin/announcement", {
            state: {
                department,
                year,
                section
            }
        });

    }

    return (
        <div className="min-h-screen bg-sky-100">

            <div className="bg-gradient-to-r from-blue-700 to-blue-500 px-10 py-4 flex justify-between items-center">

                <h1 className="text-3xl font-bold text-white">
                    ClassNotify
                </h1>

                <button
                    onClick={logout}
                    className="bg-white text-blue-700 px-6 py-2 rounded-lg font-semibold"
                >
                    Logout
                </button>

            </div>

            <div className="min-h-[85vh] flex items-center justify-center p-4">

                <div className="bg-white p-10 rounded-2xl shadow-xl w-full max-w-md">

                    <h1 className="text-3xl font-bold text-center text-blue-700 mb-8">
                        Admin Announcements
                    </h1>

                    <div className="flex flex-col gap-2 mb-5">

                        <label className="font-semibold">
                            Department
                        </label>

                        <select
                            value={department}
                            onChange={(e) => setDepartment(e.target.value)}
                            className="p-3 border rounded-lg"
                        >
                            <option value="">Select Department</option>
                            <option value="CSE">CSE</option>
                            <option value="ECE">ECE</option>
                            <option value="IT">IT</option>
                            <option value="EEE">EEE</option>
                            <option value="MECH">MECH</option>
                        </select>

                    </div>

                    <div className="flex flex-col gap-2 mb-5">

                        <label className="font-semibold">
                            Year
                        </label>

                        <select
                            value={year}
                            onChange={(e) => setYear(e.target.value)}
                            className="p-3 border rounded-lg"
                        >
                            <option value="">Select Year</option>
                            <option value="1">1st Year</option>
                            <option value="2">2nd Year</option>
                            <option value="3">3rd Year</option>
                            <option value="4">4th Year</option>
                        </select>

                    </div>

                    <div className="flex flex-col gap-2 mb-8">

                        <label className="font-semibold">
                            Section
                        </label>

                        <select
                            value={section}
                            onChange={(e) => setSection(e.target.value)}
                            className="p-3 border rounded-lg"
                        >
                            <option value="">Select Section</option>
                            <option value="A">A</option>
                            <option value="B">B</option>
                            <option value="C">C</option>
                        </select>

                    </div>

                    <button
                        onClick={handleSubmit}
                        className="w-full bg-greengit statusgit status-600 text-white p-3 rounded-full font-bold hover:bg-green-700"
                    >
                        OK
                    </button>

                </div>

            </div>

        </div>
    );
}

export default AdminDashboard;
