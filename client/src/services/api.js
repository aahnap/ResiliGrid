const API_URL =
    import.meta.env.VITE_API_URL ||
    'http://localhost:5000/api';

async function request(endpoint, options = {}) {
    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...options.headers,
        },
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.message || 'Something went wrong'
        );
    }

    return data;
}

export function getDashboard() {
    return request('/dashboard');
}

export function getProjects(filters = {}) {
    const params = new URLSearchParams();

    Object.entries(filters).forEach(([key, value]) => {
        if (value) {
            params.append(key, value);
        }
    });

    const query = params.toString();

    return request(`/projects${query ? `?${query}` : ''}`);
}

export function getProjectById(id) {
    return request(`/projects/${id}`);
}

export function createProject(project) {
    return request('/projects', {
        method: 'POST',
        body: JSON.stringify(project),
    });
}

export function updateProject(id, project) {
    return request(`/projects/${id}`, {
        method: 'PUT',
        body: JSON.stringify(project),
    });
}

export function deleteProject(id) {
    return request(`/projects/${id}`, {
        method: 'DELETE',
    });
}

export function getMonitoring() {
    return request('/monitoring');
}

export function refreshTelemetry() {
    return request('/monitoring/refresh', {
        method: 'POST',
    });
}