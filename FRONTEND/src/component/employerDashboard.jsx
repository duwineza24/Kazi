import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function EmployerDashboard() {
  const [jobs, setJobs] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const token = localStorage.getItem("token");

    if (!storedUser || !token) {
      navigate("/login");
      return;
    }

    const parsedUser = JSON.parse(storedUser);

    if (parsedUser.role !== "employer") {
      alert("Only employers can access this page!");
      navigate("/");
      return;
    }

    // Fetch only jobs for this employer
    fetchJobs(parsedUser._id);
  }, [navigate]);

  const fetchJobs = async (employerId) => {
    try {
      const res = await fetch(
        `http://localhost:1000/api/job?employerId=${employerId}`
      );
      const data = await res.json();
      setJobs(data);
    } catch (err) {
      console.log("Error fetching jobs:", err);
    }
  };

  const deleteJob = async (jobId) => {
    if (!window.confirm("Are you sure you want to delete this job?")) return;

    try {
      await fetch(`http://localhost:1000/api/job/${jobId}`, {
        method: "DELETE",
      });
      setJobs(jobs.filter((job) => job._id !== jobId));
    } catch (err) {
      console.log(err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-4xl font-bold dark:text-gray-200">
          My Job Postings
        </h1>
        <div className="flex space-x-4">
          <button
            onClick={() => navigate("/employer/create_job")}
            className="px-6 py-3 bg-gray-600 text-gray-100 rounded-xl shadow hover:scale-105 transition-all"
          >
            + Create Job
          </button>
          <button
            onClick={handleLogout}
            className="px-6 py-3 bg-gray-500 text-gray-100 rounded-xl shadow hover:scale-105 transition-all"
          >
            Logout
          </button>
        </div>
      </div>

      {jobs.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400">No jobs posted yet.</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {jobs.map((job) => (
            <div
              key={job._id}
              className="p-6 bg-gray-100 dark:bg-gray-800 rounded-3xl shadow-lg border border-gray-300 dark:border-gray-700 transition-all hover:shadow-xl"
            >
              <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-2">
                {job.title}
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-2">
                {job.location} • {job.jobType}
              </p>

              <div className="flex justify-between mt-4 space-x-2">
                <button
                  onClick={() => navigate(`/employer/job/${job._id}`)}
                  className="px-6 py-2 bg-gray-700 text-white rounded hover:bg-gray-800 transition"
                >
                  View Applications
                </button>

                <button
                  onClick={() => navigate(`/employer/edit-job/${job._id}`)}
                  className="flex-1 py-1.5 px-3 bg-gray-500 text-gray-100 text-sm rounded-lg shadow hover:scale-105 transition-all"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteJob(job._id)}
                  className="px-4 py-2 bg-gray-400 text-gray-100 rounded hover:bg-gray-500 transition"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default EmployerDashboard;
