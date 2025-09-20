export function format(date: Date | string, formatString: string): string {
    const d = typeof date === 'string' ? new Date(date) : date;

    if (formatString === 'MMM dd, yyyy') {
        return d.toLocaleDateString('en-US', {
            month: 'short',
            day: '2-digit',
            year: 'numeric',
        });
    }

    if (formatString === 'PPP') {
        return d.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    }

    // Default format
    return d.toLocaleDateString();
}
