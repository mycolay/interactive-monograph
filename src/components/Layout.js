import Navigation from './Navigation';

export default function Layout({ children }) {
    return (
        <div className="layout-container">
            <Navigation />
            <main className="main-content">
                {children}
            </main>
        </div>
    );
}
