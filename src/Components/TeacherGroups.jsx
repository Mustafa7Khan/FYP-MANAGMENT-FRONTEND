import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const TeacherGroups = () => {
  const [activeTab, setActiveTab] = useState("semester7");
  const [groups, setGroups] = useState({ semester7: [], semester8: [], external: [] });
  const [selectedGroupId, setSelectedGroupId] = useState("");
  const [loading, setLoading] = useState(false);
  const [marksData, setMarksData] = useState({});
  const username = (localStorage.getItem("name") || "").trim().toLowerCase();
  const url = "http://fyp-managment-backend.vercel.app"; 

  useEffect(() => {
    const fetchGroups = async () => {
      setLoading(true);
      try {
        const res = await fetch(`${url}/api/auth/teacher-assigned-groups`);
        const data = await res.json();

        const teacherGroups = data.allGroups?.filter(
          (g) => g.supervisor?.trim().toLowerCase() === username
        ) || [];

        const externalGroups = data.allGroups?.filter(
          (g) => g.externalExaminer?.trim().toLowerCase() === username
        ) || [];

        setGroups({
          semester7: teacherGroups,
          semester8: teacherGroups,
          external: externalGroups,
        });

        const initialMarks = {};
        [...teacherGroups, ...externalGroups].forEach((group) => {
          const groupId = group._id;
          initialMarks[groupId] = {};
  if (group.externalVivaDetails) {
    initialMarks[groupId].vivaDate = group.externalVivaDetails.vivaDate || "";
    initialMarks[groupId].vivaStatus = group.externalVivaDetails.vivaStatus || "";
    initialMarks[groupId].vivaFeedback = group.externalVivaDetails.vivaFeedback || "";
  }

          group.fypGroupMembers.forEach((member) => {
            const memberId = member._id;
            initialMarks[groupId][memberId] = {};

            const milestones = [
              "proposal", "month1", "month2", "month3", "month4",
              "firstInternalViva", "progressReport", "teamCollaboration",
              "month5", "month6", "thesis", "secondInternalViva",
              "similarityReport", "externalViva"
            ];

            milestones.forEach((ms) => {
              if (member[ms]) {
                initialMarks[groupId][memberId][ms] = {
                  marks: member[ms].marks || "",
                  feedback: member[ms].feedback || "",
                };
              }
            });
          });
        });

        setMarksData(initialMarks);
      } catch (err) {
        toast.error("Failed to fetch groups");
      } finally {
        setLoading(false);
      }
    };

    fetchGroups();
  }, [username]);

  const handleChange = (groupId, memberId, milestone, field, value) => {
    setMarksData((prev) => ({
      ...prev,
      [groupId]: {
        ...(prev[groupId] || {}),
        [memberId]: {
          ...(prev[groupId]?.[memberId] || {}),
          [milestone]: {
            ...(prev[groupId]?.[memberId]?.[milestone] || {}),
            [field]: value,
          },
        },
      },
    }));
  };

  const handleSave = async () => {
    if (!selectedGroupId) return toast.warning("Please select a group");

    setLoading(true);
    try {
      const payload = {
        semester: activeTab,
        groupId: selectedGroupId,
        marks: marksData[selectedGroupId] || {},
        vivaDate: marksData[selectedGroupId]?.vivaDate || null,
        vivaStatus: marksData[selectedGroupId]?.vivaStatus || null,
        vivaFeedback: marksData[selectedGroupId]?.vivaFeedback || "",
      };

      await fetch(`${url}/api/auth/save-teacher-marks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      await fetch(`${url}/api/auth/send-group-emails/${selectedGroupId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });

      toast.success("Marks saved and email sent");
    } catch {
      toast.error("Failed to save marks");
    } finally {
      setLoading(false);
    }
  };

  const milestones = {
    semester7: [
      { key: "proposal", label: "Proposal", total: 10 },
      { key: "month1", label: "Month 1", total: 10 },
      { key: "month2", label: "Month 2", total: 10 },
      { key: "month3", label: "Month 3", total: 10 },
      { key: "month4", label: "Month 4", total: 10 },
      { key: "firstInternalViva", label: "First Internal Viva", total: 20 },
      { key: "progressReport", label: "Progress Report", total: 20 },
      { key: "teamCollaboration", label: "Team Collaboration", total: 10 },
    ],
    semester8: [
      { key: "month5", label: "Month 5", total: 10 },
      { key: "month6", label: "Month 6", total: 10 },
      { key: "thesis", label: "Thesis", total: 10 },
      { key: "secondInternalViva", label: "Second Internal Viva", total: 20 },
      { key: "similarityReport", label: "Similarity Report", total: 10 },
    ],
    external: [{ key: "externalViva", label: "External Viva", total: 40 }],
  };

  const selectedGroup = groups[activeTab]?.find((g) => g._id === selectedGroupId);

  return (
    <div className="container my-5 ">
      <ToastContainer position="top-right" autoClose={3000} /> 
      {loading && <div className="text-center">Loading...</div>}

      <div className="text-center mb-4">
        <div className="btn-group">
          {["semester7", "semester8", "external"].map((tab) => (
            <button
              key={tab}
              className={`btn  ${activeTab === tab ? "btn-primary" : "btn-outline-primary"}`}
              onClick={() => {
                setActiveTab(tab);
                setSelectedGroupId("");
              }}
            >
              {tab === "semester7"
                ? "Semester 7"
                : tab === "semester8"
                ? "Semester 8"
                : "External Viva"}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-4 text-center">
        <select
          className="form-select w-50 mx-auto"
          value={selectedGroupId}
          onChange={(e) => setSelectedGroupId(e.target.value)}
        >
          <option value="">-- Select Group --</option>
          {groups[activeTab]?.map((g) => (
            <option key={g._id} value={g._id}>
              {g.fypGroupName}
            </option>
          ))}
        </select>
      </div>

      {selectedGroup && (
        <div className="card shadow p-4 mb-4">
          <div className="gradient-header mb-3">
            <h3 className="mb-0">{selectedGroup.fypGroupName}</h3>
          </div>
          <p><strong>Program:</strong> {selectedGroup.program}</p>
          <p><strong>FYP Category:</strong> {selectedGroup.fypCategory}</p>
          <p><strong>Supervisor:</strong> {selectedGroup.supervisor}</p>

          <div className="mb-3">
            <h5>Group Documents</h5>
            <ul>
              <li><a href={selectedGroup.proposalUrl}>Proposal</a></li>
              <li><a href={selectedGroup.thesisUrl}>Thesis</a></li>
              <li><a href={selectedGroup.similarityReportUrl}>Similarity Report</a></li>
              <li><a href={selectedGroup.projectCodeUrl}>Project Code</a></li>
            </ul>
          </div>

          {selectedGroup.fypGroupMembers?.map((m) => (
            <div key={m._id} className="card mb-3 p-3 shadow-sm">
              <h5 className="text-primary">{m.name}</h5>
    <p>
  Email: <a href={`mailto:${m.email}`}>{m.email}</a>
</p>
              <p>Roll: {m.roll}</p>


<p>
  Phone: <a href={`https://wa.me/${m.phone}`} target="_blank" rel="noreferrer">{m.phone}</a>
</p>


              <div className="table-responsive">
                <table className="table table-bordered table-striped">
                  <thead className="table-primary">
                    <tr>
                      <th>Milestone</th>
                      <th>Total</th>
                      <th>Marks</th>
                      <th>Feedback</th>
                    </tr>
                  </thead>
                  <tbody>
                    {milestones[activeTab].map((ms) => (
                      <tr key={ms.key}>
                        <td>{ms.label}</td>
                        <td>{ms.total}</td>
                        <td>
                          <input
                            type="number"
                            className="form-control"
                            max={ms.total}
                            value={marksData[selectedGroupId]?.[m._id]?.[ms.key]?.marks || ""}
                            onChange={(e) =>
                              handleChange(selectedGroup._id, m._id, ms.key, "marks", e.target.value)
                            }
                          />
                        </td>
                        <td>
                          <textarea
                            className="form-control"
                            rows={1}
                            value={marksData[selectedGroupId]?.[m._id]?.[ms.key]?.feedback || ""}
                            onChange={(e) =>
                              handleChange(selectedGroup._id, m._id, ms.key, "feedback", e.target.value)
                            }
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}

          {/* 🔽 Viva Section only in External Tab */}
          {activeTab === "external" && (
            <div className="card shadow-sm p-3 mt-4">
              <h5 className="text-primary">External Viva Details</h5>

              <div className="mb-3">
                <label className="form-label fw-semibold">Viva Date</label>
                <input
                  type="date"
                  className="form-control"
                  value={marksData[selectedGroupId]?.vivaDate || ""}
                  onChange={(e) =>
                    setMarksData((prev) => ({
                      ...prev,
                      [selectedGroupId]: {
                        ...(prev[selectedGroupId] || {}),
                        vivaDate: e.target.value,
                      },
                    }))
                  }
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold d-block">Viva Status</label>
                {["pass", "fail", "reschedule"].map((opt) => {
                  const id = `viva-status-${selectedGroupId}-${opt}`;
                  return (
                    <div className="form-check form-check-inline" key={opt}>
                      <input
                        className="form-check-input"
                        type="radio"
                        name={`vivaStatus-${selectedGroupId}`}
                        id={id}
                        value={opt}
                        checked={(marksData[selectedGroupId]?.vivaStatus || "") === opt}
                        onChange={(e) =>
                          setMarksData((prev) => ({
                            ...prev,
                            [selectedGroupId]: {
                              ...(prev[selectedGroupId] || {}),
                              vivaStatus: e.target.value,
                            },
                          }))
                        }
                      />
                      <label className="form-check-label" htmlFor={id}>
                        {opt.charAt(0).toUpperCase() + opt.slice(1)}
                      </label>
                    </div>
                  );
                })}
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Overall Feedback</label>
                <textarea
                  className="form-control"
                  rows={3}
                  value={marksData[selectedGroupId]?.vivaFeedback || ""}
                  onChange={(e) =>
                    setMarksData((prev) => ({
                      ...prev,
                      [selectedGroupId]: {
                        ...(prev[selectedGroupId] || {}),
                        vivaFeedback: e.target.value,
                      },
                    }))
                  }
                />
              </div>
            </div>
          )}
        </div>
      )}

      {selectedGroup && (
        <div className="text-center">
          <button
            className="btn gradient-button px-5 py-2"
            onClick={handleSave}
            disabled={loading}
          >
            {loading ? "Saving..." : "Save Marks & Send Email"}
          </button>
        </div>
      )}

      {/* 🔽 Internal CSS injected at the bottom of the component */}
      <style>{`
        .gradient-header {
          background: linear-gradient(to right, #007bff, #00c6ff);
          color: white;
          padding: 1rem;
          border-radius: 0.5rem;
        }

        .gradient-button {
          background: linear-gradient(to right, #007bff, #00c6ff);
          color: white;
          border: none;
        }

        .gradient-button:hover {
          background: linear-gradient(to right, #0056b3, #0096c7);
        }
      `}</style>
    </div>
  );
};

export default TeacherGroups;
