import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function UserApplications() {
  const [applications, setApplications] = useState([]);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) return;

    const fetchApplications = async () => {
      try {
        const res = await fetch("http://localhost:1000/api/applications/my", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        setApplications(data);
        console.log(data);
      } catch (err) {
        console.error("Error fetching applications:", err);
      }
    };

    fetchApplications();
  }, [token]);

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">My Applications</h1>

      {applications.length === 0 ? (
        <>
          <p className="text-gray-600">You have not applied to any jobs yet.</p>
          <button
            onClick={() => navigate("/user")}
            className="w-[130px] py-3 mt-4 border border-gray-400 rounded hover:bg-gray-200"
          >
            Back to Jobs
          </button>
        </>
      ) : (
        <div className="space-y-6">
          {applications.map((app) => (
            <div key={app._id} className="border p-5 rounded-xl shadow">
              <h2 className="text-xl font-semibold">
                {app.jobId?.title || "Job Deleted"}
              </h2>
              <p>Location: {app.jobId?.location}</p>
              <p>Status: {app.status}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default UserApplications;
