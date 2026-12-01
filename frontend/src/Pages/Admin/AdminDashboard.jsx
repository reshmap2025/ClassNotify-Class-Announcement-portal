
import { useNavigate } from "react-router-dom";

function AdminDashboard() {

    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-sky-50 p-6">

            <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-xl">

                <div className="flex justify-between items-center mb-8">

                    <h1 className="text-3xl font-bold text-blue-700">
                        Admin Dashboard
                    </h1>

                    <button
                        onClick={() => navigate("/admin/login")}
                        className="bg-blue-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-blue-700"
                    >
                        Logout
                    </button>

                </div>

                <div className="flex flex-col gap-2 mb-6">
                    <label className="text-lg font-semibold text-gray-700">
                        Department
                    </label>

                    <select className="w-full p-4 rounded-xl border-2 border-sky-300 outline-none focus:border-blue-600">
                        <option>Select Department</option>
                        <option>Artificial Intelligence and Data Science</option>
                        <option>Computer Science</option>
                        <option>Information Technology</option>
                    </select>
                </div>

                <div className="flex flex-col gap-2 mb-6">
                    <label className="text-lg font-semibold text-gray-700">
                        Year
                    </label>

                    <select className="w-full p-4 rounded-xl border-2 border-sky-300 outline-none focus:border-blue-600">
                        <option>Select Year</option>
                        <option>First Year</option>
                        <option>Second Year</option>
                        <option>Third Year</option>
                        <option>Fourth Year</option>
                    </select>
                </div>

                <div className="flex flex-col gap-2 mb-6">
                    <label className="text-lg font-semibold text-gray-700">
                        Class
                    </label>

                    <select className="w-full p-4 rounded-xl border-2 border-sky-300 outline-none focus:border-blue-600">
                        <option>Select Class</option>
                        <option>A</option>
                        <option>B</option>
                        <option>C</option>
                    </select>
                </div>

            </div>
        </div>
    );
}

export default AdminDashboard;
