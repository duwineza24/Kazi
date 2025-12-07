import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function JobApplications() {
  const { jobId } = useParams();
  const [applications, setApplications] = useState([]);
  const navigate = useNavigate();
  const fetchApplications = async () => {
    try {
      const res = await fetch(
        `http://localhost:1000/api/applications/employer/job/applications/${jobId}`
      );

      const data = await res.json();
      setApplications(data);
    } catch (err) {
      console.error("Error fetching applications:", err);
    }
  };

  const handleUpdateStatus = async (appId, status) => {
    const reply = prompt("Optional reply to the applicant:");

    try {
      const res = await fetch(
        `http://localhost:1000/api/applications/update/${appId}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status, reply }),
        }
      );

      const data = await res.json();
      alert(data.message);

      fetchApplications();
    } catch (err) {
      console.error("Error updating status:", err);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, [jobId]);

  return (
    <div className="max-w-5xl mx-auto py-10 px-6">
      <h1 className="text-3xl font-bold mb-8">Applications for This Job</h1>
      <button
        onClick={() => navigate("/employer")}
        className="flex-1 py-1.5 px-3 bg-gray-500 text-gray-100 text-sm rounded-lg shadow hover:scale-105 transition-all mb-5"
      >
        Back to Job
      </button>
      {applications.length === 0 ? (
        <p className="text-gray-600">No applications yet.</p>
      ) : (
        <div className="space-y-6">
          {applications.map((app) => (
            <div
              key={app._id}
              className=" p-6 rounded-2xl shadow-md border border-gray-200"
            >
              <h2 className="text-xl font-semibold">{app.applicantId?.name}</h2>
              <p>
                <strong>Email:</strong> {app.applicantId?.email}
              </p>
              <p>
                <strong>Message:</strong> {app.message}
              </p>
              <p>
                <strong>Status:</strong> {app.status}
              </p>
              {app.reply && (
                <p>
                  <strong>Reply:</strong> {app.reply}
                </p>
              )}

              <div className="flex gap-3 mt-4">
                <button
                  onClick={() => handleUpdateStatus(app._id, "accepted")}
                  className="px-4 py-2 bg-green-600 text-white rounded"
                >
                  Accept
                </button>

                <button
                  onClick={() => handleUpdateStatus(app._id, "rejected")}
                  className="px-4 py-2 bg-red-600 text-white rounded"
                >
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default JobApplications;
