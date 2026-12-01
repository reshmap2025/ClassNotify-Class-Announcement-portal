
import { useNavigate } from "react-router-dom";

function StudentRegister() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-sky-100 flex items-center justify-center p-4">

            <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">

                <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
                    Student Register
                </h1>

                <form className="flex flex-col gap-4">

                    <input
                        type="text"
                        placeholder="Enter Name"
                        className="border p-3 rounded-lg"
                    />

                    <input
                        type="email"
                        placeholder="Enter Email"
                        className="border p-3 rounded-lg"
                    />

                    <input
                        type="password"
                        placeholder="Enter Password"
                        className="border p-3 rounded-lg"
                    />

                    <button
                        type="button"
                        onClick={() => navigate("/student/login")}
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
