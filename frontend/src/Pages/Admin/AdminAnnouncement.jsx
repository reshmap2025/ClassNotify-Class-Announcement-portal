
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../../api";

function AdminAnnouncement() {

    const location = useLocation();
    const navigate = useNavigate();

    const { department, year, section } = location.state || {};

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    async function handleSubmit() {

        if (!department || !year || !section) {
            alert("Please select Department, Year and Section");
            navigate("/admin/dashboard");
            return;
        }

        if (!title || !description) {
            alert("Please enter all fields");
            return;
        }

        try {

            const admin = JSON.parse(localStorage.getItem("adminUser"));

            if (!admin || !admin._id) {
                alert("Please login again");
                navigate("/admin/login");
                return;
            }

            const response = await API.post("/api/announcements/create", {
                title,
                description,
                department,
                year,
                section,
                postedBy: admin._id
            });

            if (response.data.success) {

                alert("Announcement published successfully");

                setTitle("");
                setDescription("");

            } else {
                alert(response.data.message);
            }

        } catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Unable to publish announcement");
        }

    }

    return (
        <div className="min-h-screen bg-sky-100 flex items-center justify-center p-4">

            <div className="bg-white p-10 rounded-2xl shadow-xl w-full max-w-lg">

                <h1 className="text-3xl font-bold text-center text-blue-700 mb-8">
                    Create Announcement
                </h1>

                <div className="flex flex-col gap-2 mb-5">

                    <label className="font-semibold">
                        Title
                    </label>

                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Enter announcement title"
                        className="p-3 border rounded-lg"
                    />

                </div>

                <div className="flex flex-col gap-2 mb-8">

                    <label className="font-semibold">
                        Description
                    </label>

                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Enter announcement description"
                        rows="5"
                        className="p-3 border rounded-lg resize-none"
                    />

                </div>

                <button
                    onClick={handleSubmit}
                    className="w-full bg-blue-600 text-white p-3 rounded-full font-bold hover:bg-blue-700"
                >
                    Publish Announcement
                </button>

            </div>

        </div>
    );
}

export default AdminAnnouncement;
