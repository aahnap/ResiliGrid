import { Package, AlertTriangle, CheckCircle } from 'lucide-react';
import StatCard from '../components/StatCard';
import { formatCurrency } from '../utils/formatters';

function Materials({ data }) {
    const materials = data.projects.flatMap((project) =>
        (project.materials || []).map((material, index) => ({
            ...material,
            key: `${project._id}-${index}`,
            projectName: project.name,
            shortage: Math.max(
                material.requiredQuantity - material.availableQuantity,
                0
            ),
        }))
    );

    const shortageCount = materials.filter(
        (material) => material.shortage > 0
    ).length;

    return (
        <div className="page-content">
            <div className="stats-grid">
                <StatCard
                    title="Material Records"
                    value={materials.length}
                    icon={Package}
                    color="blue"
                />

                <StatCard
                    title="Materials With Shortages"
                    value={shortageCount}
                    icon={AlertTriangle}
                    color="red"
                />

                <StatCard
                    title="Sufficient Materials"
                    value={materials.length - shortageCount}
                    icon={CheckCircle}
                    color="green"
                />
            </div>

            <section className="panel">
                <h3>Material Inventory</h3>

                <p className="panel-subtitle">
                    Track material availability and project requirements.
                    Edit the corresponding project to update inventory.
                </p>

                <div className="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>Material</th>
                                <th>Project</th>
                                <th>Required</th>
                                <th>Available</th>
                                <th>Shortage</th>
                                <th>Cost per Unit</th>
                                <th>Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            {materials.map((material) => (
                                <tr key={material.key}>
                                    <td>
                                        <strong>{material.name}</strong>
                                    </td>

                                    <td>{material.projectName}</td>

                                    <td>
                                        {material.requiredQuantity} {material.unit}
                                    </td>

                                    <td>
                                        {material.availableQuantity} {material.unit}
                                    </td>

                                    <td>
                                        {material.shortage} {material.unit}
                                    </td>

                                    <td>
                                        {formatCurrency(material.costPerUnit)}
                                    </td>

                                    <td>
                                        <span className={`badge ${
                                            material.shortage > 0
                                                ? 'critical'
                                                : 'low'
                                        }`}>
                                            {material.shortage > 0
                                                ? 'Shortage'
                                                : 'Sufficient'}
                                        </span>
                                    </td>
                                </tr>
                            ))}

                            {materials.length === 0 && (
                                <tr>
                                    <td colSpan={7}>
                                        No materials registered.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    );
}

export default Materials;