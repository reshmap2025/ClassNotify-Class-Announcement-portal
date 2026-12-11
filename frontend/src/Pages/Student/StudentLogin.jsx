
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useNavigate } from "react-router-dom";
import API from "../../api";

const loginschema = z.object({
    email: z.string().email("Enter valid email"),
    password: z.string().min(6, "Password must contain at least 6 characters")
});

function StudentLogin() {

    const navigate = useNavigate();

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(loginschema)
    });

    async function onSubmit1(data) {

        try {

            const response = await API.post("/api/users/login", data);

            if (response.data.success === true) {

                if (response.data.user.role !== "student") {
                    alert("Student account only allowed");
                    return;
                }

                localStorage.setItem("studentUser", JSON.stringify(response.data.user));
                sessionStorage.setItem("studentPassword", data.password);

                alert("Login success");
                navigate("/student/dashboard");

            } else {
                alert(response.data.message);
            }

        } catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Server connection failed");
        }
    }

    return (
        <div className="min-h-screen bg-sky-400 flex items-center justify-center p-4">

            <form
                onSubmit={handleSubmit(onSubmit1)}
                className="bg-sky-100 p-10 rounded-2xl shadow-2xl w-full max-w-md flex flex-col gap-5"
            >

                <h1 className="text-3xl font-bold text-center text-blue-700">
                    Student Login
                </h1>

                <div className="flex flex-col gap-2">
                    <label className="text-lg font-semibold text-gray-700">
                        Email
                    </label>

                    <input
                        type="email"
                        placeholder="Enter your email"
                        {...register("email")}
                        className="w-full p-4 rounded-xl border-2 border-sky-300 outline-none focus:border-blue-600"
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
                    className="w-full bg-green-600 text-white p-4 rounded-full font-bold hover:bg-green-700 transition duration-300"
                >
                    Login
                </button>

            </form>
        </div>
    );
}

export default StudentLogin;
