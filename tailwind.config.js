module.exports = {
    content: [
        "./pages/*.{html,js}",
        "./index.html",
        "./js/*.js",
        "./components/*.html"
    ],
    theme: {
        extend: {
            colors: {
                // Primary Colors - Rosa Fuerte
                primary: {
                    DEFAULT: "#d9537a", // rosa-fuerte
                    50: "#fdf2f5", // rosa-fuerte-50
                    100: "#fce7ed", // rosa-fuerte-100
                    200: "#f9d0dc", // rosa-fuerte-200
                    300: "#f4a8c0", // rosa-fuerte-300
                    400: "#ed7ba0", // rosa-fuerte-400
                    500: "#d9537a", // rosa-fuerte-500
                    600: "#c24057", // rojo-vino
                    700: "#a33548", // rosa-fuerte-700
                    800: "#872d3c", // rosa-fuerte-800
                    900: "#712835", // rosa-fuerte-900
                },
                // Secondary Colors - Rojo Vino
                secondary: {
                    DEFAULT: "#c24057", // rojo-vino
                    50: "#fdf2f4", // rojo-vino-50
                    100: "#fce7ea", // rojo-vino-100
                    200: "#f9d0d7", // rojo-vino-200
                    300: "#f4a8b8", // rojo-vino-300
                    400: "#ed7b94", // rojo-vino-400
                    500: "#c24057", // rojo-vino-500
                    600: "#a33548", // rojo-vino-600
                    700: "#872d3c", // rojo-vino-700
                    800: "#712835", // rojo-vino-800
                    900: "#5f242e", // rojo-vino-900
                },
                // Accent Colors
                accent: {
                    DEFAULT: "#e8739a", // rosa-accent
                    50: "#fef7fa", // rosa-accent-50
                    100: "#fdeef3", // rosa-accent-100
                    200: "#fcdde8", // rosa-accent-200
                    300: "#f9bdd4", // rosa-accent-300
                    400: "#f394b7", // rosa-accent-400
                    500: "#e8739a", // rosa-accent-500
                    600: "#d55582", // rosa-accent-600
                    700: "#b8456b", // rosa-accent-700
                    800: "#973a58", // rosa-accent-800
                    900: "#7d334c", // rosa-accent-900
                },
                // Background Colors
                background: "#ffffff", // white
                surface: {
                    DEFAULT: "#f8f9fa", // gray-50
                    100: "#f1f3f4", // gray-100
                    200: "#e9ecef", // gray-200
                    300: "#dee2e6", // gray-300
                },
                // Text Colors
                text: {
                    primary: "#2d3748", // gray-800
                    secondary: "#718096", // gray-500
                    muted: "#a0aec0", // gray-400
                    light: "#cbd5e0", // gray-300
                },
                // Status Colors
                success: {
                    DEFAULT: "#38a169", // green-600
                    50: "#f0fff4", // green-50
                    100: "#c6f6d5", // green-100
                    500: "#48bb78", // green-500
                },
                warning: {
                    DEFAULT: "#d69e2e", // yellow-600
                    50: "#fffff0", // yellow-50
                    100: "#fefcbf", // yellow-100
                    500: "#ecc94b", // yellow-500
                },
                error: {
                    DEFAULT: "#e53e3e", // red-600
                    50: "#fed7d7", // red-50
                    100: "#feb2b2", // red-100
                    500: "#f56565", // red-500
                },
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                inter: ['Inter', 'sans-serif'],
                accent: ['Playfair Display', 'serif'],
                playfair: ['Playfair Display', 'serif'],
            },
            fontSize: {
                'xs': ['0.75rem', {
                    lineHeight: '1rem'
                }],
                'sm': ['0.875rem', {
                    lineHeight: '1.25rem'
                }],
                'base': ['1rem', {
                    lineHeight: '1.5rem'
                }],
                'lg': ['1.125rem', {
                    lineHeight: '1.75rem'
                }],
                'xl': ['1.25rem', {
                    lineHeight: '1.75rem'
                }],
                '2xl': ['1.5rem', {
                    lineHeight: '2rem'
                }],
                '3xl': ['1.875rem', {
                    lineHeight: '2.25rem'
                }],
                '4xl': ['2.25rem', {
                    lineHeight: '2.5rem'
                }],
                '5xl': ['3rem', {
                    lineHeight: '1.2'
                }],
                '6xl': ['3.75rem', {
                    lineHeight: '1.1'
                }],
            },
            spacing: {
                '18': '4.5rem',
                '88': '22rem',
                '128': '32rem',
            },
            boxShadow: {
                'soft': '0 4px 12px rgba(217, 83, 122, 0.1)',
                'medium': '0 8px 24px rgba(217, 83, 122, 0.15)',
                'strong': '0 16px 48px rgba(217, 83, 122, 0.2)',
                'primary': '0 4px 12px rgba(217, 83, 122, 0.25)',
                'secondary': '0 4px 12px rgba(194, 64, 87, 0.25)',
            },
            borderRadius: {
                'xl': '0.75rem',
                '2xl': '1rem',
                '3xl': '1.5rem',
            },
            animation: {
                'fade-in': 'fadeIn 0.5s ease-in-out',
                'slide-up': 'slideUp 0.5s ease-out',
                'slide-down': 'slideDown 0.5s ease-out',
                'scale-in': 'scaleIn 0.3s ease-out',
            },
            keyframes: {
                fadeIn: {
                    '0%': {
                        opacity: '0'
                    },
                    '100%': {
                        opacity: '1'
                    },
                },
                slideUp: {
                    '0%': {
                        transform: 'translateY(20px)',
                        opacity: '0'
                    },
                    '100%': {
                        transform: 'translateY(0)',
                        opacity: '1'
                    },
                },
                slideDown: {
                    '0%': {
                        transform: 'translateY(-20px)',
                        opacity: '0'
                    },
                    '100%': {
                        transform: 'translateY(0)',
                        opacity: '1'
                    },
                },
                scaleIn: {
                    '0%': {
                        transform: 'scale(0.95)',
                        opacity: '0'
                    },
                    '100%': {
                        transform: 'scale(1)',
                        opacity: '1'
                    },
                },
            },
            transitionDuration: {
                '300': '300ms',
                '400': '400ms',
                '600': '600ms',
            },
            transitionTimingFunction: {
                'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
            },
        },
    },
    plugins: [],
}