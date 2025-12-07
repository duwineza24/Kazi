import { React, useState } from "react";
import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:1000/api/user", {
        method: "post",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, role }),
      });
      if (res.ok) {
        const data = await res.json();
        setName("");
        setEmail("");
        setPassword("");
        setRole("");
        navigate("/login");
      } else {
        console.log("Server error:", res.status);
      }
    } catch (err) {
      console.log("Error:", err);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <div className="min-h-screen flex items-center justify-center ">
          <div className="w-full max-w-md bg-white/30 backdrop-blur-md border  p-8 rounded-2xl shadow-md">
            <h2 className="text-2xl font-bold  text-center mb-6">
              Create Account
            </h2>

            <div className="relative mb-4">
              <FaUser className="absolute left-3 top-1/2 transform -translate-y-1/2 " />
              <input
                className="w-full pl-10 p-2 bg-white/50  placeholder-gray-500
                    border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name"
              />
            </div>

            <div className="relative mb-4">
              <FaEnvelope className="absolute left-3 top-1/2 transform -translate-y-1/2 " />
              <input
                className="w-full pl-10 p-2 bg-white/50  placeholder-gray-500
                    border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
              />
            </div>

            <div className="relative mb-4">
              <FaLock className="absolute left-3 top-1/2 transform -translate-y-1/2 " />
              <input
                className="w-full pl-10 p-2 bg-white/50  placeholder-gray-500
                    border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
              />
            </div>

            <div className="flex items-center gap-6 mb-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="role"
                  value="employer"
                  checked={role === "employer"}
                  onChange={(e) => setRole(e.target.value)}
                  className="accent-gray-500 scale-125"
                />
                Employer
              </label>

              <label className="flex items-center gap-2  cursor-pointer">
                <input
                  type="radio"
                  name="role"
                  value="applicant"
                  checked={role === "applicant"}
                  onChange={(e) => setRole(e.target.value)}
                  className="accent-gray-500 scale-125"
                />
                Applicant
              </label>
            </div>

            <button
              type="submit"
              className="w-full py-3 text-lg font-semibold text-white
                   bg-gray-700 rounded-lg shadow hover:bg-gray-800
                   transition-all duration-300"
            >
              Register
            </button>

            <p className="text-center mt-4 text-sm">
              Already have an account?
              <span
                onClick={() => navigate("/login")}
                className=" font-medium cursor-pointer hover:underline ml-1"
              >
                Login
              </span>
            </p>
          </div>
        </div>
      </form>
    </>
  );
}
export default Register;
