import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function User() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const token = localStorage.getItem("token");

    if (!storedUser || !token) {
      navigate("/login");
      return;
    }

    setUser(JSON.parse(storedUser));
  }, [navigate]);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await fetch("http://localhost:1000/api/job");
        const data = await res.json();
        setJobs(data);
      } catch (err) {
        console.log("Error fetching jobs:", err);
      }
    };

    fetchJobs();
  }, []);

  if (!user) return null;

  return (
    <div className="px-6 py-10">
      <header className="flex justify-between items-center mb-10">
        <h2 className="text-2xl font-bold">Welcome, {user.name}!</h2>

        <div className="flex gap-4">
          <button
            onClick={() => navigate("/user/my-applications")}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
          >
            My Applications
          </button>

          <button
            onClick={() => {
              localStorage.removeItem("token");
              localStorage.removeItem("user");
              navigate("/login");
            }}
            className="px-4 py-2 bg-gray-700 text-white rounded hover:bg-gray-800 transition"
          >
            Logout
          </button>
        </div>
      </header>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {jobs.map((job) => (
          <div
            key={job._id}
            className="p-6 bg-slate-100 rounded-xl border shadow-sm hover:shadow-md transition-all"
          >
            <h2 className="text-xl font-semibold text-slate-800 mb-2">
              {job.title}
            </h2>
            <p className="text-slate-600 mb-2">{job.description}</p>
            <div className="flex justify-between text-sm text-slate-500 mt-4">
              <span>{job.location}</span>
              <span>{job.jobType}</span>
            </div>
            <button
              onClick={() => navigate(`/job/${job._id}`)}
              className="mt-4 w-full py-2 rounded-lg border border-slate-400 text-slate-700 hover:bg-slate-200 transition-all"
            >
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default User;
