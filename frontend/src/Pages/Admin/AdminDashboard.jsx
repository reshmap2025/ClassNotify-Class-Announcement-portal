
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {

    const [users, setUsers] = useState([]);

    const navigate = useNavigate();

    async function getUsers() {
        try {
            const response = await fetch("http://localhost:5001/api/users/getusers");
            const data = await response.json();

            if (data.success) {
                setUsers(data.data);
            } else {
                alert(data.message);
            }

        } catch (error) {
            console.log(error);
            alert("Unable to fetch users");
        }
    }

    function logout() {
        navigate("/admin/login");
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

            <div className="p-8">

                <div className="bg-white p-8 rounded-xl shadow-lg mb-5">

                    <h1 className="text-3xl font-bold text-blue-700 mb-5">
                        Admin Dashboard
                    </h1>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                        <div>
                            <label className="block font-semibold mb-2">
                                Department
                            </label>

                            <select className="w-full border border-blue-300 rounded-lg p-3">
                                <option>Select Department</option>
                                <option>CSE</option>
                                <option>ECE</option>
                                <option>IT</option>
                            </select>
                        </div>

                        <div>
                            <label className="block font-semibold mb-2">
                                Year
                            </label>

                            <select className="w-full border border-blue-300 rounded-lg p-3">
                                <option>Select Year</option>
                                <option>1st Year</option>
                                <option>2nd Year</option>
                                <option>3rd Year</option>
                                <option>4th Year</option>
                            </select>
                        </div>

                        <div>
                            <label className="block font-semibold mb-2">
                                Class
                            </label>

                            <select className="w-full border border-blue-300 rounded-lg p-3">
                                <option>Select Class</option>
                                <option>A</option>
                                <option>B</option>
                                <option>C</option>
                            </select>
                        </div>

                    </div>

                </div>

                <div className="bg-white p-8 rounded-xl shadow-lg">

                    <h2 className="text-3xl font-bold text-blue-700 mb-3">
                        User Details
                    </h2>

                    <button
                        onClick={getUsers}
                        className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold mb-3 hover:bg-blue-700"
                    >
                        Get Users
                    </button>

                    <div className="overflow-x-auto">

                        <table className="w-full text-left border border-gray-300">

                            <thead className="bg-blue-600 text-white">
                                <tr>
                                    <th className="p-3">S.NO</th>
                                    <th className="p-3">User ID</th>
                                    <th className="p-3">Name</th>
                                    <th className="p-3">Email</th>
                                </tr>
                            </thead>

                            <tbody>
                                {users.map((user, index) => (
                                    <tr key={user._id} className="border-b border-gray-300">
                                        <td className="p-3">{index + 1}</td>
                                        <td className="p-3">{user._id}</td>
                                        <td className="p-3">{user.name}</td>
                                        <td className="p-3">{user.email}</td>
                                    </tr>
                                ))}
                            </tbody>

                        </table>

                    </div>

                    <h3 className="text-lg font-bold mt-4">
                        Total Users: {users.length}
                    </h3>

                </div>

            </div>

        </div>
    );
}

export default AdminDashboard;
