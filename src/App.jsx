
import { useEffect, useState } from "react";
import "./App.css";

const sections = {
  Attendance: ["Subject", "Attended Classes", "Total Classes"],
  Results: ["Subject", "Marks", "Maximum Marks"],
  Timetable: ["Day", "Time", "Subject", "Room"],
  "Study Materials": ["Title", "Subject", "Link"],
  Announcements: ["Title", "Date", "Message"],
  Fees: ["Fee Name", "Total Amount", "Paid Amount"],
};

const emptyProfile = {
  name: "",
  college: "Atria Institute of Technology",
  department: "",
  studentId: "",
  email: "",
  semester: "",
};

function loadData() {
  try {
    return JSON.parse(localStorage.getItem("atriaEduData")) || {
      profile: emptyProfile,
      records: Object.fromEntries(
        Object.keys(sections).map((section) => [section, []])
      ),
    };
  } catch {
    return {
      profile: emptyProfile,
      records: Object.fromEntries(
        Object.keys(sections).map((section) => [section, []])
      ),
    };
  }
}

export default function App() {
  const [data, setData] = useState(loadData);
  const [page, setPage] = useState("Dashboard");
  const [form, setForm] = useState({});
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    localStorage.setItem("atriaEduData", JSON.stringify(data));
  }, [data]);

  function updateProfile(field, value) {
    setData((old) => ({
      ...old,
      profile: { ...old.profile, [field]: value },
    }));
  }

  function saveRecord(event) {
    event.preventDefault();

    const records = [...(data.records[page] || [])];

    if (editing !== null) {
      records[editing] = form;
    } else {
      records.push(form);
    }

    setData((old) => ({
      ...old,
      records: { ...old.records, [page]: records },
    }));

    setForm({});
    setEditing(null);
  }

  function editRecord(index) {
    setForm(data.records[page][index]);
    setEditing(index);
  }

  function deleteRecord(index) {
    if (!window.confirm("Delete this record?")) return;

    const records = data.records[page].filter((_, i) => i !== index);

    setData((old) => ({
      ...old,
      records: { ...old.records, [page]: records },
    }));
  }

  const fields = sections[page];
  const records = data.records[page] || [];

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="logo">Atria<span>Edu</span></div>

        <nav>
          {["Dashboard", "Student Profile", ...Object.keys(sections)].map(
            (item) => (
              <button
                key={item}
                className={page === item ? "active" : ""}
                onClick={() => {
                  setPage(item);
                  setForm({});
                  setEditing(null);
                }}
              >
                {item}
              </button>
            )
          )}
        </nav>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h1>{page}</h1>
            <p>Student Management Portal</p>
          </div>
          <div className="avatar">
            {(data.profile.name || "S").charAt(0).toUpperCase()}
          </div>
        </header>

        {page === "Dashboard" && (
          <>
            <section className="hero">
              <div>
                <h2>Welcome, {data.profile.name || "Student"}!</h2>
                <p>
                  Manage your academic information, attendance, results,
                  timetable and more from your student dashboard.
                </p>
              </div>
            </section>

            <div className="stats-grid">
              {Object.keys(sections).map((section) => (
                <div className="stat-card" key={section}>
                  <h3>{section}</h3>
                  <h2>{data.records[section]?.length || 0}</h2>
                  <button onClick={() => setPage(section)}>
                    Manage {section}
                  </button>
                </div>
              ))}
            </div>
          </>
        )}

        {page === "Student Profile" && (
          <section className="panel">
            <h2>👤 Student Profile</h2>
            <p>Enter and update your personal and academic information.</p>

            {Object.entries({
              name: "Full Name",
              college: "College",
              department: "Department",
              studentId: "Student ID",
              email: "Email",
              semester: "Semester",
            }).map(([key, label]) => (
              <label className="form-field" key={key}>
                {label}
                <input
                  value={data.profile[key] || ""}
                  onChange={(e) => updateProfile(key, e.target.value)}
                  placeholder={`Enter ${label.toLowerCase()}`}
                />
              </label>
            ))}

            <p className="saved-message">Profile automatically saved.</p>
          </section>
        )}

        {fields && (
          <>
            <section className="panel">
              <h2>{editing !== null ? "Edit Record" : `Add ${page} Record`}</h2>

              <form onSubmit={saveRecord}>
                {fields.map((field) => (
                  <label className="form-field" key={field}>
                    {field}
                    <input
                      required
                      type={
                        field === "Link"
                          ? "url"
                          : field.toLowerCase().includes("date")
                          ? "date"
                          : "text"
                      }
                      placeholder={`Enter ${field.toLowerCase()}`}
                      value={form[field] || ""}
                      onChange={(e) =>
                        setForm({ ...form, [field]: e.target.value })
                      }
                    />
                  </label>
                ))}

                <div className="form-actions">
                  <button type="submit">
                    {editing !== null ? "Update Record" : "Add Record"}
                  </button>

                  {editing !== null && (
                    <button
                      type="button"
                      className="cancel-button"
                      onClick={() => {
                        setEditing(null);
                        setForm({});
                      }}
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </section>

            <section className="panel">
              <h2>Your {page} Records</h2>

              {records.length === 0 ? (
                <p>No records added yet. Use the form above to add one.</p>
              ) : (
                records.map((record, index) => (
                  <div className="record" key={index}>
                    <div>
                      {Object.entries(record).map(([key, value]) => (
                        <p key={key}>
                          <strong>{key}:</strong>{" "}
                          {key === "Link" ? (
                            <a href={value} target="_blank" rel="noreferrer">
                              Open Material
                            </a>
                          ) : (
                            value
                          )}
                        </p>
                      ))}
                    </div>

                    <div className="record-actions">
                      <button onClick={() => editRecord(index)}>Edit</button>
                      <button
                        className="delete-button"
                        onClick={() => deleteRecord(index)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </section>
          </>
        )}
      </main>
    </div>
  );
}
