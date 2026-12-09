
import { useState } from "react";
import "./App.css";

export default function App() {
  const [active, setActive] = useState("Dashboard");

  const menu = [
    ["Dashboard", "🏠"],
    ["My Profile", "👤"],
    ["Attendance", "📊"],
    ["Results", "📝"],
    ["Timetable", "📅"],
    ["Study Materials", "📚"],
    ["Announcements", "📢"],
    ["Fees", "💳"]
  ];

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>🎓 Edu<span>App</span></h2>
        <p className="college">ATRIA INSTITUTE OF TECHNOLOGY</p>

        {menu.map(([name, icon]) => (
          <button
            key={name}
            className={active === name ? "selected" : ""}
            onClick={() => setActive(name)}
          >
            {icon} {name}
          </button>
        ))}

        <div className="student">
          <div className="avatar">MG</div>
          <div>
            <b>Meghana G M</b>
            <small>Student Portal</small>
          </div>
        </div>
      </aside>

      <main>
        <header>
          <div>
            <p className="eyebrow">STUDENT LEARNING PORTAL</p>
            <h1>{active}</h1>
            <p>Welcome back! Your academic journey starts here.</p>
          </div>
          <div className="profile">👩‍🎓 Meghana G M</div>
        </header>

        {active === "Dashboard" && <>
          <section className="hero">
            <div>
              <span>ATRIA STUDENT LIFE</span>
              <h2>Your Campus.<br />Your Future.</h2>
              <p>Learn, connect and achieve more every day.</p>
              <button onClick={() => setActive("Study Materials")}>
                Explore Learning →
              </button>
            </div>
            <div className="hero-art">🎓</div>
          </section>

          <section className="stats">
            <article><span>📚</span><p>Subjects</p><h2>06</h2></article>
            <article><span>📊</span><p>Attendance</p><h2>92%</h2></article>
            <article><span>🏆</span><p>CGPA</p><h2>8.7</h2></article>
            <article><span>📅</span><p>Classes Today</p><h2>04</h2></article>
          </section>

          <section className="cards">
            <article className="panel">
              <h3>📢 Campus Updates</h3>
              <div className="notice">
                <b>Examination Updates</b>
                <p>Stay updated with semester examination announcements.</p>
              </div>
              <div className="notice">
                <b>Campus Events</b>
                <p>Discover workshops, fests and student activities.</p>
              </div>
              <div className="notice">
                <b>Library</b>
                <p>Explore resources for your academic learning.</p>
              </div>
            </article>

            <article className="panel">
              <h3>📅 Today's Classes</h3>
              {[
                ["09:00 AM", "Web Technology"],
                ["10:00 AM", "Database Systems"],
                ["11:30 AM", "Software Engineering"],
                ["02:00 PM", "Computer Lab"]
              ].map(([time, subject]) => (
                <div className="class-row" key={subject}>
                  <span>{time}</span><b>{subject}</b>
                </div>
              ))}
            </article>
          </section>
        </>}

        {active !== "Dashboard" && (
          <section className="panel detail">
            <div className="big-icon">
              {menu.find(x => x[0] === active)?.[1]}
            </div>
            <h2>{active}</h2>
            <p>
              Your {active.toLowerCase()} section is ready.
              Connect the student backend to display your real college data.
            </p>
            <button onClick={() => setActive("Dashboard")}>
              ← Back to Dashboard
            </button>
          </section>
        )}

        <footer>EduApp · Atria Institute of Technology · Student Portal</footer>
      </main>
    </div>
  );
}
