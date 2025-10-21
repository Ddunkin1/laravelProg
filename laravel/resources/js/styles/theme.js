// CampusConnect Design System
export const theme = {
    // Colors
    colors: {
        primary: '#6f4c9a',
        primaryLight: '#8b7ab8',
        primaryLighter: '#ede7f3',
        background: '#faf8fc',
        text: '#140d1b',
        textMuted: '#6b7280',
        border: '#dacfe7',
        borderLight: '#e5e7eb',
        white: '#ffffff',
        success: '#10b981',
        warning: '#f59e0b',
        danger: '#ef4444',
        info: '#3b82f6',
    },
    
    // Typography
    typography: {
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
        fontSize: {
            xs: '0.75rem',
            sm: '0.875rem',
            base: '1rem',
            lg: '1.125rem',
            xl: '1.25rem',
            '2xl': '1.5rem',
            '3xl': '1.875rem',
        },
        fontWeight: {
            normal: '400',
            medium: '500',
            semibold: '600',
            bold: '700',
        },
    },
    
    // Spacing
    spacing: {
        xs: '0.25rem',
        sm: '0.5rem',
        md: '1rem',
        lg: '1.5rem',
        xl: '2rem',
        '2xl': '3rem',
    },
    
    // Border Radius
    borderRadius: {
        sm: '6px',
        md: '8px',
        lg: '12px',
        full: '9999px',
    },
    
    // Shadows
    shadows: {
        sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
    },
    
    // Component Styles
    components: {
        card: {
            backgroundColor: '#ffffff',
            border: '1px solid #dacfe7',
            borderRadius: '12px',
            padding: '1.5rem',
        },
        button: {
            primary: {
                backgroundColor: '#6f4c9a',
                color: '#ffffff',
                padding: '0.5rem 1.5rem',
                borderRadius: '8px',
                fontWeight: '500',
                border: 'none',
            },
            secondary: {
                backgroundColor: '#ede7f3',
                color: '#6f4c9a',
                padding: '0.5rem 1.5rem',
                borderRadius: '8px',
                fontWeight: '500',
                border: 'none',
            },
        },
        input: {
            padding: '0.75rem',
            borderRadius: '8px',
            border: '1px solid #dacfe7',
            fontSize: '0.875rem',
        },
        tab: {
            active: {
                backgroundColor: '#6f4c9a',
                color: '#ffffff',
                borderRadius: '8px',
                fontWeight: '600',
            },
            inactive: {
                backgroundColor: 'transparent',
                color: '#140d1b',
                borderRadius: '8px',
                fontWeight: '400',
            },
        },
    },
};

export default theme;
