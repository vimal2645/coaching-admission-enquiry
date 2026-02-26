import React, { useState } from "react";
import { createEnquiry } from "../api";
import "./AdmissionForm.css";

const COURSES = ["IIT-JEE", "NEET", "FOUNDATION 9th", "FOUNDATION 10th"];

function AdmissionForm({ onSuccess }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    course: COURSES[0],
    amount: 5000,
  });
  const [loading, setLoading] = useState(false);
  const [touched, setTouched] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleBlur = (e) => {
    setTouched({ ...touched, [e.target.name]: true });
  };

  const showError = (field) =>
    touched[field] && !form[field]?.toString().trim().length;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));

      const res = await createEnquiry(fd);
      const { enquiry_id, amount } = res;

      onSuccess({
        enquiry_id,
        payment_id: "PENDING_MANUAL",
        course: form.course,
        amount,
      });
    } catch (err) {
      console.error(err);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-wrapper">
      <div className="form-card">
        <div className="form-header">
          <h1>Coaching Admission</h1>
          <p>Submit your details and confirm your admission at our institute.</p>
        </div>

        <div className="fee-banner">
          <div>
            <span className="fee-label">Admission Fee</span>
            <h2>₹5,000</h2>
            <p className="fee-note">
              Pay via UPI/PhonePe or at the institute counter. Admin will mark
              your payment as received.
            </p>
          </div>
          <ul className="highlights">
            <li>Limited seats per batch</li>
            <li>Priority doubt sessions</li>
            <li>Recorded + live classes (where applicable)</li>
          </ul>
        </div>

        <form className="admission-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="field">
              <label>Full Name</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Enter your full name"
                required
              />
              {showError("name") && (
                <span className="error-text">Name is required</span>
              )}
            </div>

            <div className="field">
              <label>Email</label>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="you@example.com"
                required
              />
              {showError("email") && (
                <span className="error-text">Valid email is required</span>
              )}
            </div>

            <div className="field">
              <label>WhatsApp Number</label>
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="10-digit mobile number"
                required
              />
              {showError("phone") && (
                <span className="error-text">Phone number is required</span>
              )}
            </div>

            <div className="field">
              <label>Course / Batch</label>
              <select
                name="course"
                value={form.course}
                onChange={handleChange}
                onBlur={handleBlur}
                required
              >
                {COURSES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label>Admission Fee (fixed)</label>
              <input
                name="amount"
                type="number"
                value={form.amount}
                onChange={handleChange}
                onBlur={handleBlur}
                min={5000}
                step={500}
              />
              <span className="hint-text">
                Default fee is ₹5,000. For special batches, admin may change
                this.
              </span>
            </div>
          </div>

          <div className="consent-box">
            <input type="checkbox" id="terms" required />
            <label htmlFor="terms">
              I agree to pay the admission fee via UPI/PhonePe or at the
              institute. I understand my seat is confirmed only after payment is
              marked as received.
            </label>
          </div>

          <button className="submit-btn" type="submit" disabled={loading}>
            {loading ? "Submitting..." : "Submit Admission Enquiry"}
          </button>

          <p className="secure-text">
            You will receive an Enquiry ID. Use the "Check Status" tab to track
            your admission.
          </p>
        </form>
      </div>
    </div>
  );
}

export default AdmissionForm;
