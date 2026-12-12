
const API_URL = "http://localhost:3000/api";

// ==============================
// TASK API FUNCTIONS
// ==============================

// Get all tasks
export async function getTasks() {
  const response = await fetch(`${API_URL}/tasks`);

  if (!response.ok) {
    throw new Error("Failed to fetch tasks");
  }

  return response.json();
}

// Get one task
export async function getTaskById(id) {
  const response = await fetch(`${API_URL}/tasks/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch task details");
  }

  return response.json();
}

// Create a task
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

// Update a task
export async function updateTask(id, taskData) {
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

// Update task completion status
export async function updateTaskStatus(id, completed) {
  return updateTask(id, { completed });
}

// Delete a task
export async function deleteTask(id) {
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

// Get all contacts
export async function getContacts() {
  const response = await fetch(`${API_URL}/contacts`);

  if (!response.ok) {
    throw new Error("Failed to fetch contacts");
  }

  return response.json();
}

// Get one contact
export async function getContactById(id) {
  const response = await fetch(`${API_URL}/contacts/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch contact details");
  }

  return response.json();
}

// Create a contact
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

// Update a contact
export async function updateContact(id, contactData) {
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

// Delete a contact
export async function deleteContact(id) {
  const response = await fetch(`${API_URL}/contacts/${id}`, {
    method: "DELETE"
  });

  if (!response.ok) {
    throw new Error("Failed to delete contact");
  }

  return response.json();
}
