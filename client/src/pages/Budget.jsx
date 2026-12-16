import { Wallet, IndianRupee, TrendingUp, PiggyBank } from 'lucide-react';
import StatCard from '../components/StatCard';

import {
    formatCurrency,
    formatPercentage,
} from '../utils/formatters';

function Budget({ data }) {
    const { summary, projects } = data;

    return (
        <div className="page-content">
            <div className="stats-grid">
                <StatCard
                    title="Total Allocated Budget"
                    value={formatCurrency(summary.totalBudget)}
                    icon={Wallet}
                    color="blue"
                />

                <StatCard
                    title="Total Expenditure"
                    value={formatCurrency(summary.totalSpent)}
                    icon={IndianRupee}
                    color="orange"
                />

                <StatCard
                    title="Remaining Budget"
                    value={formatCurrency(summary.remainingBudget)}
                    icon={PiggyBank}
                    color={summary.remainingBudget < 0 ? 'red' : 'green'}
                />

                <StatCard
                    title="Budget Utilization"
                    value={formatPercentage(summary.budgetUtilization)}
                    icon={TrendingUp}
                    color="orange"
                />
            </div>

            <section className="panel">
                <h3>Overall Budget Utilization</h3>

                <div className="budget-progress">
                    <div
                        className={`progress-fill ${
                            summary.budgetUtilization >= 80
                                ? 'warning'
                                : ''
                        }`}
                        style={{
                            width: `${Math.min(
                                summary.budgetUtilization,
                                100
                            )}%`,
                        }}
                    />
                </div>

                <p className="panel-subtitle">
                    {formatCurrency(summary.totalSpent)} spent out of{' '}
                    {formatCurrency(summary.totalBudget)}
                </p>
            </section>

            <section className="panel">
                <h3>Project-wise Budget Tracking</h3>

                <div className="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>Project</th>
                                <th>Allocated Budget</th>
                                <th>Expenditure</th>
                                <th>Remaining</th>
                                <th>Utilization</th>
                                <th>Budget Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            {projects.map((project) => {
                                const exceeded =
                                    project.spentAmount > project.totalBudget;

                                const warning =
                                    project.budgetUtilization >= 80;

                                return (
                                    <tr key={project._id}>
                                        <td>{project.name}</td>
                                        <td>
                                            {formatCurrency(project.totalBudget)}
                                        </td>
                                        <td>
                                            {formatCurrency(project.spentAmount)}
                                        </td>
                                        <td>
                                            {formatCurrency(project.remainingBudget)}
                                        </td>
                                        <td>
                                            {formatPercentage(project.budgetUtilization)}
                                        </td>
                                        <td>
                                            <span className={`badge ${
                                                exceeded
                                                    ? 'critical'
                                                    : warning
                                                      ? 'high'
                                                      : 'low'
                                            }`}>
                                                {exceeded
                                                    ? 'Over Budget'
                                                    : warning
                                                      ? 'Near Limit'
                                                      : 'Within Budget'}
                                            </span>
                                        </td>
                                    </tr>
                                );
                            })}

                            {projects.length === 0 && (
                                <tr>
                                    <td colSpan={6}>
                                        No budget records available.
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

export default Budget;