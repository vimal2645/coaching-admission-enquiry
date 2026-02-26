import React, { useEffect, useState } from "react";
import { fetchEnquiries, updateEnquiryStatus } from "../api";

function AdminEnquiries() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await fetchEnquiries();
        setRows(data);
      } catch (err) {
        console.error(err);
        alert("Failed to load enquiries");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <p style={{ padding: 24 }}>Loading enquiries...</p>;

  return (
    <div
      style={{
        padding: 24,
        color: "#e5e7eb",
        background: "#020617",
        minHeight: "calc(100vh - 60px)",
      }}
    >
      <h2>Admin – Admissions</h2>
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginTop: 12,
          background: "#020617",
        }}
      >
        <thead>
          <tr>
            <th style={th}>Name</th>
            <th style={th}>Phone</th>
            <th style={th}>Course</th>
            <th style={th}>Amount</th>
            <th style={th}>Status</th>
            <th style={th}>Payment Ref</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((e) => (
            <tr key={e.id}>
              <td style={td}>{e.name}</td>
              <td style={td}>{e.phone}</td>
              <td style={td}>{e.course}</td>
              <td style={td}>₹{e.amount}</td>
              <td style={td}>
                {e.payment_status}
                {e.payment_status !== "SUCCESS" && (
                  <button
                    style={{
                      marginLeft: 8,
                      padding: "2px 8px",
                      fontSize: 11,
                      borderRadius: 999,
                      border: "none",
                      cursor: "pointer",
                      background: "#22c55e",
                      color: "white",
                    }}
                    onClick={async () => {
                      const ref = prompt(
                        "Enter payment reference (UPI ref no / cash receipt, optional):"
                      );
                      try {
                        await updateEnquiryStatus(e.id, "SUCCESS", ref || null);
                        setRows((prev) =>
                          prev.map((row) =>
                            row.id === e.id
                              ? {
                                  ...row,
                                  payment_status: "SUCCESS",
                                  payment_reference: ref || row.payment_reference,
                                }
                              : row
                          )
                        );
                      } catch (err) {
                        console.error(err);
                        alert("Failed to update status");
                      }
                    }}
                  >
                    Mark Paid
                  </button>
                )}
              </td>
              <td style={td}>{e.payment_reference || "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const th = {
  borderBottom: "1px solid #1f2937",
  padding: "8px 6px",
  textAlign: "left",
  fontSize: 13,
  color: "#9ca3af",
};

const td = {
  borderBottom: "1px solid #111827",
  padding: "8px 6px",
  fontSize: 13,
  color: "#e5e7eb",
};

export default AdminEnquiries;
