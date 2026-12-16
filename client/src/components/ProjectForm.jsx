import { useState } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';

const emptyMaterial = {
    name: '',
    requiredQuantity: 0,
    availableQuantity: 0,
    unit: 'units',
    costPerUnit: 0,
};

const emptyProject = {
    name: '',
    description: '',
    location: '',
    infrastructureType: 'transmission',
    status: 'planning',
    priority: 'medium',
    startDate: '',
    deadline: '',
    totalBudget: '',
    spentAmount: 0,
    materials: [],
};

function ProjectForm({ project, onSave, onClose }) {
    const [form, setForm] = useState(() =>
        project
            ? {
                  ...emptyProject,
                  ...project,
                  startDate: project.startDate?.slice(0, 10) || '',
                  deadline: project.deadline?.slice(0, 10) || '',
                  materials: project.materials || [],
              }
            : { ...emptyProject }
    );

    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    function handleChange(event) {
        const { name, value } = event.target;

        setForm((previous) => ({
            ...previous,
            [name]: value,
        }));
    }

    function addMaterial() {
        setForm((previous) => ({
            ...previous,
            materials: [
                ...previous.materials,
                { ...emptyMaterial },
            ],
        }));
    }

    function removeMaterial(index) {
        setForm((previous) => ({
            ...previous,
            materials: previous.materials.filter(
                (_, i) => i !== index
            ),
        }));
    }

    function updateMaterial(index, field, value) {
        setForm((previous) => ({
            ...previous,
            materials: previous.materials.map((material, i) =>
                i === index
                    ? { ...material, [field]: value }
                    : material
            ),
        }));
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setError('');

        if (
            form.startDate &&
            form.deadline &&
            form.deadline < form.startDate
        ) {
            setError('Deadline cannot be before the start date.');
            return;
        }

        const payload = {
            name: form.name.trim(),
            description: form.description,
            location: form.location.trim(),
            infrastructureType: form.infrastructureType,
            status: form.status,
            priority: form.priority,
            startDate: form.startDate || null,
            deadline: form.deadline || null,
            totalBudget: Number(form.totalBudget),
            spentAmount: Number(form.spentAmount),
            materials: form.materials.map((material) => ({
                name: material.name.trim(),
                requiredQuantity: Number(material.requiredQuantity),
                availableQuantity: Number(material.availableQuantity),
                costPerUnit: Number(material.costPerUnit),
                unit: material.unit,
            })),
        };

        try {
            setSaving(true);
            await onSave(payload);
            onClose();
        } catch (err) {
            setError(err.message);
        } finally {
            setSaving(false);
        }
    }

    return (
        <div className="modal-overlay">
            <section
                className="modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="project-form-title"
            >
                <div className="modal-header">
                    <h2 id="project-form-title">
                        {project ? 'Edit Project' : 'Create New Project'}
                    </h2>

                    <button
                        className="icon-button"
                        onClick={onClose}
                        disabled={saving}
                        aria-label="Close form"
                    >
                        <X size={22} />
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    {error && (
                        <div className="error-message" role="alert">
                            {error}
                        </div>
                    )}

                    <h3 className="form-section-title">
                        Project Information
                    </h3>

                    <div className="form-grid">
                        <label>
                            Project Name *
                            <input
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                required
                            />
                        </label>

                        <label>
                            Location *
                            <input
                                name="location"
                                value={form.location}
                                onChange={handleChange}
                                required
                            />
                        </label>

                        <label>
                            Infrastructure Type
                            <select
                                name="infrastructureType"
                                value={form.infrastructureType}
                                onChange={handleChange}
                            >
                                <option value="transmission">
                                    Transmission
                                </option>
                                <option value="distribution">
                                    Distribution
                                </option>
                                <option value="substation">
                                    Substation
                                </option>
                                <option value="generation">
                                    Generation
                                </option>
                            </select>
                        </label>

                        <label>
                            Status
                            <select
                                name="status"
                                value={form.status}
                                onChange={handleChange}
                            >
                                <option value="planning">Planning</option>
                                <option value="active">Active</option>
                                <option value="completed">Completed</option>
                                <option value="on-hold">On Hold</option>
                            </select>
                        </label>

                        <label>
                            Priority
                            <select
                                name="priority"
                                value={form.priority}
                                onChange={handleChange}
                            >
                                <option value="low">Low</option>
                                <option value="medium">Medium</option>
                                <option value="high">High</option>
                                <option value="critical">Critical</option>
                            </select>
                        </label>

                        <label>
                            Start Date
                            <input
                                type="date"
                                name="startDate"
                                value={form.startDate}
                                onChange={handleChange}
                            />
                        </label>

                        <label>
                            Deadline
                            <input
                                type="date"
                                name="deadline"
                                value={form.deadline}
                                min={form.startDate || undefined}
                                onChange={handleChange}
                            />
                        </label>

                        <label className="full-width">
                            Description
                            <textarea
                                name="description"
                                value={form.description}
                                onChange={handleChange}
                                rows={3}
                            />
                        </label>
                    </div>

                    <h3 className="form-section-title">
                        Budget Information
                    </h3>

                    <div className="form-grid">
                        <label>
                            Total Budget (₹) *
                            <input
                                type="number"
                                name="totalBudget"
                                min="0"
                                step="0.01"
                                value={form.totalBudget}
                                onChange={handleChange}
                                required
                            />
                        </label>

                        <label>
                            Spent Amount (₹)
                            <input
                                type="number"
                                name="spentAmount"
                                min="0"
                                step="0.01"
                                value={form.spentAmount}
                                onChange={handleChange}
                                required
                            />
                        </label>
                    </div>

                    <div className="panel-header">
                        <h3 className="form-section-title">
                            Material Requirements
                        </h3>

                        <button
                            type="button"
                            className="secondary-button"
                            onClick={addMaterial}
                        >
                            <Plus size={16} />
                            Add Material
                        </button>
                    </div>

                    {form.materials.map((material, index) => (
                        <div className="material-form" key={index}>
                            <div className="panel-header">
                                <strong>Material {index + 1}</strong>

                                <button
                                    type="button"
                                    className="icon-button delete"
                                    onClick={() => removeMaterial(index)}
                                    aria-label={`Remove material ${index + 1}`}
                                >
                                    <Trash2 size={17} />
                                </button>
                            </div>

                            <div className="form-grid">
                                <label>
                                    Material Name *
                                    <input
                                        value={material.name}
                                        onChange={(event) =>
                                            updateMaterial(
                                                index,
                                                'name',
                                                event.target.value
                                            )
                                        }
                                        required
                                    />
                                </label>

                                <label>
                                    Unit
                                    <select
                                        value={material.unit}
                                        onChange={(event) =>
                                            updateMaterial(
                                                index,
                                                'unit',
                                                event.target.value
                                            )
                                        }
                                    >
                                        <option value="units">Units</option>
                                        <option value="kg">Kilograms</option>
                                        <option value="m">Meters</option>
                                        <option value="liters">Liters</option>
                                    </select>
                                </label>

                                {[
                                    ['requiredQuantity', 'Required Quantity'],
                                    ['availableQuantity', 'Available Quantity'],
                                    ['costPerUnit', 'Cost per Unit (₹)'],
                                ].map(([field, label]) => (
                                    <label key={field}>
                                        {label}
                                        <input
                                            type="number"
                                            min="0"
                                            step="any"
                                            value={material[field]}
                                            onChange={(event) =>
                                                updateMaterial(
                                                    index,
                                                    field,
                                                    event.target.value
                                                )
                                            }
                                            required
                                        />
                                    </label>
                                ))}
                            </div>
                        </div>
                    ))}

                    <div className="modal-footer">
                        <button
                            type="button"
                            className="secondary-button"
                            onClick={onClose}
                            disabled={saving}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="primary-button"
                            disabled={saving}
                        >
                            {saving
                                ? 'Saving...'
                                : project
                                  ? 'Update Project'
                                  : 'Create Project'}
                        </button>
                    </div>
                </form>
            </section>
        </div>
    );
}

export default ProjectForm;