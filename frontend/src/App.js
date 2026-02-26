import React, { useState } from "react";
import AdmissionForm from "./components/AdmissionForm";
import PaymentSuccess from "./components/PaymentSuccess";
import AdminEnquiries from "./components/AdminEnquiries";
import StatusLookup from "./components/StatusLookup";
import AdminLogin from "./components/AdminLogin";

function App() {
  const [successDetails, setSuccessDetails] = useState(null);
  const [mode, setMode] = useState("student"); // "student" | "admin" | "status"
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(
    !!localStorage.getItem("admin_token")
  );

  return (
    <div>
      <header
        style={{
          padding: "12px 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          background: "#020617",
          borderBottom: "1px solid #1f2937",
          color: "#e5e7eb",
        }}
      >
        <div>
          <h2 style={{ margin: 0 }}>Coaching Admission Portal</h2>
          <p style={{ margin: 0, fontSize: 12, color: "#9ca3af" }}>
            Online admission, admin panel & status tracking
          </p>
        </div>
        <div>
          <button
            onClick={() => setMode("student")}
            style={{
              marginRight: 8,
              padding: "6px 12px",
              borderRadius: 999,
              border: "none",
              cursor: "pointer",
              background: mode === "student" ? "#2563eb" : "#111827",
              color: "white",
            }}
          >
            Student
          </button>
          <button
            onClick={() => setMode("status")}
            style={{
              marginRight: 8,
              padding: "6px 12px",
              borderRadius: 999,
              border: "none",
              cursor: "pointer",
              background: mode === "status" ? "#2563eb" : "#111827",
              color: "white",
            }}
          >
            Check Status
          </button>
          <button
            onClick={() => setMode("admin")}
            style={{
              padding: "6px 12px",
              borderRadius: 999,
              border: "none",
              cursor: "pointer",
              background: mode === "admin" ? "#2563eb" : "#111827",
              color: "white",
            }}
          >
            Admin
          </button>
        </div>
      </header>

      {mode === "admin" ? (
        isAdminLoggedIn ? (
          <AdminEnquiries />
        ) : (
          <AdminLogin onLogin={() => setIsAdminLoggedIn(true)} />
        )
      ) : mode === "status" ? (
        <StatusLookup />
      ) : successDetails ? (
        <PaymentSuccess
          details={successDetails}
          onBack={() => setSuccessDetails(null)}
        />
      ) : (
        <AdmissionForm onSuccess={setSuccessDetails} />
      )}
    </div>
  );
}

export default App;
