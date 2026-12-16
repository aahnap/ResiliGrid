export function formatCurrency(amount = 0) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0,
    }).format(amount);
}

export function formatDate(date) {
    if (!date) return 'Not specified';

    return new Date(date).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        timeZone: 'UTC',
    });
}

export function formatLabel(value = '') {
    return String(value)
        .replace(/-/g, ' ')
        .replace(/\b\w/g, (char) => char.toUpperCase());
}

export function formatPercentage(value = 0) {
    return `${Number(value).toFixed(1)}%`;
}