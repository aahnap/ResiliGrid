import {
    Zap,
    LayoutDashboard,
    FolderKanban,
    Wallet,
    Package,
    ShieldAlert,
    Activity,
} from 'lucide-react';

const navigation = [
    {
        id: 'dashboard',
        label: 'Dashboard',
        icon: LayoutDashboard,
    },
    {
        id: 'projects',
        label: 'Projects',
        icon: FolderKanban,
    },
    {
        id: 'monitoring',
        label: 'Infrastructure Monitoring',
        icon: Activity,
    },
    {
        id: 'budget',
        label: 'Budget Tracking',
        icon: Wallet,
    },
    {
        id: 'materials',
        label: 'Material Inventory',
        icon: Package,
    },
    {
        id: 'risks',
        label: 'Risk Alerts',
        icon: ShieldAlert,
    },
];

function Sidebar({ activePage, setActivePage, connected }) {
    return (
        <aside className="sidebar">
            <div className="brand">
                <div className="brand-icon">
                    <Zap size={25} />
                </div>

                <div>
                    <h2>ResiliGrid</h2>
                    <p>Infrastructure Management</p>
                </div>
            </div>

            <div className="navigation-label">
                WORKSPACE
            </div>

            <nav className="navigation">
                {navigation.map((item) => {
                    const Icon = item.icon;

                    return (
                        <button
                            key={item.id}
                            type="button"
                            className={`nav-item ${
                                activePage === item.id
                                    ? 'active'
                                    : ''
                            }`}
                            onClick={() =>
                                setActivePage(item.id)
                            }
                        >
                            <Icon size={20} />
                            <span>{item.label}</span>
                        </button>
                    );
                })}
            </nav>

            <div className="sidebar-footer">
                <span
                    className={`connection-dot ${
                        connected ? 'online' : 'offline'
                    }`}
                />

                <span>
                    {connected
                        ? 'System connected'
                        : 'System disconnected'}
                </span>
            </div>
        </aside>
    );
}

export default Sidebar;