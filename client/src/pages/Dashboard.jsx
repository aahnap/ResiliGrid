import {
    FolderKanban,
    Activity,
    CheckCircle,
    ShieldAlert,
    Wallet,
    Package,
} from 'lucide-react';

import {
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
} from 'recharts';

import StatCard from '../components/StatCard';
import {
    formatCurrency,
    formatLabel,
    formatPercentage,
} from '../utils/formatters';

const RISK_COLORS = {
    low: '#10b981',
    medium: '#eab308',
    high: '#f97316',
    critical: '#dc2626',
};

function Dashboard({ data, setActivePage }) {
    const {
        summary,
        riskDistribution,
        statusDistribution,
        projects,
        alerts,
    } = data;

    const riskData = Object.entries(riskDistribution)
        .map(([name, value]) => ({
            name: formatLabel(name),
            value,
            color: RISK_COLORS[name],
        }))
        .filter((item) => item.value > 0);

    const statusData = Object.entries(statusDistribution)
        .map(([name, value]) => ({
            name: formatLabel(name),
            projects: value,
        }));

    const budgetData = [
        {
            name: 'Budget',
            Allocated: summary.totalBudget,
            Spent: summary.totalSpent,
        },
    ];

    return (
        <div className="page-content">
            <div className="stats-grid">
                <StatCard
                    title="Total Projects"
                    value={summary.totalProjects}
                    icon={FolderKanban}
                    subtitle="Registered infrastructure projects"
                    color="blue"
                />

                <StatCard
                    title="Active Projects"
                    value={summary.activeProjects}
                    icon={Activity}
                    subtitle="Currently in progress"
                    color="green"
                />

                <StatCard
                    title="Completed Projects"
                    value={summary.completedProjects}
                    icon={CheckCircle}
                    subtitle="Successfully completed"
                    color="green"
                />

                <StatCard
                    title="At-Risk Projects"
                    value={summary.atRiskProjects}
                    icon={ShieldAlert}
                    subtitle="Require attention"
                    color="red"
                />

                <StatCard
                    title="Budget Utilization"
                    value={formatPercentage(
                        summary.budgetUtilization
                    )}
                    icon={Wallet}
                    subtitle={`${formatCurrency(
                        summary.totalSpent
                    )} spent`}
                    color="orange"
                />

                <StatCard
                    title="Material Shortages"
                    value={summary.projectsWithMaterialShortages}
                    icon={Package}
                    subtitle="Projects affected"
                    color="orange"
                />
            </div>

            <div className="charts-grid">
                <section className="panel">
                    <h3>Budget Overview</h3>
                    <p className="panel-subtitle">
                        Allocated budget compared to expenditure
                    </p>

                    <ResponsiveContainer width="100%" height={260}>
                        <BarChart data={budgetData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis
                                tickFormatter={(value) =>
                                    `${value / 100000}L`
                                }
                            />
                            <Tooltip formatter={formatCurrency} />
                            <Legend />
                            <Bar
                                dataKey="Allocated"
                                fill="#059669"
                                radius={[5, 5, 0, 0]}
                            />
                            <Bar
                                dataKey="Spent"
                                fill="#94a3b8"
                                radius={[5, 5, 0, 0]}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </section>

                <section className="panel">
                    <h3>Risk Distribution</h3>
                    <p className="panel-subtitle">
                        Current project risk levels
                    </p>

                    {riskData.length > 0 ? (
                        <ResponsiveContainer
                            width="100%"
                            height={260}
                        >
                            <PieChart>
                                <Pie
                                    data={riskData}
                                    dataKey="value"
                                    nameKey="name"
                                    innerRadius={55}
                                    outerRadius={90}
                                    paddingAngle={3}
                                >
                                    {riskData.map((item) => (
                                        <Cell
                                            key={item.name}
                                            fill={item.color}
                                        />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    ) : (
                        <div className="empty-state">
                            No risk data available
                        </div>
                    )}
                </section>

                <section className="panel">
                    <h3>Project Status</h3>
                    <p className="panel-subtitle">
                        Projects by current status
                    </p>

                    <ResponsiveContainer width="100%" height={260}>
                        <BarChart data={statusData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis allowDecimals={false} />
                            <Tooltip />
                            <Bar
                                dataKey="projects"
                                fill="#0d9488"
                                radius={[5, 5, 0, 0]}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </section>

                <section className="panel">
                    <div className="panel-header">
                        <h3>Recent Risk Alerts</h3>

                        <button
                            className="text-button"
                            onClick={() => setActivePage('risks')}
                        >
                            View all
                        </button>
                    </div>

                    {alerts.length === 0 ? (
                        <div className="empty-state">
                            No risk alerts detected
                        </div>
                    ) : (
                        <div className="alert-list">
                            {alerts.slice(0, 4).map((alert, index) => (
                                <div
                                    className="alert-item"
                                    key={`${alert.projectId}-${index}`}
                                >
                                    <ShieldAlert size={20} />

                                    <div>
                                        <strong>
                                            {alert.projectName}
                                        </strong>
                                        <p>{alert.message}</p>
                                    </div>

                                    <span
                                        className={`badge ${alert.severity}`}
                                    >
                                        {formatLabel(alert.severity)}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </section>
            </div>

            <section className="panel">
                <div className="panel-header">
                    <h3>Recent Projects</h3>

                    <button
                        className="text-button"
                        onClick={() => setActivePage('projects')}
                    >
                        View all projects
                    </button>
                </div>

                <div className="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>Project</th>
                                <th>Location</th>
                                <th>Status</th>
                                <th>Budget</th>
                                <th>Risk</th>
                            </tr>
                        </thead>

                        <tbody>
                            {projects.slice(0, 5).map((project) => (
                                <tr key={project._id}>
                                    <td>{project.name}</td>
                                    <td>{project.location}</td>
                                    <td>
                                        <span
                                            className={`badge ${project.status}`}
                                        >
                                            {formatLabel(project.status)}
                                        </span>
                                    </td>
                                    <td>
                                        {formatCurrency(project.totalBudget)}
                                    </td>
                                    <td>
                                        <span
                                            className={`badge ${project.riskLevel}`}
                                        >
                                            {formatLabel(project.riskLevel)}
                                        </span>
                                    </td>
                                </tr>
                            ))}

                            {projects.length === 0 && (
                                <tr>
                                    <td colSpan={5}>
                                        No projects available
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

export default Dashboard;