import { useState, useEffect } from 'react';
import { GlassCard } from '../components/GlassCard';
import { Slider } from '../components/Slider';
import { Modal } from '../components/Modal';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceArea } from 'recharts';

const CRASH_SCENARIOS = {
    dotcom: {
        id: 'dotcom',
        name: 'The 2000 Dot-com Bubble Burst',
        description: 'Tech stocks were universally praised as the future, reaching absurd valuations. When the bubble burst, high-risk equity plummeted over 3 years.',
        returns: {
            stocks: [-0.091, -0.119, -0.221, 0.287, 0.109], // simplified 2000-2004 approx
            bonds: [0.116, 0.084, 0.102, 0.041, 0.043],
            real_estate: [0.08, 0.09, 0.05, 0.12, 0.15],
            cash: [0.06, 0.04, 0.02, 0.01, 0.01]
        }
    },
    financial_crisis: {
        id: 'financial_crisis',
        name: 'The 2008 Great Financial Crisis',
        description: 'A global banking crash triggered by sub-prime mortgages. Real estate and stocks fell off a cliff simultaneously, making diversification extremely difficult.',
        returns: {
            stocks: [0.055, -0.37, 0.265, 0.151, 0.021], // 2007-2011 approx S&P
            bonds: [0.07, 0.052, -0.02, 0.065, 0.078],
            real_estate: [-0.15, -0.30, 0.05, 0.08, 0.12], // RE getting hammered
            cash: [0.05, 0.02, 0.00, 0.00, 0.00]
        }
    },
    covid: {
        id: 'covid',
        name: 'The 2020 COVID Shock',
        description: 'A sudden, violent global lockdown. Markets crashed over 30% in weeks, but aggressive government intervention led to one of the fastest recoveries in history.',
        returns: {
            stocks: [0.315, 0.184, 0.287, -0.181, 0.242], // 2019-2023 
            bonds: [0.087, 0.075, -0.015, -0.13, 0.055],
            real_estate: [0.10, 0.05, 0.20, -0.10, -0.05],
            cash: [0.02, 0.00, 0.00, 0.01, 0.04] // interest rates rising at end
        }
    }
};

