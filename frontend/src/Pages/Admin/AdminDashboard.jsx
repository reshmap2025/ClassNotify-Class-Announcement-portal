
import { useNavigate } from "react-router-dom";

function AdminDashboard() {

    const navigate = useNavigate();

    const admin = JSON.parse(localStorage.getItem("adminUser"));
    const password = sessionStorage.getItem("adminPassword");

    function showDetails() {
        console.log(admin.name);
        console.log(admin.email);
        console.log(password);
    }

    return (
        <div className="min-h-screen bg-white p-10">

            <p
                onClick={showDetails}
                className="text-2xl font-semibold cursor-pointer"
            >
                {admin.name}
            </p>

            <p className="text-2xl mt-3">
                {password}
            </p>

        </div>
    );
}

export default AdminDashboard;
