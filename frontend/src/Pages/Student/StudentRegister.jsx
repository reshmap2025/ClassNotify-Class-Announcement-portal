
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import API from "../../api";

function StudentRegister() {

    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    async function onSubmit() {

        try {

            const response = await API.post("/api/users/register", {
                name: name,
                email: email,
                password: password,
                role: "student",
                department: "AIDS",
                year: "2",
                section: "C"
            });

            if (response.data.success) {
                alert("Registration successful");
                navigate("/student/login");
            } else {
                alert(response.data.message);
            }

        } catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Registration failed");
        }
    }

    return (
        <div className="min-h-screen bg-sky-100 flex items-center justify-center p-4">

            <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">

                <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
                    Student Register
                </h1>

                <form onSubmit={(e) => {
                    e.preventDefault();
                    onSubmit();
                }} className="flex flex-col gap-4">

                    <input
                        type="text"
                        placeholder="Enter Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="border p-3 rounded-lg"
                        required
                    />

                    <input
                        type="email"
                        placeholder="Enter Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="border p-3 rounded-lg"
                        required
                    />

                    <input
                        type="password"
                        placeholder="Enter Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="border p-3 rounded-lg"
                        required
                    />

                    <button
                        type="submit"
                        className="bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700"
                    >
                        Register
                    </button>

                </form>

                <p className="text-center mt-4">
                    Already have an account?
                    <button
                        onClick={() => navigate("/student/login")}
                        className="text-blue-600 ml-2 font-semibold"
                    >
                        Login
                    </button>
                </p>

            </div>
        </div>
    );
}

export default StudentRegister;
