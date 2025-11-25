'use client';

import Link from 'next/link';
import { useState } from 'react';
import ThreeDViewer from '@/components/ThreeDViewer';
import MetricVisualization from '@/components/visualizations/MetricVisualization';

export default function Home() {
    const [show3D, setShow3D] = useState(false);

    return (
        <>
            {show3D && <ThreeDViewer onClose={() => setShow3D(false)} />}

            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '80vh',
                textAlign: 'center',
                background: 'radial-gradient(circle at center, rgba(0, 240, 255, 0.1) 0%, transparent 70%)'
            }}>
                <h1 style={{
                    fontSize: '4rem',
                    marginBottom: '1.5rem',
                    background: 'linear-gradient(to right, #fff, #aaa)',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                }}>
                    Geometric Theory of the Periodic Table
                </h1>

                <p style={{
                    fontSize: '1.2rem',
                    maxWidth: '800px',
                    color: '#888',
                    marginBottom: '3rem',
                    lineHeight: '1.8'
                }}>
                    <span style={{ display: 'block', fontSize: '1.5rem', color: '#fff', marginBottom: '0.5rem' }}>
                        This is not an alternative to the Periodic System, it is its evolution from a discrete scheme to a continuous dynamic object.
                    </span>
                    <br />
                    <span style={{ display: 'block', fontSize: '1rem', color: '#aaa' }}>
                        Mykola Melnyk, Inna Melnyk
                    </span>
                    <span style={{ display: 'block', fontSize: '0.9rem', color: '#666', marginTop: '0.2rem' }}>
                        Institute of Geotechnics, Slovak Academy of Sciences, Košice, Slovakia
                    </span>
                </p>

                <div style={{
                    width: '100%',
                    maxWidth: '800px',
                    height: '400px',
                    margin: '0 auto 3rem auto',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    background: 'rgba(0,0,0,0.3)'
                }}>
                    <MetricVisualization />
                </div>

                <div style={{ display: 'flex', gap: '1rem' }}>
                    <Link
                        href="/part/1"
                        style={{
                            padding: '1rem 2.5rem',
                            background: 'var(--primary)',
                            color: '#000',
                            fontWeight: 'bold',
                            borderRadius: '50px',
                            fontSize: '1.1rem',
                            transition: 'transform 0.2s',
                            border: 'none',
                            cursor: 'pointer'
                        }}
                    >
                        Start Reading
                    </Link>

                    <button
                        onClick={() => setShow3D(true)}
                        style={{
                            padding: '1rem 2.5rem',
                            background: 'transparent',
                            color: '#fff',
                            fontWeight: 'bold',
                            borderRadius: '50px',
                            fontSize: '1.1rem',
                            border: '1px solid rgba(255,255,255,0.2)',
                            cursor: 'pointer'
                        }}
                    >
                        Explore Visualizations
                    </button>
                </div>
            </div>
        </>
    );
}
