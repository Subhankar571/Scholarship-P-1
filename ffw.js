import React, { useState } from "react";

// Login Component
function Login({ setRole }) {
  return (
    <div className="container">
      <h2>Scholarship Management System</h2>
      <p>Please select your role to continue:</p>
      <button onClick={() => setRole("admin")}>Admin Login</button>
      <button onClick={() => setRole("student")}>Student Login</button>
    </div>
  );
}

// Scholarship Form (Admin)
function ScholarshipForm() {
  const [name, setName] = useState("");
  const [deadline, setDeadline] = useState("");
  const [amount, setAmount] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name && deadline && amount) {
      alert(`Scholarship Added:\nName: ${name}\nDeadline: ${deadline}\nAmount: $${amount}`);
      setName("");
      setDeadline("");
      setAmount("");
    }
  };

  return (
    <div>
      <h3>Add New Scholarship</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Scholarship Name"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Amount ($)"
          value={amount}
          onChange={e => setAmount(e.target.value)}
          required
        />
        <input
          type="date"
          value={deadline}
          onChange={e => setDeadline(e.target.value)}
          required
        />
        <button type="submit">Add Scholarship</button>
      </form>
    </div>
  );
}

// Scholarship List (Student)
function ScholarshipList() {
  const scholarships = [
    { id: 1, name: "Merit Scholarship", deadline: "2025-12-15", amount: 5000 },
    { id: 2, name: "Need-based Aid", deadline: "2026-01-10", amount: 3000 },
    { id: 3, name: "STEM Excellence Award", deadline: "2025-11-30", amount: 7500 },
  ];
  const [applied, setApplied] = useState([]);

  const apply = (id) => {
    if (!applied.includes(id)) {
      setApplied([...applied, id]);
      alert("Application submitted successfully!");
    }
  };

  return (
    <div>
      <h3>Available Scholarships</h3>
      <ul>
        {scholarships.map(sch => (
          <li key={sch.id}>
            <strong>{sch.name}</strong><br/>
            Amount: ${sch.amount.toLocaleString()}<br/>
            Deadline: {sch.deadline}
            <br/>
            <button 
              onClick={() => apply(sch.id)} 
              disabled={applied.includes(sch.id)}
              style={{marginTop: '10px'}}
            >
              {applied.includes(sch.id) ? "Applied ✓" : "Apply Now"}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Application Tracker
function ApplicationTracker({ admin }) {
  const applications = admin
    ? [
        { student: "Alice Johnson", scholarship: "Merit Scholarship", status: "Under Review", date: "2024-01-15" },
        { student: "Bob Smith", scholarship: "Need-based Aid", status: "Approved", date: "2024-01-10" },
        { student: "Carol Davis", scholarship: "STEM Excellence Award", status: "Pending", date: "2024-01-20" },
      ]
    : [
        { scholarship: "Merit Scholarship", status: "Under Review", date: "2024-01-15" },
        { scholarship: "Need-based Aid", status: "Approved", date: "2024-01-10" },
      ];

  return (
    <div>
      <h3>{admin ? "All Applications" : "My Applications"}</h3>
      <ul>
        {applications.map((app, idx) =>
          admin ? (
            <li key={idx}>
              <strong>Student:</strong> {app.student}<br/>
              <strong>Scholarship:</strong> {app.scholarship}<br/>
              <strong>Status:</strong> {app.status}<br/>
              <strong>Applied:</strong> {app.date}
            </li>
          ) : (
            <li key={idx}>
              <strong>Scholarship:</strong> {app.scholarship}<br/>
              <strong>Status:</strong> {app.status}<br/>
              <strong>Applied:</strong> {app.date}
            </li>
          )
        )}
      </ul>
    </div>
  );
}

// Admin Dashboard
function AdminDashboard({ setRole }) {
  return (
    <div className="container">
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <h2>Admin Dashboard</h2>
        <button onClick={() => setRole(null)}>Logout</button>
      </div>
      <ScholarshipForm />
      <ApplicationTracker admin />
    </div>
  );
}

// Student Dashboard
function StudentDashboard({ setRole }) {
  return (
    <div className="container">
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <h2>Student Dashboard</h2>
        <button onClick={() => setRole(null)}>Logout</button>
      </div>
      <ScholarshipList />
      <ApplicationTracker />
    </div>
  );
}

// Main App
function App() {
  const [role, setRole] = useState(null);

  if (!role) {
    return <Login setRole={setRole} />;
  }

  return (
    <div>
      {role === "admin" && <AdminDashboard setRole={setRole} />}
      {role === "student" && <StudentDashboard setRole={setRole} />}
    </div>
  );
}

export default App;
