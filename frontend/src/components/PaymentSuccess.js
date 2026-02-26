import React from "react";
import "./PaymentSuccess.css";
import { jsPDF } from "jspdf";

function PaymentSuccess({ details, onBack }) {
  if (!details) return null;

  const handleDownloadPDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(16);
    doc.text("Coaching Admission Receipt", 20, 20);

    doc.setFontSize(12);
    doc.text(`Enquiry ID: ${details.enquiry_id}`, 20, 40);
    doc.text(`Course: ${details.course}`, 20, 50);
    doc.text(`Amount: Rs. ${details.amount}`, 20, 60);
    doc.text(
      `Payment Status: Pending (to be confirmed by admin)`,
      20,
      70
    );

    const dateStr = new Date().toLocaleString();
    doc.text(`Generated on: ${dateStr}`, 20, 90);

    doc.text(
      "Note: This is an acknowledgement of enquiry. Final admission is subject to fee payment and verification at the institute.",
      20,
      110,
      { maxWidth: 170 }
    );

    doc.save(`admission_receipt_${details.enquiry_id}.pdf`);
  };

  return (
    <div className="success-wrapper">
      <div className="success-card">
        <h1>Enquiry Submitted ✅</h1>
        <p className="success-subtitle">
          Your admission enquiry has been recorded. Please complete the fee
          payment to confirm your seat.
        </p>

        <div className="success-grid">
          <div className="success-item">
            <span className="label">Enquiry ID</span>
            <span className="value">{details.enquiry_id}</span>
          </div>
          <div className="success-item">
            <span className="label">Course</span>
            <span className="value">{details.course}</span>
          </div>
          <div className="success-item">
            <span className="label">Amount</span>
            <span className="value">₹{details.amount}</span>
          </div>
          <div className="success-item">
            <span className="label">Payment Status</span>
            <span className="value">
              Pending (to be confirmed by admin)
            </span>
          </div>
        </div>

        <p className="note">
          1. Pay ₹{details.amount} via UPI/PhonePe or at the institute counter.{" "}
          <br />
          2. Share your Enquiry ID with the office.{" "}
          <br />
          3. Use the "Check Status" tab to see when your payment is marked as
          received.
        </p>

        <button className="back-btn" onClick={onBack}>
          Make another admission
        </button>

        <button
          className="back-btn"
          style={{ marginTop: 8, background: "#4f46e5" }}
          onClick={handleDownloadPDF}
        >
          Download PDF Receipt
        </button>
      </div>
    </div>
  );
}

export default PaymentSuccess;
