import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { RouterView } from './components/RouterView';
import { Scroller } from './components/Scroller';
import { Skeleton } from './components/Skeleton';
import { GlobalConfig } from './config/global';
import { MenuConfig } from './config/menu';
import { RouterConfig } from './config/router';

export const App = () => {
    const { name: authorName } = GlobalConfig.author_settings;
    const { base, title, copyright } = GlobalConfig.site_settings;

    return (
        <>
            <div className="mx-auto flex min-h-screen w-[calc(100%-2.5rem)] max-w-[46rem] flex-col [&_a:hover]:underline [&_a]:underline-offset-4">
                <Header baseUrl={base} title={title} links={MenuConfig} />

                <main className="min-w-0 flex-1 py-[clamp(2rem,6vw,4rem)] [&_h1]:font-editorial [&_h1]:text-[clamp(1.8rem,4vw,2.4rem)] [&_h1]:font-semibold [&_h1]:leading-tight">
                    <RouterView
                        appName={title}
                        routes={RouterConfig.routes}
                        suspense={<Skeleton />}
                    />
                </main>

                <Footer author={authorName} copyright={copyright} />
            </div>

            <Scroller />
        </>
    );
};
