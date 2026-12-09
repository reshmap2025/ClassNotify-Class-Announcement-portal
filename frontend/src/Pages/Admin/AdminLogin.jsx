import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { adminloginschema } from "../../components/formschema/AdminLoginschema";
import { useNavigate } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5001";

function AdminLogin() {

    const navigate = useNavigate();

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(adminloginschema)
    });

    async function onSubmit(data) {

        try {

            const response = await fetch(`${API_URL}/api/users/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            });

            const result = await response.json();

            if (result.success) {

                if (result.user.role !== "admin") {
                    alert("Admin account only");
                    return;
                }

                localStorage.setItem("adminUser", JSON.stringify(result.user));
                sessionStorage.setItem("adminPassword", data.password);

                alert("Login successful");
                navigate("/admin/dashboard");

            } else {
                alert(result.message);
            }

        } catch (error) {
            console.log(error);
            alert("Server connection failed");
        }
    }

    return (
        <div className="min-h-screen bg-sky-400 flex items-center justify-center p-4">

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="bg-sky-100 p-10 rounded-2xl shadow-2xl w-full max-w-md flex flex-col gap-5"
            >

                <h1 className="text-3xl font-bold text-center text-blue-700">
                    Admin Login
                </h1>

                <div className="flex flex-col gap-2">
                    <label className="text-lg font-semibold text-gray-700">
                        Email
                    </label>

                    <input
                        type="email"
                        placeholder="Enter your email"
                        {...register("email")}
                        className="w-full p-4 rounded-xl border-2 border-sky-300 outline-none focus:border-green-600"
                    />

                    <p className="text-red-600 text-sm">
                        {errors.email?.message}
                    </p>
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-lg font-semibold text-gray-700">
                        Password
                    </label>

                    <input
                        type="password"
                        placeholder="Enter your password"
                        {...register("password")}
                        className="w-full p-4 rounded-xl border-2 border-sky-300 outline-none focus:border-blue-600"
                    />

                    <p className="text-red-600 text-sm">
                        {errors.password?.message}
                    </p>
                </div>

                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white p-4 rounded-full font-bold hover:bg-blue-700 transition duration-300"
                >
                    Login
                </button>

                <p className="text-center text-gray-700">
                    Don't have an account?

                    <span
                        onClick={() => navigate("/admin/register")}
                        className="text-blue-700 font-bold cursor-pointer ml-1"
                    >
                        Register
                    </span>
                </p>

            </form>
        </div>
    );
}

export default AdminLogin;
