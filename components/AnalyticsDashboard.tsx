'use client';

import { useMemo } from 'react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
} from 'recharts';
import { IBook } from '@/types/book';

interface AnalyticsDashboardProps {
    books: IBook[];
}

const PIE_COLORS = [
    '#C8830A', '#2D7A8C', '#6B9479', '#8B4513', '#1A4A5A',
    '#F0A500', '#A8C5B0', '#D4A855', '#334155', '#22D3EE',
];

export default function AnalyticsDashboard({ books }: AnalyticsDashboardProps) {
    // Books completed per month (last 12 months)
    const monthlyData = useMemo(() => {
        const now = new Date();
        const months: { month: string; count: number }[] = [];

        for (let i = 11; i >= 0; i--) {
            const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
            const label = d.toLocaleString('default', { month: 'short' });
            const year = d.getFullYear();
            const month = d.getMonth();

            const count = books.filter((b) => {
                if (b.status !== 'completed') return false;
                const bookDate = new Date(b.updatedAt);
                return bookDate.getFullYear() === year && bookDate.getMonth() === month;
            }).length;

            months.push({ month: label, count });
        }

        return months;
    }, [books]);

    // Tag / genre distribution
    const tagData = useMemo(() => {
        const tagCounts: Record<string, number> = {};
        books.forEach((b) => {
            b.tags.forEach((tag) => {
                tagCounts[tag] = (tagCounts[tag] || 0) + 1;
            });
        });

        return Object.entries(tagCounts)
            .sort(([, a], [, b]) => b - a)
            .slice(0, 8)
            .map(([name, value]) => ({ name, value }));
    }, [books]);

    // Reading goal — simple: completed this year
    const yearlyGoal = useMemo(() => {
        const thisYear = new Date().getFullYear();
        const completed = books.filter((b) => {
            if (b.status !== 'completed') return false;
            return new Date(b.updatedAt).getFullYear() === thisYear;
        }).length;
        const goal = 24; // Default goal
        const pct = Math.min(completed / goal, 1);
        return { completed, goal, pct };
    }, [books]);

    // Rating distribution
    const ratingData = useMemo(() => {
        const counts = [0, 0, 0, 0, 0]; // 1-5 stars
        books.forEach((b) => {
            if (b.rating && b.rating >= 1 && b.rating <= 5) {
                counts[b.rating - 1]++;
            }
        });
        return counts.map((count, i) => ({ stars: `${i + 1}★`, count }));
    }, [books]);

    if (books.length < 2) return null;

    const circumference = 2 * Math.PI * 42;
    const dashOffset = circumference * (1 - yearlyGoal.pct);

    return (
        <div style={{ marginBottom: '2rem' }}>
            {/* Section header */}
            <div style={{ marginBottom: '1.25rem' }}>
                <p
                    style={{
                        fontSize: '0.7rem',
                        fontWeight: 600,
                        letterSpacing: '0.2em',
                        textTransform: 'uppercase',
                        color: 'var(--amber)',
                        marginBottom: '0.25rem',
                    }}
                >
                    Insights
                </p>
                <h2
                    style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 'clamp(1.125rem, 2vw, 1.5rem)',
                        fontWeight: 700,
                        color: 'var(--navy)',
                    }}
                >
                    Reading Analytics
                </h2>
            </div>

            {/* Charts grid */}
            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(18rem, 1fr))',
                    gap: '1rem',
                }}
            >
                {/* Bar chart — monthly completions */}
                <div
                    className="card"
                    style={{ padding: '1.25rem', overflow: 'hidden' }}
                >
                    <h3
                        style={{
                            fontSize: '0.8125rem',
                            fontWeight: 600,
                            color: 'var(--navy)',
                            marginBottom: '1rem',
                            fontFamily: 'var(--font-display)',
                        }}
                    >
                        📈 Books Completed (12 months)
                    </h3>
                    <ResponsiveContainer width="100%" height={180}>
                        <BarChart data={monthlyData} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--cream-border)" vertical={false} />
                            <XAxis
                                dataKey="month"
                                tick={{ fontSize: 10, fill: 'var(--muted)' }}
                                axisLine={false}
                                tickLine={false}
                            />
                            <YAxis
                                tick={{ fontSize: 10, fill: 'var(--muted)' }}
                                axisLine={false}
                                tickLine={false}
                                allowDecimals={false}
                            />
                            <Tooltip
                                contentStyle={{
                                    background: 'var(--card-bg)',
                                    border: '1px solid var(--card-border)',
                                    borderRadius: '6px',
                                    fontSize: '0.75rem',
                                }}
                            />
                            <Bar
                                dataKey="count"
                                fill="var(--amber)"
                                radius={[4, 4, 0, 0]}
                                maxBarSize={24}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* Pie chart — tag distribution */}
                {tagData.length > 0 && (
                    <div
                        className="card"
                        style={{ padding: '1.25rem', overflow: 'hidden' }}
                    >
                        <h3
                            style={{
                                fontSize: '0.8125rem',
                                fontWeight: 600,
                                color: 'var(--navy)',
                                marginBottom: '1rem',
                                fontFamily: 'var(--font-display)',
                            }}
                        >
                            🏷️ Tag Distribution
                        </h3>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <ResponsiveContainer width="50%" height={180}>
                                <PieChart>
                                    <Pie
                                        data={tagData}
                                        dataKey="value"
                                        nameKey="name"
                                        cx="50%"
                                        cy="50%"
                                        outerRadius={70}
                                        innerRadius={35}
                                        paddingAngle={2}
                                    >
                                        {tagData.map((_, i) => (
                                            <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        contentStyle={{
                                            background: 'var(--card-bg)',
                                            border: '1px solid var(--card-border)',
                                            borderRadius: '6px',
                                            fontSize: '0.75rem',
                                        }}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                            <div
                                style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '0.25rem',
                                    flex: 1,
                                }}
                            >
                                {tagData.slice(0, 5).map((tag, i) => (
                                    <div
                                        key={tag.name}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.375rem',
                                            fontSize: '0.7rem',
                                            color: 'var(--muted)',
                                        }}
                                    >
                                        <span
                                            style={{
                                                width: '8px',
                                                height: '8px',
                                                borderRadius: '2px',
                                                background: PIE_COLORS[i],
                                                flexShrink: 0,
                                            }}
                                        />
                                        {tag.name} ({tag.value})
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* Reading Goal Ring */}
                <div
                    className="card"
                    style={{
                        padding: '1.25rem',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                    }}
                >
                    <h3
                        style={{
                            fontSize: '0.8125rem',
                            fontWeight: 600,
                            color: 'var(--navy)',
                            marginBottom: '1rem',
                            fontFamily: 'var(--font-display)',
                            alignSelf: 'flex-start',
                        }}
                    >
                        🎯 Yearly Reading Goal
                    </h3>
                    <svg width="120" height="120" viewBox="0 0 100 100">
                        {/* Background ring */}
                        <circle
                            cx="50"
                            cy="50"
                            r="42"
                            fill="none"
                            stroke="var(--cream-border)"
                            strokeWidth="8"
                        />
                        {/* Progress ring */}
                        <circle
                            cx="50"
                            cy="50"
                            r="42"
                            fill="none"
                            stroke="var(--amber)"
                            strokeWidth="8"
                            strokeLinecap="round"
                            strokeDasharray={circumference}
                            strokeDashoffset={dashOffset}
                            transform="rotate(-90 50 50)"
                            style={{ transition: 'stroke-dashoffset 0.8s ease' }}
                        />
                        {/* Center text */}
                        <text
                            x="50"
                            y="46"
                            textAnchor="middle"
                            style={{
                                fontSize: '1.25rem',
                                fontWeight: 700,
                                fill: 'var(--navy)',
                                fontFamily: 'var(--font-display)',
                            }}
                        >
                            {yearlyGoal.completed}
                        </text>
                        <text
                            x="50"
                            y="60"
                            textAnchor="middle"
                            style={{
                                fontSize: '0.5rem',
                                fill: 'var(--muted)',
                                textTransform: 'uppercase',
                                letterSpacing: '0.1em',
                            }}
                        >
                            of {yearlyGoal.goal} books
                        </text>
                    </svg>
                    <p
                        style={{
                            fontSize: '0.75rem',
                            color: 'var(--muted)',
                            marginTop: '0.75rem',
                            textAlign: 'center',
                        }}
                    >
                        {Math.round(yearlyGoal.pct * 100)}% complete this year
                    </p>
                </div>

                {/* Rating distribution */}
                {ratingData.some((r) => r.count > 0) && (
                    <div
                        className="card"
                        style={{ padding: '1.25rem', overflow: 'hidden' }}
                    >
                        <h3
                            style={{
                                fontSize: '0.8125rem',
                                fontWeight: 600,
                                color: 'var(--navy)',
                                marginBottom: '1rem',
                                fontFamily: 'var(--font-display)',
                            }}
                        >
                            ⭐ Your Ratings
                        </h3>
                        <ResponsiveContainer width="100%" height={160}>
                            <BarChart data={ratingData} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="var(--cream-border)" vertical={false} />
                                <XAxis
                                    dataKey="stars"
                                    tick={{ fontSize: 11, fill: 'var(--muted)' }}
                                    axisLine={false}
                                    tickLine={false}
                                />
                                <YAxis
                                    tick={{ fontSize: 10, fill: 'var(--muted)' }}
                                    axisLine={false}
                                    tickLine={false}
                                    allowDecimals={false}
                                />
                                <Tooltip
                                    contentStyle={{
                                        background: 'var(--card-bg)',
                                        border: '1px solid var(--card-border)',
                                        borderRadius: '6px',
                                        fontSize: '0.75rem',
                                    }}
                                />
                                <Bar
                                    dataKey="count"
                                    fill="var(--sage)"
                                    radius={[4, 4, 0, 0]}
                                    maxBarSize={32}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                )}
            </div>
        </div>
    );
}
