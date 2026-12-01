
import { useEffect, useState } from "react";
import API from "../../api";

function StudentDashboard() {

    const [announcements, setAnnouncements] = useState([]);
    const [loading, setLoading] = useState(true);

    const student = JSON.parse(localStorage.getItem("student"));

    const getAnnouncements = async () => {
        try {

            if (!student) {
                console.log("Student details not found");
                setLoading(false);
                return;
            }

            const response = await API.get("/api/announcements/get", {
                params: {
                    department: student.department,
                    year: student.year,
                    section: student.section
                }
            });

            if (response.data.success === true) {
                setAnnouncements(response.data.data);
            }

        } catch (error) {
            console.log(error.response?.data || error.message);

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getAnnouncements();
    }, []);

    return (
        <div className="min-h-screen bg-sky-50 p-8">

            <h1 className="text-3xl font-bold text-blue-700 mb-6">
                Student Dashboard
            </h1>

            <div className="bg-white p-5 rounded-xl shadow mb-6">
                <h2 className="text-xl font-bold text-gray-700">
                    Welcome, {student?.name || "Student"}
                </h2>

                <p className="text-gray-600 mt-2">
                    {student?.department} | Year {student?.year} | Section {student?.section}
                </p>
            </div>

            <h2 className="text-2xl font-semibold mb-4">
                Latest Announcements
            </h2>

            {loading ? (
                <p className="text-gray-600">Loading announcements...</p>
            ) : announcements.length === 0 ? (
                <p className="text-gray-600">
                    No announcements available for your class.
                </p>
            ) : (
                <div className="grid gap-4">

                    {announcements.map((item) => (
                        <div
                            key={item._id}
                            className="bg-white p-5 rounded-xl shadow"
                        >

                            <h3 className="text-xl font-bold text-blue-700">
                                {item.title}
                            </h3>

                            <p className="mt-2 text-gray-700">
                                {item.description}
                            </p>

                            <p className="text-sm text-gray-500 mt-3">
                                {item.department} | Year {item.year} | Section {item.section}
                            </p>

                            <p className="text-xs text-gray-400 mt-2">
                                {new Date(item.createdAt).toLocaleDateString()}
                            </p>

                        </div>
                    ))}

                </div>
            )}

        </div>
    );
}

export default StudentDashboard;
