import { useState, useEffect } from 'react';
import { GlassCard } from '../components/GlassCard';
import { Slider } from '../components/Slider';
import { Modal } from '../components/Modal';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Mock simulation data generation based on allocations
function generateSimulationData(allocations, years = 10) {
    const data = [];
    let currentPortfolioValue = 10000;

    // Base assumptions
    const returns = {
        stocks: { base: 0.10, vol: 0.15 },
        bonds: { base: 0.05, vol: 0.05 },
        real_estate: { base: 0.08, vol: 0.10 },
        cash: { base: 0.02, vol: 0.01 }
    };

    data.push({ year: `Year 0`, value: currentPortfolioValue });

    for (let i = 1; i <= years; i++) {
        // very basic "random walk" style simulation step
        let yearlyReturn = 0;

        // Add some random noise for the year
        const marketShock = (Math.random() * 2 - 1);

        Object.entries(allocations).forEach(([asset, weight]) => {
            const { base, vol } = returns[asset];
            const assetReturn = base + (marketShock * vol);
            yearlyReturn += assetReturn * (weight / 100);
        });

        currentPortfolioValue *= (1 + yearlyReturn);
        data.push({ year: `Year ${i}`, value: Math.round(currentPortfolioValue) });
    }

    return data;
}

export function AllocationLab() {
    const [allocations, setAllocations] = useState({
        stocks: 60,
        bonds: 40,
        real_estate: 0,
        cash: 0
    });

    const [chartData, setChartData] = useState([]);
    const [isInfoOpen, setIsInfoOpen] = useState(false);

    // Update pie/chart when allocations change
    useEffect(() => {
        // Generate new deterministic-ish data for smooth charts
        // In a real app we'd fetch actual historical data.
        setChartData(generateSimulationData(allocations, 10));
    }, [allocations]);

    const total = Object.values(allocations).reduce((sum, val) => sum + val, 0);

    const handleAllocationChange = (asset, newValue) => {
        // Simple logic to prevent going over 100% easily, 
        // or we just show a warning if it doesn't add up to 100.
        setAllocations(prev => ({ ...prev, [asset]: newValue }));
    };

    const balanceAllocations = () => {
        // Quick auto-balance to 100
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

    return (
        <div className="animate-fade-in" style={{ padding: '2rem 0' }}>
            <div className="flex-between" style={{ marginBottom: '2rem' }}>
                <div>
                    <h2 style={{ fontSize: '2.5rem' }}>The <span className="text-gradient">Sandbox</span></h2>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                        <p className="text-secondary" style={{ fontSize: '1.2rem', margin: 0 }}>Mix elements and run history simulations.</p>
                        <button className="btn" style={{ padding: '0.4rem 0.8rem', fontSize: '0.9rem' }} onClick={() => setIsInfoOpen(true)}>
                            Behind the Numbers ℹ️
                        </button>
                    </div>
                </div>
                <div className="glass-panel" style={{ padding: '1rem 2rem', border: `1px solid ${total !== 100 ? '#f43f5e' : 'var(--border)'}` }}>
                    <div className="text-secondary" style={{ fontSize: '0.9rem', marginBottom: '0.2rem' }}>Total Allocated</div>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: total === 100 ? 'var(--accent-green)' : '#f43f5e' }}>
                        {total}%
                    </div>
                    {total !== 100 && (
                        <button onClick={balanceAllocations} className="btn" style={{ fontSize: '0.8rem', padding: '0.3rem 0.8rem', marginTop: '0.5rem' }}>Fix</button>
                    )}
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
                {/* Sliders Panel */}
                <GlassCard>
                    <h3 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '1rem', marginBottom: '1.5rem' }}>Asset Mix</h3>
                    <Slider
                        label="Stocks (High Risk/Reward)"
                        value={allocations.stocks}
                        onChange={(val) => handleAllocationChange('stocks', val)}
                        colorVar="--asset-stocks"
                    />
                    <Slider
                        label="Bonds (Steady Income)"
                        value={allocations.bonds}
                        onChange={(val) => handleAllocationChange('bonds', val)}
                        colorVar="--asset-bonds"
                    />
                    <Slider
                        label="Real Estate (Inflation Hedge)"
                        value={allocations.real_estate}
                        onChange={(val) => handleAllocationChange('real_estate', val)}
                        colorVar="--asset-realestate"
                    />
                    <Slider
                        label="Cash (Safe Harbor)"
                        value={allocations.cash}
                        onChange={(val) => handleAllocationChange('cash', val)}
                        colorVar="--asset-cash"
                    />
                </GlassCard>

                {/* Chart Panel */}
                <GlassCard>
                    <div className="flex-between" style={{ marginBottom: '1rem' }}>
                        <h3>10-Year Simulation</h3>
                        <span className="text-secondary">Expected value of $10,000</span>
                    </div>
                    <div style={{ height: '400px', width: '100%' }}>
                        {chartData.length > 0 && (
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={chartData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                                    <XAxis dataKey="year" stroke="var(--text-secondary)" tick={{ fill: 'var(--text-secondary)' }} />
                                    <YAxis
                                        stroke="var(--text-secondary)"
                                        tick={{ fill: 'var(--text-secondary)' }}
                                        domain={['dataMin - 1000', 'dataMax + 1000']}
                                        tickFormatter={(val) => `$${(val / 1000).toFixed(0)}k`}
                                    />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: 'var(--bg-color)', borderColor: 'var(--border)', borderRadius: 'var(--radius-sm)' }}
                                        itemStyle={{ color: 'var(--text-primary)' }}
                                        formatter={(value) => [`$${value.toLocaleString()}`, 'Portfolio Value']}
                                    />
                                    <Line
                                        type="monotone"
                                        dataKey="value"
                                        stroke="var(--accent-blue)"
                                        strokeWidth={3}
                                        dot={{ fill: 'var(--bg-color)', stroke: 'var(--accent-blue)', strokeWidth: 2, r: 4 }}
                                        activeDot={{ r: 8, fill: 'var(--accent-blue)', stroke: 'var(--bg-color)' }}
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        )}
                    </div>
                </GlassCard>
            </div>

            <Modal isOpen={isInfoOpen} onClose={() => setIsInfoOpen(false)} title="Behind the Numbers: Asset Classes">
                <p>The simulations in this sandbox use generalized historical data (approx. 1926–Present) to illustrate the fundamental trade-off between risk and reward in financial markets.</p>
                <ul>
                    <li><strong>Stocks:</strong> Expected Return: ~10% | Volatility: High (~15%). Stocks represent ownership pieces of companies. Over long periods, they offer the highest growth, but they can experience severe short-term crashes during recessions.</li>
                    <li><strong>Bonds:</strong> Expected Return: ~5% | Volatility: Low (~5%). Bonds are loans you make to companies or governments. They provide steady, predictable income and act as a shock absorber during stock market downturns.</li>
                    <li><strong>Real Estate:</strong> Expected Return: ~8% | Volatility: Medium (~10%). Physical property often acts as a strong hedge against inflation and provides steady rental income alongside price appreciation.</li>
                    <li><strong>Cash:</strong> Expected Return: ~2% | Volatility: None. Cash is completely safe from market crashes, but over long time horizons, it loses purchasing power due to inflation.</li>
                </ul>
                <p><em>Note: This is a simplified educational model based on random walks. Real-world returns are highly unpredictable year over year.</em></p>
            </Modal>
        </div>
    );
}
