import Layout from '@/components/Layout';
import './globals.css';

export const metadata = {
    title: 'Geometric Periodic Table',
    description: 'Interactive Monograph on the Geometric Theory of the Periodic Table',
};

import Script from 'next/script';

export default function RootLayout({ children }) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body suppressHydrationWarning>
                <Script
                    src="https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js"
                    strategy="afterInteractive"
                    id="MathJax-script"
                />
                <Script id="MathJax-config" strategy="afterInteractive">
                    {`
                        window.MathJax = {
                            tex: {
                                inlineMath: [['$', '$'], ['\\\\(', '\\\\)']],
                                displayMath: [['$$', '$$'], ['\\\\[', '\\\\]']],
                                processEscapes: true
                            }
                        };
                    `}
                </Script>
                <Layout>{children}</Layout>
            </body>
        </html>
    );
}
