import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);

  const fetchJob = async () => {
    try {
      const res = await fetch("http://localhost:1000/api/job");
      const data = await res.json();
      setJobs(data);
    } catch (err) {
      console.log("Error fetching jobs:", err);
    }
  };

  useEffect(() => {
    fetchJob();
  }, []);

  return (
    <div className="px-6 py-10">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-bold mb-3 ">Find Your Dream Job</h2>

        <p className="text-lg ">
          Explore exciting career opportunities and connect with top employers.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {jobs.map((job) => (
          <div
            key={job._id}
            className="p-6 bg-slate-100 rounded-xl border  shadow-sm hover:shadow-md transition-all"
          >
            <h2 className="text-xl font-semibold text-slate-800 mb-2">
              {job.title}
            </h2>

            <p className="text-slate-600 mb-2">{job.description}</p>

            <div className="flex justify-between text-sm text-slate-500 mt-4">
              <span> {job.location}</span>
              <span> {job.jobType}</span>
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

export default Home;
