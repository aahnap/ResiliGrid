import { Pencil, Trash2 } from 'lucide-react';

import {
    formatCurrency,
    formatDate,
    formatLabel,
} from '../utils/formatters';

function ProjectTable({ projects, onEdit, onDelete }) {
    if (projects.length === 0) {
        return (
            <div className="empty-state">
                No projects found.
            </div>
        );
    }

    return (
        <div className="table-wrapper">
            <table>
                <thead>
                    <tr>
                        <th>Project Name</th>
                        <th>Location</th>
                        <th>Type</th>
                        <th>Status</th>
                        <th>Priority</th>
                        <th>Budget</th>
                        <th>Deadline</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {projects.map((project) => (
                        <tr key={project._id}>
                            <td>
                                <strong>{project.name}</strong>
                            </td>

                            <td>{project.location}</td>

                            <td>
                                {formatLabel(project.infrastructureType)}
                            </td>

                            <td>
                                <span className={`badge ${project.status}`}>
                                    {formatLabel(project.status)}
                                </span>
                            </td>

                            <td>
                                <span className={`badge ${project.priority}`}>
                                    {formatLabel(project.priority)}
                                </span>
                            </td>

                            <td>
                                {formatCurrency(project.totalBudget)}
                            </td>

                            <td>{formatDate(project.deadline)}</td>

                            <td>
                                <div className="table-actions">
                                    <button
                                        className="icon-button edit"
                                        title="Edit project"
                                        aria-label={`Edit ${project.name}`}
                                        onClick={() => onEdit(project)}
                                    >
                                        <Pencil size={17} />
                                    </button>

                                    <button
                                        className="icon-button delete"
                                        title="Delete project"
                                        aria-label={`Delete ${project.name}`}
                                        onClick={() => onDelete(project)}
                                    >
                                        <Trash2 size={17} />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default ProjectTable;