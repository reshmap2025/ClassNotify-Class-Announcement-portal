
import { useState } from "react";

function AdminDashboard() {

    const [users, setUsers] = useState([]);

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

    return (
        <div className="min-h-screen bg-gray-100 p-10">

            <h1 className="text-3xl font-bold mb-6">
                Admin Dashboard
            </h1>

            <div className="bg-white p-6 rounded-lg shadow">

                <h2 className="text-2xl font-semibold mb-5">
                    User Details
                </h2>

                <button
                    onClick={getUsers}
                    className="bg-purple-600 text-white px-6 py-2 rounded mb-5"
                >
                    Get Users
                </button>

                <div className="overflow-x-auto">

                    <table className="w-full text-left border">

                        <thead className="bg-purple-600 text-white">
                            <tr>
                                <th className="p-3">S.NO</th>
                                <th className="p-3">User ID</th>
                                <th className="p-3">Name</th>
                                <th className="p-3">Email</th>
                            </tr>
                        </thead>

                        <tbody>
                            {users.map((user, index) => (
                                <tr key={user._id} className="border-b">
                                    <td className="p-3">{index + 1}</td>
                                    <td className="p-3">{user._id}</td>
                                    <td className="p-3">{user.name}</td>
                                    <td className="p-3">{user.email}</td>
                                </tr>
                            ))}
                        </tbody>

                    </table>

                </div>

                <h3 className="text-xl font-semibold mt-5">
                    Total Users: {users.length}
                </h3>

            </div>

        </div>
    );
}

export default AdminDashboard;
