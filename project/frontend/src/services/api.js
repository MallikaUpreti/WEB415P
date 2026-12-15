
const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3000/api";

// ==============================
// TASK API FUNCTIONS
// ==============================

export async function getTasks() {
  const response = await fetch(`${API_URL}/tasks`);

  if (!response.ok) {
    throw new Error("Failed to fetch tasks");
  }

  return response.json();
}

export async function getTaskById(id) {
  if (!id || id === "undefined") {
    throw new Error("Task ID is missing.");
  }

  const response = await fetch(`${API_URL}/tasks/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch task details");
  }

  return response.json();
}

export async function createTask(taskData) {
  const response = await fetch(`${API_URL}/tasks`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(taskData)
  });

  if (!response.ok) {
    throw new Error("Failed to create task");
  }

  return response.json();
}

export async function updateTask(id, taskData) {
  if (!id || id === "undefined") {
    throw new Error("Task ID is missing.");
  }

  const response = await fetch(`${API_URL}/tasks/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(taskData)
  });

  if (!response.ok) {
    throw new Error("Failed to update task");
  }

  return response.json();
}

export async function updateTaskStatus(id, completed) {
  return updateTask(id, { completed });
}

export async function deleteTask(id) {
  if (!id || id === "undefined") {
    throw new Error("Task ID is missing.");
  }

  const response = await fetch(`${API_URL}/tasks/${id}`, {
    method: "DELETE"
  });

  if (!response.ok) {
    throw new Error("Failed to delete task");
  }

  return response.json();
}

// ==============================
// CONTACT API FUNCTIONS
// ==============================

export async function getContacts() {
  const response = await fetch(`${API_URL}/contacts`);

  if (!response.ok) {
    throw new Error("Failed to fetch contacts");
  }

  return response.json();
}

export async function getContactById(id) {
  if (!id || id === "undefined") {
    throw new Error("Contact ID is missing.");
  }

  const response = await fetch(`${API_URL}/contacts/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch contact details");
  }

  return response.json();
}

export async function createContact(contactData) {
  const response = await fetch(`${API_URL}/contacts`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(contactData)
  });

  if (!response.ok) {
    throw new Error("Failed to create contact");
  }

  return response.json();
}

export async function updateContact(id, contactData) {
  if (!id || id === "undefined") {
    throw new Error("Contact ID is missing.");
  }

  const response = await fetch(`${API_URL}/contacts/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(contactData)
  });

  if (!response.ok) {
    throw new Error("Failed to update contact");
  }

  return response.json();
}

export async function deleteContact(id) {
  if (!id || id === "undefined") {
    throw new Error("Contact ID is missing.");
  }

  const response = await fetch(`${API_URL}/contacts/${id}`, {
    method: "DELETE"
  });

  if (!response.ok) {
    throw new Error("Failed to delete contact");
  }

  return response.json();
}
