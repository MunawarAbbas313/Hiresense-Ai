import * as Sentry from '@sentry/react';

export const initSentry = () => {
    const dsn = import.meta.env.VITE_SENTRY_DSN;

    if (!dsn) {
        console.info('[Sentry] VITE_SENTRY_DSN not set — error tracking disabled');
        return;
    }

    Sentry.init({
        dsn,
        environment: import.meta.env.MODE || 'development',
        release: `hiresense-frontend@${import.meta.env.VITE_APP_VERSION || '1.0.0'}`,

        // Performance monitoring — 20% in prod, 100% in dev
        tracesSampleRate: import.meta.env.PROD ? 0.2 : 1.0,

        // Session replay — capture 10% normal, 100% on error
        replaysSessionSampleRate: 0.1,
        replaysOnErrorSampleRate: 1.0,

        integrations: [
            Sentry.browserTracingIntegration(),
            Sentry.replayIntegration(),
        ],

        // Don't report navigation or chunk load errors as they're expected
        beforeSend(event) {
            if (event.exception?.values?.[0]?.type === 'ChunkLoadError') return null;
            return event;
        },
    });

    console.info('[Sentry] Error tracking initialized');
};

// Error boundary wrapper for React components
export const SentryErrorBoundary = Sentry.ErrorBoundary;

// Capture manual errors
export const captureException = (error, context) => {
    if (import.meta.env.VITE_SENTRY_DSN) {
        Sentry.captureException(error, { extra: context });
    }
    console.error('[Error]', error, context);
};

// Set user context when they log in
export const setSentryUser = (user) => {
    if (import.meta.env.VITE_SENTRY_DSN && user) {
        Sentry.setUser({ id: user._id, email: user.email, username: user.name });
    }
};

// Clear user context on logout
export const clearSentryUser = () => {
    if (import.meta.env.VITE_SENTRY_DSN) {
        Sentry.setUser(null);
    }
};
