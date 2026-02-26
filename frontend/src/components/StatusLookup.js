import React, { useState } from "react";
import { lookupEnquiryStatus } from "../api";

function StatusLookup() {
  const [enquiryId, setEnquiryId] = useState("");
  const [phone, setPhone] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleCheck = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    try {
      const data = await lookupEnquiryStatus(enquiryId.trim(), phone.trim());
      setResult(data);
    } catch (err) {
      console.error(err);
      alert("No record found. Please check Enquiry ID and phone.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        padding: 24,
        color: "#e5e7eb",
        background: "#020617",
        minHeight: "calc(100vh - 60px)",
      }}
    >
      <h2>Check Admission Status</h2>
      <form onSubmit={handleCheck} style={{ maxWidth: 400 }}>
        <div style={{ marginBottom: 8 }}>
          <label>Enquiry ID</label>
          <input
            style={{
              width: "100%",
              padding: 8,
              borderRadius: 8,
              border: "1px solid #1f2937",
              background: "#020617",
              color: "#e5e7eb",
            }}
            value={enquiryId}
            onChange={(e) => setEnquiryId(e.target.value)}
            required
          />
        </div>
        <div style={{ marginBottom: 8 }}>
          <label>Phone (same as used in form)</label>
          <input
            style={{
              width: "100%",
              padding: 8,
              borderRadius: 8,
              border: "1px solid #1f2937",
              background: "#020617",
              color: "#e5e7eb",
            }}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          style={{
            padding: "8px 16px",
            borderRadius: 999,
            border: "none",
            background: "#2563eb",
            color: "white",
            cursor: "pointer",
          }}
        >
          {loading ? "Checking..." : "Check Status"}
        </button>
      </form>

      {result && (
        <div
          style={{
            marginTop: 16,
            padding: 16,
            borderRadius: 12,
            border: "1px solid #1f2937",
          }}
        >
          <p>Name: {result.name}</p>
          <p>Course: {result.course}</p>
          <p>Amount: ₹{result.amount}</p>
          <p>Status: {result.payment_status}</p>
          {result.payment_reference && (
            <p>Payment Ref: {result.payment_reference}</p>
          )}
        </div>
      )}
    </div>
  );
}

export default StatusLookup;
