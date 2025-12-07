import { useEffect, useState } from "react";

function AllApplications() {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const res = await fetch("http://localhost:1000/api/applications");
        const data = await res.json();
        setApplications(data.applications);
      } catch (err) {
        console.error(err);
      }
    };

    fetchApplications();
  }, []);

  return (
    <div className="min-h-screen  py-10 px-6">
      <h1 className="text-4xl font-bold  mb-8 text-center">All Applications</h1>

      <div className="max-w-5xl mx-auto space-y-6">
        {applications.length === 0 ? (
          <div className="text-center text-gray-600 text-lg">
            No applications found.
          </div>
        ) : (
          applications.map((app) => (
            <div
              key={app._id}
              className="bg-white shadow-md rounded-2xl p-6 border border-gray-200 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex justify-between items-center mb-3">
                <h2 className="text-2xl font-semibold text-gray-900">
                  {app.jobId?.title || "Unknown Job"}
                </h2>

                <span
                  className={`px-4 py-1 rounded-full text-sm font-medium
                    ${
                      app.status === "pending"
                        ? "bg-yellow-100 text-yellow-700"
                        : app.status === "accepted"
                        ? "bg-green-100 text-green-700"
                        : app.status === "rejected"
                        ? "bg-red-100 text-red-700"
                        : "bg-blue-100 text-blue-700"
                    }
                  `}
                >
                  {app.status}
                </span>
              </div>

              <p className="text-gray-700 mb-2">
                <strong className="text-gray-900">Applicant:</strong>{" "}
                {app.applicantId?.name || "Unknown User"}
              </p>

              <p className="text-gray-700 mb-2">
                <strong className="text-gray-900">Message:</strong>{" "}
                {app.message}
              </p>

              <div className="mt-4 pt-4 border-t border-gray-200">
                <button className="px-5 py-2 bg-gray-800 text-white rounded-lg text-sm hover:bg-gray-700 transition-all">
                  View Details
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default AllApplications;
