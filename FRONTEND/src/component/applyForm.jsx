import { useEffect, useState } from "react";

export default function ApplyForm({ jobId, applicantId }) {
  const [message, setMessage] = useState("");
  const [resume, setResume] = useState("");
  const [loading, setLoading] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const token = localStorage.getItem("token");
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("http://localhost:1000/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobId, applicantId, message, resume }),
      });

      const data = await res.json();
      setLoading(false);
      setMessage("");
      setResume("");
      alert(data.message);
    } catch (err) {
      console.error(err);
      setLoading(false);
      alert("Something went wrong!");
    }
  };
  const checkApplication = async (e) => {
    try {
      const res = await fetch("http://localhost:1000/api/applications/my", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      // setApplications(data);
      setIsDone(data.some((app) => app.jobId._id === jobId));
      console.log(data);
      console.log(isDone);
    } catch (err) {
      console.error("Error fetching applications:", err);
    }
  };
  useEffect(() => {
    checkApplication();
  }, [isDone]);
  return (
    <>
      {isDone ? (
        <h1>Done with this application</h1>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-lg mx-auto mt-6 bg-gray-50 p-6 rounded-xl shadow border border-gray-200"
        >
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Apply for this Job
          </h2>

          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write something about why you want this job..."
            className="w-full p-3 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-gray-500"
            rows={4}
          ></textarea>

          <textarea
            value={resume}
            onChange={(e) => setResume(e.target.value)}
            placeholder="Paste Your Resume Here..."
            className="w-full p-3 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-gray-500"
            rows={4}
          ></textarea>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition"
          >
            {loading ? "Submitting..." : "Submit Application"}
          </button>
        </form>
      )}
    </>
  );
}
