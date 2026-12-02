'use client';

import { leetCodeConfig } from '@/config/LeetCode';
import { useTheme } from 'next-themes';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useEffect, useState } from 'react';

import Container from '../common/Container';
import { Button } from '../ui/button';

const ActivityCalendar = dynamic(
    () => import('react-activity-calendar').then((mod) => mod.default),
    { ssr: false },
);

type ContributionItem = {
    date: string;
    count: number;
    level: 0 | 1 | 2 | 3 | 4;
};

// Helper function to filter contributions to past year
function filterLastYear(contributions: ContributionItem[]): ContributionItem[] {
    const oneYearAgo = new Date();
    oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);

    return contributions.filter((item) => {
        const itemDate = new Date(item.date);
        return itemDate >= oneYearAgo;
    });
}

// Helper to calculate level based on count
function calculateLevel(count: number): 0 | 1 | 2 | 3 | 4 {
    if (count === 0) return 0;
    if (count === 1) return 1;
    if (count <= 3) return 2;
    if (count <= 6) return 3;
    return 4;
}



export default function LeetCode() {
    const [contributions, setContributions] = useState<ContributionItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [total, setTotal] = useState(0);
    const [hasError, setHasError] = useState(false);
    const { theme } = useTheme();

    useEffect(() => {
        async function fetchData() {
            try {
                setIsLoading(true);
                const response = await fetch(
                    `${leetCodeConfig.apiUrl}?username=${encodeURIComponent(
                        leetCodeConfig.username,
                    )}`,
                );

                if (!response.ok) {
                    throw new Error('Failed to load LeetCode data');
                }

                const data = await response.json();

                if (data.status !== 'success') {
                    throw new Error(data.message || 'Failed to load LeetCode data');
                }

                setTotal(Number(data.totalSolved) || 0);

                if (data.submissionCalendar) {
                    const calendarData = Object.entries(
                        data.submissionCalendar as Record<string, number>,
                    ).map(([timestamp, count]) => {
                        const date = new Date(Number(timestamp) * 1000);
                        const solved = Number(count);

                        return {
                            date: date.toISOString().split('T')[0],
                            count: solved,
                            level: calculateLevel(solved),
                        };
                    });

                    calendarData.sort(
                        (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
                    );

                    setContributions(filterLastYear(calendarData));
                    setHasError(false);
                    return;
                }

                throw new Error('No submission calendar returned');
            } catch (err) {
                console.error('Failed to fetch LeetCode data:', err);
                setHasError(true);
            } finally {
                setIsLoading(false);
            }
        }

        fetchData();
    }, []);

    // Group contributions by month
    const contributionsByMonth = contributions.reduce(
        (acc, item) => {
            const date = new Date(item.date);
            const key = `${date.getFullYear()}-${date.getMonth()}`;
            if (!acc[key]) {
                acc[key] = [];
            }
            acc[key].push(item);
            return acc;
        },
        {} as Record<string, ContributionItem[]>,
    );

    // Sort months
    const sortedMonths = Object.keys(contributionsByMonth).sort((a, b) => {
        const [yearA, monthA] = a.split('-').map(Number);
        const [yearB, monthB] = b.split('-').map(Number);
        return yearA === yearB ? monthA - monthB : yearA - yearB;
    });

    return (
        <Container className="mt-20">
            <div className="space-y-6">
                {/* Header */}
                <div className='flex items-center justify-between'>
                    <div>
                        <h2 className="text-2xl font-bold">{leetCodeConfig.title}</h2>
                        <p className="text-sm text-muted-foreground">
                            <Link href={leetCodeConfig.url} target="_blank" className='border border-border rounded-md px-2 py-1 border-dashed bg-muted'>{leetCodeConfig.username}</Link> {leetCodeConfig.subtitle}
                        </p>
                    </div>
                    {total > 0 && (
                        <p className="text-sm text-primary font-semibold mt-1">
                            Total: <span className="font-extrabold">{total}</span> problems solved
                        </p>
                    )}
                </div>
                {/* Content: min-height reserves space so the async calendar does not shift the page. */}
                <div className="min-h-[248px]">
                {isLoading ? (
                    <div className="flex items-center justify-center py-16">
                        <div className="text-center">
                            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                            <p className="text-sm text-muted-foreground">
                                {leetCodeConfig.loadingState.description}
                            </p>
                        </div>
                    </div>
                ) : hasError || contributions.length === 0 ? (
                    <div className="p-8 text-center text-muted-foreground border-2 border-dashed border-border rounded-xl">
                        <p className="font-medium mb-2">{leetCodeConfig.errorState.title}</p>
                        <p className="text-sm mb-4">
                            {leetCodeConfig.errorState.description}
                        </p>
                        <Button variant="outline" asChild>
                            <Link
                                href={`https://leetcode.com/${leetCodeConfig.username}`}
                                className="inline-flex items-center gap-2"
                            >
                                {leetCodeConfig.errorState.buttonText}
                            </Link>
                        </Button>
                    </div>
                ) : (
                    <div className="relative overflow-hidden">
                        <div className="relative bg-background/50 backdrop-blur-sm rounded-lg border border-dashed dark:border-white/10 border-black/20 p-6">
                            <div className="w-full overflow-x-auto flex gap-4 pb-4">
                                {sortedMonths.map((monthKey) => {
                                    const [year, month] = monthKey.split('-').map(Number);
                                    const monthName = new Date(year, month).toLocaleString('default', { month: 'short' });

                                    return (
                                        <div key={monthKey} className="flex flex-col items-center gap-2 shrink-0">
                                            <ActivityCalendar
                                                data={contributionsByMonth[monthKey]}
                                                blockSize={10}
                                                blockMargin={4}
                                                blockRadius={2}
                                                fontSize={leetCodeConfig.fontSize}
                                                colorScheme={theme === 'dark' ? 'dark' : 'light'}
                                                maxLevel={leetCodeConfig.maxLevel}
                                                hideTotalCount={true}
                                                hideColorLegend={true}
                                                hideMonthLabels={true}
                                                theme={leetCodeConfig.theme}
                                                style={{
                                                    color: 'rgb(139, 148, 158)',
                                                }}
                                            />
                                            <span className="text-xs text-muted-foreground">{monthName}</span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                )}
                </div>
            </div>
        </Container>
    );
}
