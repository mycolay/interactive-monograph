'use client';

import React, { useRef, useEffect } from 'react';

export default function GeodesicPath() {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let animationFrameId;
        let time = 0;

        const resize = () => {
            canvas.width = canvas.parentElement.clientWidth;
            canvas.height = 400;
        };
        resize();
        window.addEventListener('resize', resize);

        const draw = () => {
            time += 0.01;
            ctx.fillStyle = '#0a0a12';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Draw potential well / manifold surface
            ctx.beginPath();
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
            for (let x = 0; x < canvas.width; x += 5) {
                const y = canvas.height / 2 + Math.sin(x * 0.02) * 50 + Math.cos(x * 0.01) * 20;
                if (x === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();

            // Draw Geodesic Path
            ctx.beginPath();
            ctx.strokeStyle = '#00f0ff';
            ctx.lineWidth = 2;
            const pathPoints = [];
            for (let x = 0; x < canvas.width; x += 2) {
                // Parametric curve representing geodesic
                const y = canvas.height / 2 + Math.sin(x * 0.02 + time) * 50;
                pathPoints.push({ x, y });
                if (x === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();

            // Draw "Electron" moving along geodesic
            const particleIndex = Math.floor((time * 50) % pathPoints.length);
            const particle = pathPoints[particleIndex];

            if (particle) {
                ctx.beginPath();
                ctx.arc(particle.x, particle.y, 6, 0, Math.PI * 2);
                ctx.fillStyle = '#fff';
                ctx.fill();
                ctx.shadowBlur = 15;
                ctx.shadowColor = '#00f0ff';
                ctx.fill();
                ctx.shadowBlur = 0;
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
            <h3 style={{ color: 'var(--primary)', marginBottom: '1rem' }}>Atomic Geodesic Path</h3>
            <canvas ref={canvasRef} style={{ width: '100%', height: '400px', borderRadius: '8px', border: '1px solid var(--border)' }} />
            <p style={{ fontSize: '0.9rem', color: '#888', marginTop: '0.5rem', textAlign: 'center' }}>
                Representation of an electron's path as a geodesic on the periodic manifold.
            </p>
        </div>
    );
}
