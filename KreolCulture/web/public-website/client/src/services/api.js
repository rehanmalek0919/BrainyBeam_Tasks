const API_BASE_URL = '/api';
export async function checkBackend() {
    const response = await fetch(`${API_BASE_URL}/health`);
    if (!response.ok) {
        throw new Error('Backend connection failed');
    }
    return await response.json();
}
export async function getStories() {
    const response = await fetch(`${API_BASE_URL}/stories`);
    const data = await response.json();
    if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to load stories");
    }
    return data.stories;
}
export async function getStoryBySlug(slug) {
    const response = await fetch(
        `${API_BASE_URL}/stories/${slug}`
    );
    const data = await response.json();
    if (!response.ok || !data.success) {
        throw new Error(data.message || "Story not found");
    }
    return data.story;
}

export async function registerUser(userData) {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(userData)
    });

    const responseText = await response.text();

    let data;

    try {
        data = JSON.parse(responseText);
    } catch {
        throw new Error(
            `Server returned an invalid response. HTTP Status: ${response.status}`
        );
    }

    if (!response.ok || !data.success) {
        throw new Error(data.message || "Registration failed.");
    }

    return data;
}

export async function loginUser(credentials) {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(credentials)
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
        throw new Error(data.message || "Login failed");
    }

    return data;
}

export async function getCurrentUser() {
    const token = localStorage.getItem("token");

    const response = await fetch(`${API_BASE_URL}/auth/me`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
        throw new Error(data.message || "Authentication failed");
    }

    return data.user;
}