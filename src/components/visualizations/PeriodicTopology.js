'use client';

import React, { useRef, useEffect } from 'react';

export default function PeriodicTopology() {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let animationFrameId;
        let angle = 0;

        const resize = () => {
            canvas.width = canvas.parentElement.clientWidth;
            canvas.height = 400;
        };
        resize();
        window.addEventListener('resize', resize);

        const draw = () => {
            angle += 0.01;
            ctx.fillStyle = '#0a0a12';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            const centerX = canvas.width / 2;
            const centerY = canvas.height / 2;
            const radius = 100;
            const height = 300;
            const turns = 4;

            // Draw Helix
            for (let t = 0; t < turns * Math.PI * 2; t += 0.1) {
                // 3D coordinates
                const x = Math.cos(t + angle) * radius;
                const z = Math.sin(t + angle) * radius;
                const y = (t / (turns * Math.PI * 2)) * height - height / 2;

                // Perspective projection
                const scale = 300 / (300 + z);
                const x2d = centerX + x * scale;
                const y2d = centerY + y * scale;
                const size = 4 * scale;

                // Color based on "element type" (position in loop)
                const hue = (t * 50) % 360;
                ctx.fillStyle = `hsl(${hue}, 70%, 50%)`;

                // Draw point
                ctx.beginPath();
                ctx.arc(x2d, y2d, size, 0, Math.PI * 2);
                ctx.fill();
            }

            animationFrameId = requestAnimationFrame(draw);
        };

        draw();

        return () => {
            window.removeEventListener('resize', resize);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <div className="visualization-container">
            <h3 style={{ color: 'var(--primary)', marginBottom: '1rem' }}>Periodic Topology (Helix)</h3>
            <canvas ref={canvasRef} style={{ width: '100%', height: '400px', borderRadius: '8px', border: '1px solid var(--border)' }} />
            <p style={{ fontSize: '0.9rem', color: '#888', marginTop: '0.5rem', textAlign: 'center' }}>
                The periodic table represented as a continuous helix in 3D space.
            </p>
        </div>
    );
}
