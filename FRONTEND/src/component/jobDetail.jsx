import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ApplyForm from "./applyForm";

function JobDetails() {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [user, setUser] = useState(null);
  const [showForm, setShowForm] = useState(false);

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
    const fetchJob = async () => {
      try {
        const res = await fetch(`http://localhost:1000/api/job/${jobId}`);
        const data = await res.json();
        setJob(data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchJob();
  }, [jobId]);

  if (!user || !job)
    return <p className="text-center mt-20 text-gray-500">Loading...</p>;

  return (
    <div className="max-w-7xl text-slate-700 mx-auto px-6 py-12 grid lg:grid-cols-3 gap-10">
      <div className="lg:col-span-2 bg-gray-50 dark:bg-gray-800 p-10 rounded-3xl shadow-xl border border-gray-200 dark:border-gray-700 transition-all">
        <h1 className="text-5xl font-extrabold text-gray-900 dark:text-white mb-4">
          {job.title}
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
          {job.company || "Top Company"} • {job.location} • {job.jobType}
        </p>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
          {job.description}
        </p>
      </div>

      <div className="bg-gray-50 dark:bg-gray-800 p-8 rounded-3xl shadow-xl border border-gray-200 dark:border-gray-700 flex flex-col justify-between transition-all">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Apply for this Job
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Submit your application and get noticed by the employer.
          </p>
        </div>

        {!showForm ? (
          <button
            onClick={() => setShowForm(true)}
            className="w-full py-3 bg-gray-800 text-white font-bold rounded-xl shadow-lg hover:scale-105 transition-all duration-300"
          >
            Apply Now
          </button>
        ) : (
          <ApplyForm jobId={job._id} applicantId={user._id || user.id} />
        )}

        <button
          onClick={() => navigate("/user")}
          className="w-full py-3 mt-4 border border-gray-400 text-gray-800 dark:text-gray-200 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-300"
        >
          Back to Jobs
        </button>
      </div>
    </div>
  );
}

export default JobDetails;
