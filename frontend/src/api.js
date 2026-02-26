const API_BASE = "http://localhost:8000"; // change to backend URL in production

export async function createEnquiry(formData) {
  const res = await fetch(`${API_BASE}/api/enquiry`, {
    method: "POST",
    body: formData,
  });
  if (!res.ok) throw new Error("Failed to create enquiry");
  return res.json();
}

export async function fetchEnquiries() {
  const res = await fetch(`${API_BASE}/api/enquiries`);
  if (!res.ok) throw new Error("Failed to fetch enquiries");
  return res.json();
}

export async function updateEnquiryStatus(id, payment_status, payment_reference) {
  const body = { payment_status };
  if (payment_reference) body.payment_reference = payment_reference;
  const res = await fetch(`${API_BASE}/api/enquiries/${id}/status`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error("Failed to update status");
  return res.json();
}

export async function lookupEnquiryStatus(enquiry_id, phone) {
  const url = new URL(`${API_BASE}/api/enquiry-status`);
  url.searchParams.set("enquiry_id", enquiry_id);
  url.searchParams.set("phone", phone);
  const res = await fetch(url);
  if (!res.ok) throw new Error("Not found");
  return res.json();
}

export async function adminLogin(username, password) {
  const body = new URLSearchParams();
  body.append("username", username);
  body.append("password", password);

  const res = await fetch(`${API_BASE}/api/admin/login`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  if (!res.ok) throw new Error("Invalid credentials");
  return res.json();
}
