function StatCard({
    title,
    value,
    icon: Icon,
    subtitle,
    color = 'green',
}) {
    return (
        <article className="stat-card">
            <div className="stat-card-header">
                <span>{title}</span>

                {Icon && (
                    <div className={`stat-icon ${color}`}>
                        <Icon size={21} />
                    </div>
                )}
            </div>

            <h2 className="stat-value">{value}</h2>

            {subtitle && (
                <p className="stat-subtitle">
                    {subtitle}
                </p>
            )}
        </article>
    );
}

export default StatCard;