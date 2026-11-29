
import { useNavigate } from "react-router-dom";

function StudentLogin() {

    const navigate = useNavigate();

    function onSubmit(e) {
        e.preventDefault();
        navigate("/student/dashboard");
    }

    return (
        <div className="min-h-screen bg-sky-400 flex items-center justify-center p-4">

            <form
                onSubmit={onSubmit}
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
                        required
                        className="w-full p-4 rounded-xl border-2 border-sky-300 outline-none focus:border-blue-600"
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-lg font-semibold text-gray-700">
                        Password
                    </label>

                    <input
                        type="password"
                        placeholder="Enter your password"
                        required
                        className="w-full p-4 rounded-xl border-2 border-sky-300 outline-none focus:border-blue-600"
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white p-4 rounded-full font-bold hover:bg-blue-700 transition duration-300"
                >
                    Login
                </button>

            </form>
        </div>
    );
}

export default StudentLogin;
