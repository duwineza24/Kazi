import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function CreateJob() {
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [jobType, setJobType] = useState("full-time");
  const [description, setDescription] = useState("");
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:1000/api/job", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title,
          description,
          location,
          jobType,
        }),
      });

      if (res.ok) {
        navigate("/employer");
      } else {
        console.log("Error creating job");
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold justify-center dark:text-white mb-8">
        Create New Job
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-slate-50 dark:bg-slate-800 p-8 rounded-3xl shadow-lg border border-slate-200 dark:border-slate-700 transition-all"
      >
        <div className="mb-4">
          <label className="block text-slate-700 dark:text-slate-200 mb-1 font-medium">
            Job Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-slate-500 transition-all"
            placeholder="Frontend Developer"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-slate-700 dark:text-slate-200 mb-1 font-medium">
            Location
          </label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-slate-500 transition-all"
            placeholder="City, Country"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-slate-700 dark:text-slate-200 mb-1 font-medium">
            Job Type
          </label>
          <select
            value={jobType}
            onChange={(e) => setJobType(e.target.value)}
            className="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-slate-500 transition-all"
          >
            <option>full-time</option>
            <option>part-time</option>
          </select>
        </div>

        <div className="mb-6">
          <label className="block text-slate-700 dark:text-slate-200 mb-1 font-medium">
            Job Description
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-slate-500 transition-all"
            placeholder="Describe the role, responsibilities, and requirements..."
            rows={6}
            required
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full py-3 bg-gradient-to-r from-slate-800 to-slate-600 dark:from-gray-700 dark:to-gray-600 text-white font-bold rounded-xl shadow-lg hover:scale-105 hover:shadow-2xl transition-all"
        >
          Post Job
        </button>
      </form>
    </div>
  );
}

export default CreateJob;
