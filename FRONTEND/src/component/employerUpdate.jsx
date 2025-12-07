import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EditJob() {
  const { jobId } = useParams();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [jobType, setJobType] = useState("full-time");
  const [user, setUser] = useState(null); // 👈 add this

  const navigate = useNavigate();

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
        setTitle(data.title);
        setDescription(data.description);
        setLocation(data.location);
        setJobType(data.jobType);
      } catch (err) {
        console.log(err);
      }
    };
    fetchJob();
  }, [jobId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`http://localhost:1000/api/job/${jobId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description, location, jobType }),
      });

      if (res.ok) {
        navigate("/employer");
      } else {
        console.log("Error updating job");
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold text-gray-800 dark:text-gray-200 mb-8">
        Edit Job
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-gray-100 dark:bg-gray-800 p-8 rounded-3xl shadow-lg border border-gray-300 dark:border-gray-700 transition-all"
      >
        {/* Inputs */}
        <div className="mb-4">
          <label className="block text-gray-700 dark:text-gray-200 mb-1 font-medium">
            Job Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-gray-500 transition-all"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 dark:text-gray-200 mb-1 font-medium">
            Location
          </label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-gray-500 transition-all"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 dark:text-gray-200 mb-1 font-medium">
            Job Type
          </label>
          <select
            value={jobType}
            onChange={(e) => setJobType(e.target.value)}
            className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-gray-500 transition-all"
          >
            <option>full-time</option>
            <option>part-time</option>
          </select>
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 dark:text-gray-200 mb-1 font-medium">
            Job Description
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-gray-500 transition-all"
            rows={6}
            required
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full py-3 bg-gray-600 text-gray-100 rounded-xl shadow hover:bg-gray-700 transition-all"
        >
          Update Job
        </button>
      </form>
    </div>
  );
}

export default EditJob;
