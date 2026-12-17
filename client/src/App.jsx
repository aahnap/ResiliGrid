import { useState, useEffect, useCallback } from 'react';
import { RefreshCw, AlertCircle } from 'lucide-react';

import Sidebar from './components/Sidebar';

import Dashboard from './pages/Dashboard';
import Projects from './pages/Projects';
import Budget from './pages/Budget';
import Materials from './pages/Materials';
import RiskAlerts from './pages/RiskAlerts';
import Monitoring from './pages/Monitoring';

import { getDashboard } from './services/api';

import './App.css';

const pageDetails = {
    dashboard: {
        title: 'Dashboard Overview',
        description: 'Monitor your power grid infrastructure projects.',
    },
    projects: {
        title: 'Project Management',
        description: 'Create, manage and track infrastructure projects.',
    },
    monitoring: {
        title: 'Infrastructure Monitoring',
        description: 'Monitor simulated energy readings and equipment availability.',
    },
    budget: {
        title: 'Budget Tracking',
        description: 'Monitor project budgets and expenditure.',
    },
    materials: {
        title: 'Material Inventory',
        description: 'Track material requirements and availability.',
    },
    risks: {
        title: 'Risk Alerts',
        description: 'Identify and monitor potential project risks.',
    },
};

function App() {
    const [activePage, setActivePage] = useState('dashboard');
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [connected, setConnected] = useState(false);
    const [lastUpdated, setLastUpdated] = useState(null);

    const loadDashboard = useCallback(async () => {
        try {
            setLoading(true);
            setError('');

            const result = await getDashboard();

            setData(result);
            setConnected(true);
            setLastUpdated(new Date());
        } catch (err) {
            setConnected(false);
            setError(
                err.message ||
                'Unable to connect to the backend server.'
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadDashboard();
    }, [loadDashboard]);

    function renderPage() {
        if (activePage === 'projects') {
            return <Projects onDataChange={loadDashboard} />;
        }

        if (activePage === 'monitoring') {
            return <Monitoring />;
        }

        if (!data && loading) {
            return (
                <div className="loading-state">
                    <div className="spinner" />
                    <p>Loading ResiliGrid...</p>
                </div>
            );
        }

        if (!data) {
            return (
                <div className="empty-state">
                    Dashboard data is unavailable.
                    Please check the backend connection.
                </div>
            );
        }

        switch (activePage) {
            case 'budget':
                return <Budget data={data} />;

            case 'materials':
                return <Materials data={data} />;

            case 'risks':
                return <RiskAlerts data={data} />;

            default:
                return (
                    <Dashboard
                        data={data}
                        setActivePage={setActivePage}
                    />
                );
        }
    }

    return (
        <div className="app-layout">
            <Sidebar
                activePage={activePage}
                setActivePage={setActivePage}
                connected={connected}
            />

            <main className="main-content">
                <header className="topbar">
                    <div>
                        <span className="eyebrow">
                            POWER GRID OPERATIONS
                        </span>

                        <h1>{pageDetails[activePage].title}</h1>

                        <p>{pageDetails[activePage].description}</p>
                    </div>

                    {activePage !== 'monitoring' && (
                        <div className="header-actions">
                            {lastUpdated && (
                                <span className="last-updated">
                                    Updated at{' '}
                                    {lastUpdated.toLocaleTimeString('en-IN')}
                                </span>
                            )}

                            <button
                                className="secondary-button"
                                onClick={loadDashboard}
                                disabled={loading}
                            >
                                <RefreshCw
                                    size={17}
                                    className={loading ? 'rotating' : ''}
                                />
                                Refresh
                            </button>
                        </div>
                    )}
                </header>

                {error && activePage !== 'monitoring' && (
                    <div className="error-message connection-error">
                        <AlertCircle size={20} />

                        <div>
                            <strong>Backend connection error</strong>
                            <p>{error}</p>
                        </div>

                        <button
                            className="secondary-button"
                            onClick={loadDashboard}
                        >
                            Retry
                        </button>
                    </div>
                )}

                {renderPage()}

                <footer className="main-footer">
                    ResiliGrid &middot; Power Grid Infrastructure Management System
                </footer>
            </main>
        </div>
    );
}

export default App;