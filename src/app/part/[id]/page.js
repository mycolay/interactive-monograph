import { monographData } from '@/data/monographData';
import ChapterView from '@/components/ChapterView';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
    return monographData.map((part) => ({
        id: part.id.toString(),
    }));
}

export default async function PartPage({ params }) {
    const { id } = await params;
    const part = monographData.find((p) => p.id.toString() === id);

    if (!part) {
        notFound();
    }

    const prevPart = monographData.find(p => p.id === part.id - 1);
    const nextPart = monographData.find(p => p.id === part.id + 1);

    return (
        <div className="animate-fade-in">
            <ChapterView chapter={part} />

            <footer style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginTop: '4rem',
                paddingTop: '2rem',
                borderTop: '1px solid var(--border)'
            }}>
                {prevPart ? (
                    <Link
                        href={`/part/${prevPart.id}`}
                        style={{ textAlign: 'left' }}
                    >
                        <span style={{ display: 'block', fontSize: '0.9rem', color: '#888' }}>&larr; Previous</span>
                        <span style={{ fontSize: '1.1rem', color: '#fff' }}>{prevPart.title}</span>
                    </Link>
                ) : <div />}

                {nextPart ? (
                    <Link
                        href={`/part/${nextPart.id}`}
                        style={{ textAlign: 'right' }}
                    >
                        <span style={{ display: 'block', fontSize: '0.9rem', color: '#888' }}>Next &rarr;</span>
                        <span style={{ fontSize: '1.1rem', color: '#fff' }}>{nextPart.title}</span>
                    </Link>
                ) : <div />}
            </footer>
        </div>
    );
}
