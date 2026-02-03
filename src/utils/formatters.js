import { format, parseISO } from 'date-fns';
import { id as localeId } from 'date-fns/locale';

// Format currency to IDR
export const formatCurrency = (amount) => {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(amount || 0);
};

// Format number with thousand separators
export const formatNumber = (number) => {
    return new Intl.NumberFormat('id-ID').format(number || 0);
};

// Format date to readable format
export const formatDate = (date, formatStr = 'dd MMMM yyyy') => {
    if (!date) return '-';

    try {
        const dateObj = typeof date === 'string' ? parseISO(date) : date;
        return format(dateObj, formatStr, { locale: localeId });
    } catch (error) {
        console.error('Error formatting date:', error);
        return '-';
    }
};

// Format date for input (YYYY-MM-DD)
export const formatDateForInput = (date) => {
    if (!date) return '';

    try {
        const dateObj = typeof date === 'string' ? parseISO(date) : date;
        return format(dateObj, 'yyyy-MM-dd');
    } catch (error) {
        console.error('Error formatting date for input:', error);
        return '';
    }
};

// Format relative date (e.g., "2 hari yang lalu")
export const formatRelativeDate = (date) => {
    if (!date) return '-';

    try {
        const dateObj = typeof date === 'string' ? new Date(date) : date;
        const now = new Date();
        const diffTime = now - dateObj;
        const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 0) return 'Hari ini';
        if (diffDays === 1) return 'Kemarin';
        if (diffDays < 7) return `${diffDays} hari yang lalu`;
        if (diffDays < 30) return `${Math.floor(diffDays / 7)} minggu yang lalu`;
        if (diffDays < 365) return `${Math.floor(diffDays / 30)} bulan yang lalu`;
        return `${Math.floor(diffDays / 365)} tahun yang lalu`;
    } catch (error) {
        console.error('Error formatting relative date:', error);
        return '-';
    }
};

// Get month name in Indonesian
export const getMonthName = (monthNumber) => {
    const months = [
        'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
        'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ];
    return months[monthNumber] || '';
};
