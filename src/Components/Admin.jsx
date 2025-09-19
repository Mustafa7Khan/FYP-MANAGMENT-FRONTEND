import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const Admin = () => {
  const [activeTab, setActiveTab] = useState("groups");
  const [groups, setGroups] = useState([]);
  const [users, setUsers] = useState([]);
  const [editGroupId, setEditGroupId] = useState(null);
  const [groupFormData, setGroupFormData] = useState({});
  const [expandedGroupId, setExpandedGroupId] = useState(null);
  const [alertMessage, setAlertMessage] = useState("");
  const [alertType, setAlertType] = useState("success");
 const url = "http://fyp-managment-backend.vercel.app"; 


  const token = localStorage.getItem("token");

const [editUserId, setEditUserId] = useState(null);
const [userFormData, setUserFormData] = useState({});

const handleEditUser = (user) => {
  setEditUserId(user._id);
  setUserFormData({ ...user });
};

const handleCancelUserEdit = () => {
  setEditUserId(null);
  setUserFormData({});
};

const handleUserChange = (e) => {
  const { name, value } = e.target;
  setUserFormData((prev) => ({
    ...prev,
    [name]: value,
  }));
};

const handleSaveUserEdit = () => {
  fetch(`${url}/api/auth/updateuser/${editUserId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(userFormData),
  })
    .then((res) => res.json())
    .then((updatedUser) => {
      setUsers((prev) =>
        prev.map((u) => (u._id === editUserId ? updatedUser : u))
      );
      setEditUserId(null);
      setUserFormData({});
      showAlert("User updated successfully");
    })
    .catch(() => showAlert("Failed to update user", "danger"));
};





  const showAlert = (message, type = "success") => {
    setAlertMessage(message);
    setAlertType(type);
    setTimeout(() => setAlertMessage(""), 3000);
  };

  useEffect(() => {
    if (activeTab === "groups") {
      fetch(`${url}/api/auth/getgroups`, {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then((res) => res.json())
        .then((data) => setGroups(Array.isArray(data) ? data : data.groups || []))
        .catch(() => showAlert("Failed to load groups", "danger"));
    } else if (activeTab === "users") {
      fetch(`${url}/api/auth/getusers`, {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then((res) => res.json())
        .then((data) => setUsers(Array.isArray(data) ? data : data.users || []))
        .catch(() => showAlert("Failed to load users", "danger"));
    }
  }, [activeTab, token]);

  const handleGroupEdit = (group) => {
    setEditGroupId(group._id);
    setGroupFormData(group);
  };

  const handleGroupCancel = () => {
    setEditGroupId(null);
    setGroupFormData({});
  };

  const handleGroupChange = (e) => {
    const { name, value } = e.target;
    setGroupFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleMemberChange = (index, field, value) => {
    const updated = [...groupFormData.fypGroupMembers];
    updated[index][field] = value;
    setGroupFormData({ ...groupFormData, fypGroupMembers: updated });
  };

  const handleNestedMemberChange = (memberIndex, feedbackField, key, value) => {
    const updatedMembers = [...groupFormData.fypGroupMembers];
    const target = updatedMembers[memberIndex][feedbackField] || { marks: 0, feedback: '' };
    updatedMembers[memberIndex][feedbackField] = { ...target, [key]: value };
    setGroupFormData((prev) => ({
      ...prev,
      fypGroupMembers: updatedMembers,
    }));
  };

  const handleGroupSave = () => {
    fetch(`${url}/api/auth/update/${editGroupId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(groupFormData),
    })
      .then((res) => res.json())
      .then((updatedGroup) => {
        setGroups((prev) =>
          prev.map((g) => (g._id === editGroupId ? updatedGroup : g))
        );
        setEditGroupId(null);
        showAlert("Group updated successfully");
      })
      .catch(() => showAlert("Failed to update group", "danger"));
  };

  const handleGroupDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this group?")) return;
    fetch(`${url}/api/auth/delete/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then(() => {
        setGroups((prev) => prev.filter((g) => g._id !== id));
        showAlert("Group deleted");
      })
      .catch(() => showAlert("Failed to delete", "danger"));
  };

  const feedbackFields = [
    "proposal", "month1", "month2", "month3", "month4",
    "firstInternalViva", "progressReport", "teamCollaboration",
    "similarityReport", "thesis", "secondInternalViva", "month5", "month6",
    "externalViva"
  ];

  return (
    <div className="container py-4">
      <h2 className="text-center mb-4 text-primary">Admin Panel</h2>

      {alertMessage && (
        <div className={`alert alert-${alertType}`} role="alert">
          {alertMessage}
        </div>
      )}

      <div className="mb-3 text-center">
        <button
          className={`btn mx-2 ${activeTab === "groups" ? "btn-primary" : "btn-outline-primary"}`}
          onClick={() => setActiveTab("groups")}
        >
          Groups
        </button>
        <button
          className={`btn mx-2 ${activeTab === "users" ? "btn-primary" : "btn-outline-primary"}`}
          onClick={() => setActiveTab("users")}
        >
          Users
        </button>
      </div>

      {activeTab === "groups" && (
        <div className="accordion" id="groupAccordion">
          {groups.map((group) => (
            <div className="card mb-2" key={group._id}>
              <div
                className="card-header d-flex justify-content-between align-items-center"
                onClick={() =>
                  setExpandedGroupId((prev) => (prev === group._id ? null : group._id))
                }
                style={{ cursor: "pointer" }}
              >
                <strong>{group.fypGroupName}</strong>
                <span>{expandedGroupId === group._id ? "▲" : "▼"}</span>
              </div>

              {expandedGroupId === group._id && (
                <div className="card-body">
                  {editGroupId === group._id ? (
                    <>
                      <h5>Edit Group</h5>
                      <div className="row">
                        <div className="col-md-6">
                          <label>Group Name</label>
                          <input
                            name="fypGroupName"
                            className="form-control mb-2"
                            value={groupFormData.fypGroupName || ""}
                            onChange={handleGroupChange}
                          />
                          <label>Program</label>
                          <input
                            name="program"
                            className="form-control mb-2"
                            value={groupFormData.program || ""}
                            onChange={handleGroupChange}
                          />
                          <label>Title</label>
                          <input
                            name="fypTitle"
                            className="form-control mb-2"
                            value={groupFormData.fypTitle || ""}
                            onChange={handleGroupChange}
                          />
                          <label>Category</label>
                          <input
                            name="fypCategory"
                            className="form-control mb-2"
                            value={groupFormData.fypCategory || ""}
                            onChange={handleGroupChange}
                          />
                        </div>
                        <div className="col-md-6">
                          <label>Supervisor</label>
                          <input
                            name="supervisor"
                            className="form-control mb-2"
                            value={groupFormData.supervisor || ""}
                            onChange={handleGroupChange}
                          />
                          <label>External Examiner</label>
                          <input
                            name="externalExaminer"
                            className="form-control mb-2"
                            value={groupFormData.externalExaminer || ""}
                            onChange={handleGroupChange}
                          />
                          <label className="fw-bold text-lg"> Documents : </label><br/>
                         <a  className="fw-bold text-lg" href={groupFormData.proposalUrl}>Proposal</a> <br/>
                         <a  className="fw-bold text-lg" href={groupFormData.thesisUrl}>Thesis</a> <br/>
                           <a className="fw-bold text-lg"  href={groupFormData.similarityReportUrl}>Similarity Report</a><br/>
                            <a  className="fw-bold text-lg" href={groupFormData.projectCodeUrl}>Project Code</a><br/>
                        </div>
                      </div>
{groupFormData.externalVivaDetails && (
  <div className="mt-6 p-5 border rounded-2xl bg-white shadow-md max-w-md">
    <h5 className="mb-4 text-lg font-bold text-primary border-b pb-2">
      External Viva Details
    </h5>

    <div className="mb-3">
      <span className="text-primary font-medium">Date:</span>{" "}
      <span className="text-gray-800">
        {groupFormData.externalVivaDetails.vivaDate
          ? new Date(groupFormData.externalVivaDetails.vivaDate).toLocaleDateString()
          : "N/A"}
      </span>
    </div>

    <div className="mb-3">
      <span className="text-primary font-medium">Status:</span>{" "}
      <span
        className={`px-2 py-1 rounded-full text-lg font-semibold ${
          groupFormData.externalVivaDetails.vivaStatus === "pass"
            ? "bg-green text-green"
            : groupFormData.externalVivaDetails.vivaStatus === "fail"
            ? "bg-red text-red"
            : "bg-yellow text-yellow"
        }`}
      >
        {groupFormData.externalVivaDetails.vivaStatus || "pending"}
      </span>
    </div>

    <div>
      <span className="text-primary font-medium">Feedback:</span>
      <p className="text-gray mt-1">
        {groupFormData.externalVivaDetails.vivaFeedback || "N/A"}
      </p>
    </div>
  </div>
)}

                      <h5 className="mt-4">Members</h5>
                      <div className="row">
                        {groupFormData.fypGroupMembers?.map((member, idx) => (
                          <div className="col-md-6" key={idx}>
                            <div className="card mb-3">
                              <div className="card-header bg-primary">
                                Member #{idx + 1}
                              </div>
                              <div className="card-body">
                                <input
                                  className="form-control mb-2 bg-light"
                                  placeholder="Name"
                                  value={member.name}
                                  onChange={(e) => handleMemberChange(idx, "name", e.target.value)}
                                />
                                <input
                                  className="form-control mb-2"
                                  placeholder="Roll"
                                  value={member.roll}
                                  onChange={(e) => handleMemberChange(idx, "roll", e.target.value)}
                                />
                                <input
                                  className="form-control mb-2"
                                  placeholder="Email"
                                  value={member.email}
                                  onChange={(e) => handleMemberChange(idx, "email", e.target.value)}
                                />
                                <input
                                  className="form-control mb-2"
                                  placeholder="Phone"
                                  value={member.phone}
                                  onChange={(e) => handleMemberChange(idx, "phone", e.target.value)}
                                />
                                <p>
                                  <a href={member.feeProofPath} target="_blank" rel="noopener noreferrer">
                                    Fee Proof
                                  </a>
                                </p>
                                {feedbackFields.map((field) => (
                                  <div className="mb-2" key={field}>
                                    <label><strong>{field}:</strong></label>
                                    <input
                                      type="number"
                                      className="form-control mb-1"
                                      placeholder="Marks"
                                      value={member[field]?.marks || ""}
                                      onChange={(e) =>
                                        handleNestedMemberChange(idx, field, "marks", e.target.value)
                                      }
                                    />
                                    <input
                                      className="form-control"
                                      placeholder="Feedback"
                                      value={member[field]?.feedback || ""}
                                      onChange={(e) =>
                                        handleNestedMemberChange(idx, field, "feedback", e.target.value)
                                      }
                                    />
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-3">
                        <button className="btn btn-success me-2" onClick={handleGroupSave}>
                          Save
                        </button>
                        <button className="btn btn-secondary" onClick={handleGroupCancel}>
                          Cancel
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <p><strong>Title:</strong> {group.fypTitle}</p>
                      <p><strong>Program:</strong> {group.program}</p>
                      <p><strong>Supervisor:</strong> {group.supervisor}</p>
                      <p><strong>Category:</strong> {group.fypCategory}</p>
                   

                      <button className="btn btn-outline-primary btn-sm me-2" onClick={() => handleGroupEdit(group)}>
                        Edit
                      </button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleGroupDelete(group._id)}>
                        Delete
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

     {activeTab === "users" && (
  <div>
    <h4 className="text-center mb-4 text-primary">Registered Users</h4>
    <table className="table table-bordered table-hover  table-striped">
      <thead className="thead-dark ">
        <tr>
          <th className="bg-primary text-light">#</th>
          <th className="bg-primary text-light">Name</th>
          <th className="bg-primary text-light">Email</th>
          <th className="bg-primary text-light">Role</th>
          <th className="bg-primary text-light">Password</th>
          <th className="bg-primary text-light">CV URL</th>
          <th className="bg-primary text-light">Actions</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user, idx) => (
          <tr key={user._id}>
            <td>{idx + 1}</td>

            {editUserId === user._id ? (
              <>
                <td>
                  <input
                    name="name"
                    className="form-control"
                    value={userFormData.name || ""}
                    onChange={handleUserChange}
                  />
                </td>
                <td>
                  <input
                    name="email"
                    className="form-control"
                    value={userFormData.email || ""}
                    onChange={handleUserChange}
                  />
                </td>
                <td>
                  <input
                    name="role"
                    className="form-control"
                    value={userFormData.role || ""}
                    onChange={handleUserChange}
                  />
                </td>
                <td>
                  <input
                    name="password"
                    className="form-control"
                    value={userFormData.password || ""}
                    onChange={handleUserChange}
                  />
                </td>
              </>
            ) : (
              <>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>{user.password}</td>
              </>
            )}

            <td>
              <a
                href={user.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-primary btn-sm"
              >
                View CV
              </a>
            </td>

            <td>
             {editUserId === user._id ? (
  <div className="d-flex gap-2">
    <button
      className="btn btn-success btn-sm"
      onClick={handleSaveUserEdit}
      title="Save changes"
    >
      Save
    </button>
    <button
      className="btn btn-outline-secondary btn-sm"
      onClick={handleCancelUserEdit}
      title="Cancel edit"
    >
     Cancel
    </button>
  </div>
) : (
  <button
    className="btn btn-outline-primary text-dark"
    onClick={() => handleEditUser(user)}
    title="Edit user"
  >
     Edit
  </button>
)}

            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)}

    </div>
  );
};

export default Admin;