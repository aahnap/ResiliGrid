import { useState, useEffect } from 'react';
import { Search, Plus } from 'lucide-react';

import ProjectTable from '../components/ProjectTable';
import ProjectForm from '../components/ProjectForm';

import {
    getProjects,
    createProject,
    updateProject,
    deleteProject,
} from '../services/api';

function Projects({ onDataChange }) {
    const [projects, setProjects] = useState([]);
    const [search, setSearch] = useState('');
    const [status, setStatus] = useState('');
    const [priority, setPriority] = useState('');
    const [infrastructureType, setInfrastructureType] = useState('');

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const [showForm, setShowForm] = useState(false);
    const [editingProject, setEditingProject] = useState(null);
    const [refreshKey, setRefreshKey] = useState(0);

    useEffect(() => {
        let cancelled = false;

        async function loadProjects() {
            try {
                setLoading(true);
                setError('');

                const data = await getProjects({
                    search,
                    status,
                    priority,
                    infrastructureType,
                });

                if (!cancelled) {
                    setProjects(data);
                }
            } catch (err) {
                if (!cancelled) {
                    setError(err.message);
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        const timer = setTimeout(loadProjects, 300);

        return () => {
            cancelled = true;
            clearTimeout(timer);
        };
    }, [
        search,
        status,
        priority,
        infrastructureType,
        refreshKey,
    ]);

    function openCreateForm() {
        setEditingProject(null);
        setShowForm(true);
    }

    function openEditForm(project) {
        setEditingProject(project);
        setShowForm(true);
    }

    async function handleSave(payload) {
        if (editingProject) {
            await updateProject(editingProject._id, payload);
            setSuccess('Project updated successfully.');
        } else {
            await createProject(payload);
            setSuccess('Project created successfully.');
        }

        setRefreshKey((previous) => previous + 1);
        onDataChange();
    }

    async function handleDelete(project) {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${project.name}"?`
        );

        if (!confirmed) return;

        try {
            setError('');
            await deleteProject(project._id);
            setSuccess('Project deleted successfully.');
            setRefreshKey((previous) => previous + 1);
            onDataChange();
        } catch (err) {
            setError(err.message);
        }
    }

    function clearFilters() {
        setSearch('');
        setStatus('');
        setPriority('');
        setInfrastructureType('');
    }

    return (
        <div className="page-content">
            {error && (
                <div className="error-message">{error}</div>
            )}

            {success && (
                <div className="success-message">
                    {success}

                    <button onClick={() => setSuccess('')}>
                        Dismiss
                    </button>
                </div>
            )}

            <section className="panel">
                <div className="panel-header">
                    <div>
                        <h3>Infrastructure Projects</h3>
                        <p className="panel-subtitle">
                            Manage and monitor all registered projects
                        </p>
                    </div>

                    <button
                        className="primary-button"
                        onClick={openCreateForm}
                    >
                        <Plus size={18} />
                        New Project
                    </button>
                </div>

                <div className="filters">
                    <div className="search-input">
                        <Search size={18} />

                        <input
                            placeholder="Search name or location..."
                            aria-label="Search projects"
                            value={search}
                            onChange={(event) =>
                                setSearch(event.target.value)
                            }
                        />
                    </div>

                    <select
                        aria-label="Filter by status"
                        value={status}
                        onChange={(event) =>
                            setStatus(event.target.value)
                        }
                    >
                        <option value="">All Statuses</option>
                        <option value="planning">Planning</option>
                        <option value="active">Active</option>
                        <option value="completed">Completed</option>
                        <option value="on-hold">On Hold</option>
                    </select>

                    <select
                        aria-label="Filter by priority"
                        value={priority}
                        onChange={(event) =>
                            setPriority(event.target.value)
                        }
                    >
                        <option value="">All Priorities</option>
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                        <option value="critical">Critical</option>
                    </select>

                    <select
                        aria-label="Filter by infrastructure type"
                        value={infrastructureType}
                        onChange={(event) =>
                            setInfrastructureType(event.target.value)
                        }
                    >
                        <option value="">All Types</option>
                        <option value="transmission">Transmission</option>
                        <option value="distribution">Distribution</option>
                        <option value="substation">Substation</option>
                        <option value="generation">Generation</option>
                    </select>

                    <button
                        className="secondary-button"
                        onClick={clearFilters}
                    >
                        Clear Filters
                    </button>
                </div>

                <p className="results-count">
                    {projects.length} project(s) found
                </p>

                {loading ? (
                    <div className="empty-state">
                        Loading projects...
                    </div>
                ) : (
                    <ProjectTable
                        projects={projects}
                        onEdit={openEditForm}
                        onDelete={handleDelete}
                    />
                )}
            </section>

            {showForm && (
                <ProjectForm
                    project={editingProject}
                    onSave={handleSave}
                    onClose={() => setShowForm(false)}
                />
            )}
        </div>
    );
}

export default Projects;