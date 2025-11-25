'use client';

import React, { useRef, useEffect, useState } from 'react';

export default function ThreeDViewer({ onClose }) {
    const canvasRef = useRef(null);
    const [rotation, setRotation] = useState({ x: 0, y: 0 });
    const isDragging = useRef(false);
    const lastMouse = useRef({ x: 0, y: 0 });

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let animationFrameId;

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener('resize', resize);

        const points = [];
        // Generate "Periodic Manifold" points (Helix/Torus shape)
        for (let i = 0; i < 120; i++) {
            const t = i * 0.5;
            points.push({
                x: Math.cos(t) * 200,
                y: (i - 60) * 5,
                z: Math.sin(t) * 200,
                color: `hsl(${i * 3}, 80%, 60%)`,
                label: `Z=${i + 1}`
            });
        }

        const draw = () => {
            ctx.fillStyle = '#050508';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Grid
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
            ctx.beginPath();
            for (let i = 0; i < canvas.width; i += 50) { ctx.moveTo(i, 0); ctx.lineTo(i, canvas.height); }
            for (let i = 0; i < canvas.height; i += 50) { ctx.moveTo(0, i); ctx.lineTo(canvas.width, i); }
            ctx.stroke();

            const cx = canvas.width / 2;
            const cy = canvas.height / 2;

            // Sort points by depth
            const projectedPoints = points.map(p => {
                // Rotate Y
                let x = p.x * Math.cos(rotation.y) - p.z * Math.sin(rotation.y);
                let z = p.x * Math.sin(rotation.y) + p.z * Math.cos(rotation.y);
                // Rotate X
                let y = p.y * Math.cos(rotation.x) - z * Math.sin(rotation.x);
                z = p.y * Math.sin(rotation.x) + z * Math.cos(rotation.x);

                const scale = 1000 / (1000 + z);
                return {
                    x: cx + x * scale,
                    y: cy + y * scale,
                    scale,
                    z,
                    color: p.color,
                    label: p.label
                };
            }).sort((a, b) => b.z - a.z);

            // Draw connections
            ctx.beginPath();
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
            if (projectedPoints.length > 0) {
                ctx.moveTo(projectedPoints[0].x, projectedPoints[0].y);
                for (let i = 1; i < projectedPoints.length; i++) {
                    ctx.lineTo(projectedPoints[i].x, projectedPoints[i].y);
                }
            }
            ctx.stroke();

            // Draw points
            projectedPoints.forEach(p => {
                ctx.beginPath();
                ctx.arc(p.x, p.y, 5 * p.scale, 0, Math.PI * 2);
                ctx.fillStyle = p.color;
                ctx.fill();

                if (p.scale > 0.8) {
                    ctx.fillStyle = '#fff';
                    ctx.font = '10px Arial';
                    ctx.fillText(p.label, p.x + 8, p.y + 3);
                }
            });

            animationFrameId = requestAnimationFrame(draw);
        };

        draw();

        return () => {
            window.removeEventListener('resize', resize);
            cancelAnimationFrame(animationFrameId);
        };
    }, [rotation]);

    const handleMouseDown = (e) => {
        isDragging.current = true;
        lastMouse.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseMove = (e) => {
        if (!isDragging.current) return;
        const dx = e.clientX - lastMouse.current.x;
        const dy = e.clientY - lastMouse.current.y;
        setRotation(prev => ({
            x: prev.x + dy * 0.01,
            y: prev.y + dx * 0.01
        }));
        lastMouse.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseUp = () => {
        isDragging.current = false;
    };

    return (
        <div
            style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 1000 }}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
        >
            <canvas ref={canvasRef} style={{ display: 'block' }} />
            <button
                onClick={onClose}
                style={{
                    position: 'absolute',
                    top: '20px',
                    right: '20px',
                    background: 'rgba(0,0,0,0.5)',
                    color: 'white',
                    border: '1px solid white',
                    padding: '10px 20px',
                    borderRadius: '5px',
                    cursor: 'pointer'
                }}
            >
                Close Viewer
            </button>
            <div style={{
                position: 'absolute',
                bottom: '20px',
                left: '20px',
                color: 'white',
                pointerEvents: 'none'
            }}>
                <h3>Periodic Manifold 3D</h3>
                <p>Drag to rotate. Shows the helical structure of elements.</p>
            </div>
        </div>
    );
}