export function CrashMinigame() {
    const [scenarioId, setScenarioId] = useState('financial_crisis');
    const [allocations, setAllocations] = useState({ stocks: 60, bonds: 40, real_estate: 0, cash: 0 });
    const [chartData, setChartData] = useState([]);
    const [isInfoOpen, setIsInfoOpen] = useState(false);

    const scenario = CRASH_SCENARIOS[scenarioId];
    const total = Object.values(allocations).reduce((sum, val) => sum + val, 0);

    const handleAllocationChange = (asset, newValue) => {
        setAllocations(prev => ({ ...prev, [asset]: newValue }));
    };

    const balanceAllocations = () => {
        if (total === 100) return;
        if (total === 0) {
            setAllocations({ stocks: 25, bonds: 25, real_estate: 25, cash: 25 });
            return;
        }
        const ratio = 100 / total;
        setAllocations({
            stocks: Math.round(allocations.stocks * ratio),
            bonds: Math.round(allocations.bonds * ratio),
            real_estate: Math.round(allocations.real_estate * ratio),
            cash: Math.round(allocations.cash * ratio)
        });
    };

    const calculateSimulation = () => {
        const data = [];
        let baseValue = 10000;
        let portfolioValue = 10000;

        data.push({ year: 'Start', base: baseValue, portfolio: portfolioValue });

        const yearsLength = scenario.returns.stocks.length;

        for (let i = 0; i < yearsLength; i++) {
            // Calculate Baseline (100% Stocks for comparison of risk)
            const stockRet = scenario.returns.stocks[i];
            baseValue *= (1 + stockRet);

            // Calculate Portfolio
            let portRet = 0;
            Object.entries(allocations).forEach(([asset, weight]) => {
                portRet += scenario.returns[asset][i] * (weight / 100);
            });
            portfolioValue *= (1 + portRet);

            data.push({
                year: `Year ${i + 1}`,
                base: Math.round(baseValue),
                portfolio: Math.round(portfolioValue)
            });
        }
        setChartData(data);
    };

    useEffect(() => {
        calculateSimulation();
    }, [scenarioId, allocations]);

    // calculate max drawdown of portfolio vs base
    const maxDrawdown = (dataKey) => {
        let maxVal = chartData[0]?.[dataKey] || 10000;
        let md = 0;
        chartData.forEach(p => {
            if (p[dataKey] > maxVal) maxVal = p[dataKey];
            const dd = (maxVal - p[dataKey]) / maxVal;
            if (dd > md) md = dd;
        });
        return md * 100;
    };

    const portDrawdown = maxDrawdown('portfolio');
    const baseDrawdown = maxDrawdown('base');

    return (
        <div className="animate-fade-in" style={{ padding: '2rem 0' }}>
            <div style={{ marginBottom: '2rem' }}>
                <div className="flex-between">
                    <div>
                        <h2 style={{ fontSize: '2.5rem' }}>Survive the <span className="text-gradient">Crash</span></h2>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                            <p className="text-secondary" style={{ fontSize: '1.2rem', margin: 0 }}>
                                Build a portfolio to weather history's worst financial disasters.
                            </p>
                            <button className="btn" style={{ padding: '0.4rem 0.8rem', fontSize: '0.9rem' }} onClick={() => setIsInfoOpen(true)}>
                                How this works ℹ️
                            </button>
                        </div>
                    </div>
                    {/* Scenario Selector */}
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        {Object.values(CRASH_SCENARIOS).map(s => (
                            <button
                                key={s.id}
                                className={`btn ${scenarioId === s.id ? 'btn-primary' : ''}`}
                                onClick={() => setScenarioId(s.id)}
                            >
                                {s.id === 'dotcom' && 'Dot-com'}
                                {s.id === 'financial_crisis' && '2008 Crash'}
                                {s.id === 'covid' && 'COVID Shock'}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <GlassCard style={{ marginBottom: '2rem', borderLeft: '4px solid var(--accent-purple)' }}>
                <h3>{scenario.name}</h3>
                <p className="text-secondary" style={{ margin: 0 }}>{scenario.description}</p>
            </GlassCard>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
                {/* Preparation Sliders */}
                <GlassCard>
                    <div className="flex-between" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
                        <h3 style={{ margin: 0 }}>Your Allocation</h3>
                        <div style={{ color: total === 100 ? 'var(--text-secondary)' : '#f43f5e', fontWeight: 'bold' }}>
                            {total}% {total !== 100 && <button className="btn" style={{ padding: '0.2rem 0.6rem', fontSize: '0.7rem' }} onClick={balanceAllocations}>Fix</button>}
                        </div>
                    </div>

                    <Slider label="Stocks" value={allocations.stocks} onChange={(val) => handleAllocationChange('stocks', val)} colorVar="--asset-stocks" />
                    <Slider label="Bonds" value={allocations.bonds} onChange={(val) => handleAllocationChange('bonds', val)} colorVar="--asset-bonds" />
                    <Slider label="Real Estate" value={allocations.real_estate} onChange={(val) => handleAllocationChange('real_estate', val)} colorVar="--asset-realestate" />
                    <Slider label="Cash" value={allocations.cash} onChange={(val) => handleAllocationChange('cash', val)} colorVar="--asset-cash" />
                </GlassCard>

                {/* Crash Outcome */}
                <GlassCard>
                    <div className="flex-between" style={{ marginBottom: '1.5rem' }}>
                        <h3>Crash Simulation Results</h3>
                        <div className="text-secondary" style={{ fontSize: '0.9rem' }}>$10,000 Invested</div>
                    </div>
                    <div style={{ height: '350px', width: '100%' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                                <XAxis dataKey="year" stroke="var(--text-secondary)" tick={{ fill: 'var(--text-secondary)' }} />
                                <YAxis
                                    stroke="var(--text-secondary)"
                                    tick={{ fill: 'var(--text-secondary)' }}
                                    tickFormatter={(val) => `$${(val / 1000).toFixed(0)}k`}
                                />
                                <Tooltip
                                    contentStyle={{ backgroundColor: 'var(--bg-color)', borderColor: 'var(--border)', borderRadius: 'var(--radius-sm)' }}
                                    itemStyle={{ color: 'var(--text-primary)' }}
                                    formatter={(value, name) => [`$${value.toLocaleString()}`, name === 'base' ? '100% Stocks' : 'Your Portfolio']}
                                />
                                <Line type="monotone" dataKey="base" stroke="#f43f5e" strokeWidth={2} strokeDasharray="5 5" dot={false} name="base" />
                                <Line type="monotone" dataKey="portfolio" stroke="var(--accent-blue)" strokeWidth={4} dot={{ fill: 'var(--bg-color)', stroke: 'var(--accent-blue)', strokeWidth: 2, r: 4 }} activeDot={{ r: 8 }} name="portfolio" />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>

                    <div style={{ marginTop: '2rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', borderTop: '1px solid var(--border)', paddingTop: '1.5rem' }}>
                        <div className="glass-panel" style={{ padding: '1rem', background: 'rgba(244, 63, 94, 0.05)' }}>
                            <div className="text-secondary" style={{ fontSize: '0.9rem' }}>100% Stocks Max Loss</div>
                            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#f43f5e' }}>
                                -{baseDrawdown.toFixed(1)}%
                            </div>
                        </div>
                        <div className="glass-panel" style={{ padding: '1rem', background: 'rgba(59, 130, 246, 0.05)' }}>
                            <div className="text-secondary" style={{ fontSize: '0.9rem' }}>Your Portfolio Max Loss</div>
                            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--accent-blue)' }}>
                                -{portDrawdown.toFixed(1)}%
                            </div>
                        </div>
                    </div>
                </GlassCard>
            </div>

            <Modal isOpen={isInfoOpen} onClose={() => setIsInfoOpen(false)} title="Behind the Numbers: Survive the Crash">
                <p>This minigame uses simplified historical data around major market crashes to teach the concept of <strong>Drawdown</strong>.</p>
                <ul>
                    <li><strong>Drawdown:</strong> The percentage decline from the peak value of your portfolio to its lowest point during a crash. It is the ultimate measure of "gut-wrenching risk".</li>
                    <li><strong>100% Stocks:</strong> While stocks grow the most long term, you can see here why many people panic-sell—enduring a 30% to 50% loss over several years is incredibly hard to stomach.</li>
                    <li><strong>Diversification:</strong> By adding non-correlated assets (like Bonds during the Dot-com crash, or Cash during the Financial Crisis), you lower your maximum drawdown, making the ride much smoother at the cost of some overall return.</li>
                </ul>
            </Modal>
        </div>
    );
}
