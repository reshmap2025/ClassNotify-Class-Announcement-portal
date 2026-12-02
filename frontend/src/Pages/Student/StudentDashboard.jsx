
import React from "react";

function StudentDashboard() {

    const student = JSON.parse(localStorage.getItem("studentUser"));
    const password = sessionStorage.getItem("studentPassword");

    function showDetails() {

        console.log(student.name);
        console.log(student.email);
        console.log(password);

    }

    return (
        <div className="min-h-screen bg-white p-10">

            <p
                onClick={showDetails}
                className="text-2xl font-semibold cursor-pointer"
            >
                {student.name}
            </p>

            <p className="text-2xl mt-3">
                {password}
            </p>

        </div>
    );
}

export default StudentDashboard;
