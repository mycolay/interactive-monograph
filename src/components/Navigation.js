'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { monographData } from '@/data/monographData';


export default function Navigation() {
    // We can use usePathname to highlight the active link if we convert this to a client component
    // For now, let's keep it simple or make it a client component if needed. 
    // Since we want active state, let's assume this will be used in a way that supports it, 
    // or we can just render the links.

    return (
        <nav className="sidebar">
            <div className="sidebar-title">
                <Link href="/">
                    Geometric Periodic Table
                </Link>
            </div>
            <ul className="nav-list">
                {monographData.map((part) => (
                    <li key={part.id} className="nav-item">
                        <Link
                            href={`/part/${part.id}`}
                            className="nav-link"
                        >
                            {part.title}
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
