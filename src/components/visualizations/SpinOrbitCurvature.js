'use client';

import React, { useRef, useEffect } from 'react';

export default function SpinOrbitCurvature() {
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
            time += 0.02;
            ctx.fillStyle = '#0a0a12';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            const centerX = canvas.width / 2;
            const centerY = canvas.height / 2;
            const radius = 100;

            // Draw Orbit Path
            ctx.beginPath();
            ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
            ctx.lineWidth = 2;
            ctx.stroke();

            // Electron position
            const ex = centerX + Math.cos(time) * radius;
            const ey = centerY + Math.sin(time) * radius;

            // Draw Electron
            ctx.beginPath();
            ctx.arc(ex, ey, 8, 0, Math.PI * 2);
            ctx.fillStyle = '#00f0ff';
            ctx.fill();

            // Spin Vector (Parallel Transport)
            // In a curved space (or with Thomas precession), the vector rotates as it moves
            // Here we simulate this rotation relative to the radius vector
            const spinAngle = time * 1.5; // Rotates faster than orbit
            const vecLen = 40;
            const vx = Math.cos(spinAngle) * vecLen;
            const vy = Math.sin(spinAngle) * vecLen;

            ctx.beginPath();
            ctx.moveTo(ex, ey);
            ctx.lineTo(ex + vx, ey + vy);
            ctx.strokeStyle = '#ff0055';
            ctx.lineWidth = 3;
            ctx.stroke();

            // Arrow head
            ctx.beginPath();
            ctx.arc(ex + vx, ey + vy, 3, 0, Math.PI * 2);
            ctx.fillStyle = '#ff0055';
            ctx.fill();

            // Label
            ctx.fillStyle = '#fff';
            ctx.font = '12px Inter';
            ctx.fillText("Spin Vector", ex + vx + 5, ey + vy);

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
            <h3 style={{ color: 'var(--primary)', marginBottom: '1rem' }}>Spin-Orbit Coupling as Curvature</h3>
            <canvas ref={canvasRef} style={{ width: '100%', height: '400px', borderRadius: '8px', border: '1px solid var(--border)' }} />
            <p style={{ fontSize: '0.9rem', color: '#888', marginTop: '0.5rem', textAlign: 'center' }}>
                Visualization of the spin vector rotating due to parallel transport in a curved field (Thomas precession).
            </p>
        </div>
    );
}
