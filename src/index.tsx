import './index.css';

import { NuqsAdapter } from 'nuqs/adapters/react';
import ReactDOM from 'react-dom/client';
import { ErrorBoundary } from 'react-error-boundary';

import { App } from './App';
import { Error } from './components/Error';
import { RouterWrapper } from './components/RouterWrapper';
import { RouterConfig } from './config/router';

const targetNode = document.getElementById('root')!;
const mountBlog = () =>
    ReactDOM.createRoot(targetNode).render(
        <ErrorBoundary fallback={<Error />}>
            <NuqsAdapter>
                <RouterWrapper mode={RouterConfig.mode} basename={RouterConfig.basename}>
                    <App />
                </RouterWrapper>
            </NuqsAdapter>
        </ErrorBoundary>
    );

// The location check may finish before or after this bundle loads.
if (targetNode.hidden) {
    document.addEventListener('blog:open', mountBlog, { once: true });
} else {
    mountBlog();
}
