async function request(url, options) {
  let response;
  try {
    response = await fetch(url, {
      headers: { "Content-Type": "application/json" },
      ...options
    });
  } catch (err) {
    throw new Error("Cannot reach the server. Make sure the Spring Boot backend is running on port 8081.");
  }

  let data = null;
  try {
    data = await response.json();
  } catch (err) {
  }

  if (!response.ok) {
    throw new Error((data && data.error) || "Server error. Please try again.");
  }
  return data;
}

function post(url, body) {
  return request(url, { method: "POST", body: JSON.stringify(body) });
}

export function loginUser(email, password, role) {
  return post("/api/login", { email, password, role });
}

export function registerUser(name, email, phone, password, role) {
  return post("/api/register", { name, email, phone, password, role });
}

export function fetchUsers(role) {
  return request("/api/users" + (role ? "?role=" + role : ""));
}

export function fetchCasesForLawyer(lawyerId) {
  return request("/api/cases?lawyerId=" + lawyerId);
}

export function fetchCasesForClient(clientId) {
  return request("/api/cases?clientId=" + clientId);
}

export function fetchCase(caseId) {
  return request("/api/cases/" + caseId);
}

export function createCase(title, type, lawyerId, clientId, filed, hearing, description) {
  return post("/api/cases", { title, type, lawyerId, clientId, filed, hearing, description });
}

export function updateCase(caseId, title, type, status, lawyerId, clientId, filed, hearing, description) {
  return request("/api/cases/" + caseId, {
    method: "PUT",
    body: JSON.stringify({ title, type, status, lawyerId, clientId, filed, hearing, description })
  });
}

export function updateCaseStatus(caseId, status) {
  return request("/api/cases/" + caseId + "/status", {
    method: "PATCH",
    body: JSON.stringify({ status })
  });
}

export function deleteCase(caseId) {
  return request("/api/cases/" + caseId, { method: "DELETE" });
}

export function fetchStats() {
  return request("/api/stats");
}
