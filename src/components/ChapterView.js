'use client';

import React from 'react';
import MetricVisualization from './visualizations/MetricVisualization';
import GeodesicPath from './visualizations/GeodesicPath';
import PeriodicTopology from './visualizations/PeriodicTopology';
import SpinOrbitCurvature from './visualizations/SpinOrbitCurvature';

const VISUALIZATIONS = {
    'MetricVisualization': MetricVisualization,
    'GeodesicPath': GeodesicPath,
    'PeriodicTopology': PeriodicTopology,
    'SpinOrbitCurvature': SpinOrbitCurvature
};

export default function ChapterView({ chapter }) {
    if (!chapter) return <div>Chapter not found</div>;

    return (
        <article>
            <h1>{chapter.title}</h1>

            {/* Render content safely */}
            <div
                className="chapter-content"
                dangerouslySetInnerHTML={{ __html: chapter.content }}
            />

            {/* Render visualizations if any */}
            {chapter.visualizations && chapter.visualizations.length > 0 && (
                <div className="visualizations-section">
                    <h2>Interactive Demonstrations</h2>
                    {chapter.visualizations.map((vizName, index) => {
                        const VizComponent = VISUALIZATIONS[vizName];
                        return VizComponent ? (
                            <div key={index} style={{ margin: '2rem 0' }}>
                                <VizComponent />
                            </div>
                        ) : (
                            <div key={index} style={{ color: 'red' }}>Visualization {vizName} not found</div>
                        );
                    })}
                </div>
            )}
        </article>
    );
}
