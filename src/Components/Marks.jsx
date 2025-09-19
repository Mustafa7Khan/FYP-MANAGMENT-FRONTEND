import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaUserGraduate, FaFileAlt, FaClipboardList } from "react-icons/fa";
import ThesisUpload from "./ThesisUpload";

export default function Marks() {
  const [group, setGroup] = useState(null);
  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const url = "http://fyp-managment-backend.vercel.app"; 

  useEffect(() => {
    const fetchMemberDetails = async () => {
      const email = localStorage.getItem("email");
      if (!email) {
        setError("No email found. Please login first.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(`${url}/api/auth/group/${email}`);
        const data = await response.json();

        if (response.ok) {
          setGroup(data.group);
          setMember(data.member);
          setError("");
        } else {
          setError(data.message || "Failed to fetch details");
        }
      } catch (err) {
        setError("Server error. Please try again later.");
      }
      setLoading(false);
    };

    fetchMemberDetails();
  }, []);

  if (loading)
    return <p className="text-center mt-5 fs-5">Loading details...</p>;
  if (error)
    return <p className="text-danger text-center mt-5 fs-5">{error}</p>;
  if (!group || !member)
    return <p className="text-center mt-5 fs-5">No details found.</p>;

  const marksData = [
    { label: "Proposal", ...member.proposal },
    { label: "Month 1", ...member.month1 },
    { label: "Month 2", ...member.month2 },
    { label: "Month 3", ...member.month3 },
    { label: "Month 4", ...member.month4 },
    { label: "First Internal Viva", ...member.firstInternalViva },
    { label: "Progress Report", ...member.progressReport },
    { label: "Team Collaboration", ...member.teamCollaboration },
       { label: "Month 5", ...member.month5 },
    { label: "Month 6", ...member.month6 },
    { label: "Similarity Report", ...member.similarityReport },
    { label: "Thesis", ...member.thesis },
    { label: "Second Internal Viva", ...member.secondInternalViva },
  
    { label: "External Viva", ...member.externalViva },
  ];

  return (
    <>
      <div className="container my-5 main-container">
        <div className="card shadow-lg rounded-4 p-5 bg-white main-card">
          <h2 className="text-center text-primary fw-bold mb-4 heading">
            <FaClipboardList className="me-2" />
          {member.name}
          </h2>
       {/* Group Info */}
          <table className="table table-bordered shadow-sm bg-light rounded-4 mb-5 group-table">
            <tbody>
              <tr><th className="bg-light">Group Name</th><td className="bg-light">{group.fypGroupName}</td></tr>
              <tr><th className="bg-light">Program</th><td className="bg-light">{group.program}</td></tr>
              <tr><th className="bg-light">Project Title</th><td className="bg-light">{group.fypTitle}</td></tr>
              <tr><th className="bg-light">Category</th><td className="bg-light">{group.fypCategory}</td></tr>
              <tr><th className="bg-light">Supervisor</th><td className="bg-light">{group.supervisor}</td></tr>
              <tr><th className="bg-light">External Examiner</th><td className="bg-light">{group.externalExaminer}</td></tr>
            </tbody>
          </table>
          {/* Member Info */}

          <div className="card mb-4 border-0 shadow-sm rounded-4 bg-light member-card">
            <div className="card-body">
              <h5 className="card-title text-dark fw-bold d-flex align-items-center">
                <FaUserGraduate className="me-2" />
                {member.name}
              </h5>
              <p className="mb-1"><strong>Roll:</strong> {member.roll}</p>
              <p className="mb-1"><strong>Email:</strong> {member.email}</p>
              <p className="mb-0"><strong>Phone:</strong> {member.phone}</p>
            </div>
          </div>

   

          {/* Marks Table */}
          <h4 className="text-primary fw-semibold mb-3 section-heading">
            <FaClipboardList className="me-2" /> Assessment Marks
          </h4>
          <div className="table-responsive mb-5">
            <table className="table table-bordered shadow-sm rounded-4 text-center bg-light marks-table">
              <thead className="table-primary">
                <tr>
                  <th>Assessment</th>
                  <th>Marks</th>
                  <th>Feedback</th>
                </tr>
              </thead>
              <tbody>
                {marksData.map(({ label, marks, feedback }) => (
                  <tr key={label}>
                    <td>{label}</td>
                    <td className="fw-bold">{marks ?? 0}</td>
                    <td>{feedback || "No feedback"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Documents */}
          <h4 className="text-primary fw-semibold mb-3 section-heading">
            <FaFileAlt className="me-2" /> Project Documents
          </h4>
          <ul className="list-unstyled fs-5 documents-list">
            <li>
              <a href={group.proposalUrl} target="_blank" rel="noopener noreferrer">
                📄 View Proposal
              </a>
            </li>
            <li>
              <a href={group.thesisUrl} target="_blank" rel="noopener noreferrer">
                📄 View Thesis
              </a>
            </li>
            <li>
              <a href={group.similarityReportUrl} target="_blank" rel="noopener noreferrer">
                📄 View Similarity Report
              </a>
            </li>
            <li>
              <a href={group.projectCodeUrl} target="_blank" rel="noopener noreferrer">
                📄 View Project Code
              </a>
            </li>
          </ul>

          <ThesisUpload />
        </div>
      </div>

      {/* Internal CSS */}
      <style>{`
        .main-container {
          max-width: 1200px;
        }
        .main-card {
          box-shadow: 0 10px 30px rgba(0,0,0,0.12);
          border-radius: 1rem;
          padding: 3rem 3.5rem;
          background-color: #ffffff;
          transition: box-shadow 0.3s ease;
        }
        .main-card:hover {
          box-shadow: 0 18px 40px rgba(0,0,0,0.18);
        }
        .heading {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          user-select: none;
        }
        .member-card {
          border-radius: 1rem;
          box-shadow: 0 6px 18px rgba(0,0,0,0.08);
          padding: 1.5rem 2rem;
          font-size: 1.1rem;
        }
        .member-card .card-title {
          font-size: 1.5rem;
          letter-spacing: 0.02em;
        }
        .group-table {
          border-radius: 1rem;
          overflow: hidden;
          font-size: 1.1rem;
        }
        .group-table th, .group-table td {
          vertical-align: middle;
          padding: 0.75rem 1.25rem;
        }
        .marks-table {
          border-radius: 1rem;
          overflow: hidden;
          font-size: 1.05rem;
        }
        .marks-table th, .marks-table td {
          vertical-align: middle;
          padding: 0.7rem 1rem;
        }
        .section-heading {
          letter-spacing: 0.05em;
          text-transform: uppercase;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          user-select: none;
          margin-bottom: 1.5rem;
        }
        .documents-list li {
          margin-bottom: 0.7rem;
        }
        .documents-list a {
          color: #0d6efd;
          text-decoration: none;
          transition: color 0.3s ease;
        }
        .documents-list a:hover {
          color: #0046b8;
          text-decoration: underline;
        }
      `}</style>
    </>
  );
}
