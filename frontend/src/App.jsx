
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";

import AdminRegister from "./Pages/Admin/AdminRegister";
import AdminLogin from "./Pages/Admin/AdminLogin";
import AdminDashboard from "./Pages/Admin/AdminDashboard";
import AdminAnnouncement from "./Pages/Admin/AdminAnnouncement";

import StudentRegister from "./Pages/Student/StudentRegister";
import StudentLogin from "./Pages/Student/StudentLogin";
import StudentDashboard from "./Pages/Student/StudentDashboard";
import Announcement from "./Pages/Student/Announcement";

function RoleSelection() {

    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-sky-400 flex items-center justify-center p-4">

            <div className="bg-sky-100 p-10 rounded-2xl shadow-2xl w-full max-w-md flex flex-col gap-6">

                <h1 className="text-3xl font-bold text-center text-blue-700">
                    ClassNotify
                </h1>

                <h2 className="text-xl font-semibold text-center text-gray-700">
                    Choose Your Role
                </h2>

                <button
                    onClick={() => navigate("/admin/register")}
                    className="w-full bg-blue-600 text-white p-4 rounded-xl font-bold hover:bg-blue-700"
                >
                    Admin
                </button>

                <button
                    onClick={() => navigate("/student/register")}
                    className="w-full bg-green-600 text-white p-4 rounded-xl font-bold hover:bg-green-700"
                >
                    Student
                </button>

            </div>

        </div>
    );
}

function App() {

    return (
        <BrowserRouter>

            <Routes>

                <Route path="/" element={<RoleSelection />} />

                <Route path="/admin/register" element={<AdminRegister />} />
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
                <Route path="/admin/announcement" element={<AdminAnnouncement />} />

                <Route path="/student/register" element={<StudentRegister />} />
                <Route path="/student/login" element={<StudentLogin />} />
                <Route path="/student/dashboard" element={<StudentDashboard />} />
                <Route path="/student/announcements" element={<Announcement />} />

            </Routes>

        </BrowserRouter>
    );
}

export default App;
