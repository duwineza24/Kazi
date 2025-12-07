import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Register from "./component/register";
import Login from "./component/login";
import Head from "./component/head";
import Home from "./component/home";
import JobDetails from "./component/jobDetail";
import EmployerDashboard from "./component/employerDashboard";
import CreateJob from "./component/create_job";
import EditJob from "./component/employerUpdate";
import User from "./component/applicant";
import AllApplications from "./component/AllApplication";
import JobApplications from "./component/employerApplications";
import UserApplications from "./component/userApplications";
import ApplyForm from "./component/applyForm";
import { FaSun, FaMoon } from "react-icons/fa";

function App() {
  const [dark, setDark] = useState(false);

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        dark ? "bg-black text-white" : "bg-white text-black"
      }`}
    >
      <header
        className={`w-full grid grid-cols-[95%_3%] items-center px-6 py-4 shadow ${
          dark ? "bg-gray-900" : "bg-white"
        }`}
      >
        <Head />

        <button
          className="p-2 rounded-full border border-gray-400 hover:border-blue-500 transition-all"
          onClick={() => setDark(!dark)}
        >
          {dark ? <FaSun size={20} /> : <FaMoon size={20} />}
        </button>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/job/:jobId" element={<JobDetails />} />
        <Route path="/employer" element={<EmployerDashboard />} />
        <Route path="/employer/create_job" element={<CreateJob />} />
        <Route path="/employer/edit-job/:jobId" element={<EditJob />} />
        <Route path="/user" element={<User />} />
        <Route path="/user/applications" element={<AllApplications />} />
        <Route path="/employer/job/:jobId" element={<JobApplications />} />
        <Route path="/user/my-applications" element={<UserApplications />} />

        <Route path="/apply/:jobId" element={<ApplyForm />} />
      </Routes>
    </div>
  );
}

export default App;
