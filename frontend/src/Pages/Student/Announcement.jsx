
import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import API from "../../api";

function Announcement() {

    const location = useLocation();

    const { department, year, section } = location.state || {};

    const [announcements, setAnnouncements] = useState([]);

    async function getAnnouncements() {

        try {

            const response = await API.get("/api/announcements/get", {
                params: {
                    department: department,
                    year: year,
                    section: section
                }
            });

            if (response.data.success) {
                setAnnouncements(response.data.data);
            } else {
                alert(response.data.message);
            }

        } catch (error) {
            console.log(error);
        }

    }

    useEffect(() => {
        if (department && year && section) {
            getAnnouncements();
        }
    }, [department, year, section]);

    return (
        <div className="min-h-screen bg-white p-10">

            <h1 className="text-3xl font-bold text-blue-700">
                Student Announcements
            </h1>

            <h2 className="text-2xl font-bold mt-8 mb-5">
                Latest Announcements
            </h2>

            {announcements.length === 0 ? (

                <p>No announcements available</p>

            ) : (

                announcements.map((item) => (

                    <div key={item._id} className="bg-sky-100 p-5 rounded-xl mb-5">

                        <h3 className="text-xl font-bold">
                            {item.title}
                        </h3>

                        <p className="mt-3">
                            {item.description}
                        </p>

                    </div>

                ))

            )}

        </div>
    );
}

export default Announcement;
