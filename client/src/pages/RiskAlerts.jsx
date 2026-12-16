import {
    ShieldAlert,
    AlertTriangle,
    Clock,
    CheckCircle,
} from 'lucide-react';

import StatCard from '../components/StatCard';

import {
    formatLabel,
    formatDate,
} from '../utils/formatters';

function RiskAlerts({ data }) {
    const { summary, alerts, projects } = data;

    const criticalAlerts = alerts.filter(
        (alert) => alert.severity === 'critical'
    ).length;

    return (
        <div className="page-content">
            <div className="stats-grid">
                <StatCard
                    title="At-Risk Projects"
                    value={summary.atRiskProjects}
                    icon={ShieldAlert}
                    color="red"
                />

                <StatCard
                    title="Total Risk Alerts"
                    value={alerts.length}
                    icon={AlertTriangle}
                    color="orange"
                />

                <StatCard
                    title="Critical Alerts"
                    value={criticalAlerts}
                    icon={ShieldAlert}
                    color="red"
                />

                <StatCard
                    title="Delayed Projects"
                    value={summary.delayedProjects}
                    icon={Clock}
                    color="orange"
                />
            </div>

            <section className="panel">
                <h3>Active Risk Alerts</h3>

                <p className="panel-subtitle">
                    Automatically identified budget, deadline
                    and material risks.
                </p>

                {alerts.length === 0 ? (
                    <div className="empty-state">
                        <CheckCircle size={30} />
                        <p>No risk alerts detected.</p>
                    </div>
                ) : (
                    <div className="alert-list">
                        {alerts.map((alert, index) => (
                            <article
                                className={`risk-alert ${alert.severity}`}
                                key={`${alert.projectId}-${index}`}
                            >
                                <ShieldAlert size={24} />

                                <div className="risk-alert-content">
                                    <strong>{alert.projectName}</strong>

                                    <p>{alert.message}</p>

                                    <small>
                                        {alert.location} ·{' '}
                                        {formatLabel(alert.type)}
                                    </small>
                                </div>

                                <span className={`badge ${alert.severity}`}>
                                    {formatLabel(alert.severity)}
                                </span>
                            </article>
                        ))}
                    </div>
                )}
            </section>

            <section className="panel">
                <h3>Project Risk Assessment</h3>

                <div className="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>Project</th>
                                <th>Status</th>
                                <th>Deadline</th>
                                <th>Days Remaining</th>
                                <th>Risk Level</th>
                            </tr>
                        </thead>

                        <tbody>
                            {projects.map((project) => (
                                <tr key={project._id}>
                                    <td>{project.name}</td>

                                    <td>
                                        {formatLabel(project.status)}
                                    </td>

                                    <td>
                                        {formatDate(project.deadline)}
                                    </td>

                                    <td>
                                        {project.daysRemaining == null
                                            ? 'Not specified'
                                            : project.daysRemaining < 0
                                              ? `${Math.abs(
                                                    project.daysRemaining
                                                )} days past deadline`
                                              : `${project.daysRemaining} days`}
                                    </td>

                                    <td>
                                        <span className={`badge ${project.riskLevel}`}>
                                            {formatLabel(project.riskLevel)}
                                        </span>
                                    </td>
                                </tr>
                            ))}

                            {projects.length === 0 && (
                                <tr>
                                    <td colSpan={5}>
                                        No projects available.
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

export default RiskAlerts;