'use client';

import React, { useRef, useEffect } from 'react';

export default function MetricVisualization() {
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

            const cols = 20;
            const rows = 10;
            const cellW = canvas.width / cols;
            const cellH = canvas.height / rows;

            ctx.strokeStyle = 'rgba(0, 240, 255, 0.3)';
            ctx.lineWidth = 1;

            for (let i = 0; i <= cols; i++) {
                for (let j = 0; j <= rows; j++) {
                    const x = i * cellW;
                    const y = j * cellH;

                    // Metric distortion effect
                    const dist = Math.sqrt(Math.pow(x - canvas.width / 2, 2) + Math.pow(y - canvas.height / 2, 2));
                    const distortion = Math.sin(dist * 0.05 - time) * 20 * Math.exp(-dist * 0.005);

                    const dx = x + distortion * (x - canvas.width / 2) / (dist + 1);
                    const dy = y + distortion * (y - canvas.height / 2) / (dist + 1);

                    // Draw horizontal lines
                    if (i < cols) {
                        const nextX = (i + 1) * cellW;
                        const nextDist = Math.sqrt(Math.pow(nextX - canvas.width / 2, 2) + Math.pow(y - canvas.height / 2, 2));
                        const nextDistortion = Math.sin(nextDist * 0.05 - time) * 20 * Math.exp(-nextDist * 0.005);
                        const nextDx = nextX + nextDistortion * (nextX - canvas.width / 2) / (nextDist + 1);

                        ctx.beginPath();
                        ctx.moveTo(dx, dy);
                        ctx.lineTo(nextDx, dy); // Simplified: connecting to next point's original Y, ideally should calculate next point fully
                        ctx.stroke();
                    }

                    // Draw vertical lines
                    if (j < rows) {
                        const nextY = (j + 1) * cellH;
                        const nextDist = Math.sqrt(Math.pow(x - canvas.width / 2, 2) + Math.pow(nextY - canvas.height / 2, 2));
                        const nextDistortion = Math.sin(nextDist * 0.05 - time) * 20 * Math.exp(-nextDist * 0.005);
                        const nextDy = nextY + nextDistortion * (nextY - canvas.height / 2) / (nextDist + 1);

                        ctx.beginPath();
                        ctx.moveTo(dx, dy);
                        ctx.lineTo(dx, nextDy);
                        ctx.stroke();
                    }
                }
            }

            // Draw "Nucleus"
            ctx.beginPath();
            ctx.arc(canvas.width / 2, canvas.height / 2, 10 + Math.sin(time * 2) * 2, 0, Math.PI * 2);
            ctx.fillStyle = '#ff0055';
            ctx.fill();
            ctx.shadowBlur = 20;
            ctx.shadowColor = '#ff0055';
            ctx.fill();
            ctx.shadowBlur = 0;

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
            <h3 style={{ color: 'var(--primary)', marginBottom: '1rem' }}>Riemann-Dirac Metric Visualization</h3>
            <canvas ref={canvasRef} style={{ width: '100%', height: '400px', borderRadius: '8px', border: '1px solid var(--border)' }} />
            <p style={{ fontSize: '0.9rem', color: '#888', marginTop: '0.5rem', textAlign: 'center' }}>
                Visual representation of space curvature induced by a heavy nucleus.
            </p>
        </div>
    );
}
