import { useState, useMemo } from 'react';
import { GlassCard } from '../components/GlassCard';
import { Modal } from '../components/Modal';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const FACTORS = [
    {
        id: 'value',
        name: 'The Bargain Hunter (Value)',
        icon: '🏷️',
        description: 'Finds strong assets that are currently on sale. Boosts long-term returns but requires patience.',
        colorVar: '--factor-value',
        boost: 0.02, // 2% premium
        volatilityMod: 1.05
    },
    {
        id: 'momentum',
        name: 'The Wave Rider (Momentum)',
        icon: '🌊',
        description: 'Catches assets that are currently trending up. High reward, but can crash fast when trends break.',
        colorVar: '--factor-momentum',
        boost: 0.03, // 3% premium
        volatilityMod: 1.2
    },
    {
        id: 'quality',
        name: 'The Shield (Quality)',
        icon: '🛡️',
        description: 'Focuses on highly profitable, stable companies. Lowers volatility and protects during downturns.',
        colorVar: '--factor-quality',
        boost: 0.01,
        volatilityMod: 0.8 // Reduces risk
    },
    {
        id: 'size',
        name: 'The Nimble Navigator (Size)',
        icon: '⚡',
        description: 'Small, agile companies with huge growth potential. High turbulence but massive upside.',
        colorVar: '--factor-size',
        boost: 0.025,
        volatilityMod: 1.25
    }
];

export function FactorForge() {
    const [activeFactors, setActiveFactors] = useState([]);
    const [isInfoOpen, setIsInfoOpen] = useState(false);

    const toggleFactor = (id) => {
        setActiveFactors(prev =>
            prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
        );
    };

    const chartData = useMemo(() => {
        const data = [];
        let baseValue = 10000;
        let enhancedValue = 10000;

        // Baseline: 60/40 Portfolio Expected Return ~ 7%, vol 10%
        const baseReturn = 0.07;
        const baseVol = 0.10;

        data.push({ year: 'Start', base: baseValue, enhanced: enhancedValue });

        for (let i = 1; i <= 20; i++) {
            const shock = (Math.random() * 2 - 1); // fixed random noise per step for comparison

            let activeBoost = 0;
            let activeVolMod = 1.0;

            activeFactors.forEach(fid => {
                const factor = FACTORS.find(f => f.id === fid);
                activeBoost += factor.boost;
                // Compound volatility mods
                activeVolMod *= factor.volatilityMod;
            });

            // 1. Calculate Base Return
            const actualBaseReturn = baseReturn + (shock * baseVol);
            baseValue *= (1 + actualBaseReturn);

            // 2. Calculate Enhanced Return
            const actualEnhancedReturn = (baseReturn + activeBoost) + (shock * (baseVol * activeVolMod));
            enhancedValue *= (1 + actualEnhancedReturn);

            data.push({
                year: `Year ${i}`,
                base: Math.round(baseValue),
                enhanced: Math.round(enhancedValue)
            });
        }
        return data;
    }, [activeFactors]);

    return (
        <div className="animate-fade-in" style={{ padding: '2rem 0' }}>
            <div style={{ marginBottom: '3rem' }}>
                <h2 style={{ fontSize: '2.5rem' }}>Factor <span className="text-gradient">Power-Ups</span></h2>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                    <p className="text-secondary" style={{ fontSize: '1.2rem', margin: 0 }}>
                        Even after you allocate your assets, you can apply smart filters ("Factors") to boost returns or lower risk.
                    </p>
                    <button className="btn" style={{ padding: '0.4rem 0.8rem', fontSize: '0.9rem' }} onClick={() => setIsInfoOpen(true)}>
                        Behind the Numbers ℹ️
                    </button>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
                {/* Factors List */}
                <div>
                    <h3 style={{ marginBottom: '1.5rem' }}>Select Power-Ups</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {FACTORS.map(factor => {
                            const isActive = activeFactors.includes(factor.id);
                            return (
                                <div
                                    key={factor.id}
                                    className={`glass-panel ${isActive ? '' : 'glass-panel-hover'}`}
                                    style={{
                                        padding: '1.5rem',
                                        cursor: 'pointer',
                                        transition: 'all 0.2s',
                                        border: isActive ? `2px solid var(${factor.colorVar})` : '1px solid var(--border)',
                                        boxShadow: isActive ? `0 0 20px var(${factor.colorVar})` : 'var(--shadow-glass)'
                                    }}
                                    onClick={() => toggleFactor(factor.id)}
                                >
                                    <div className="flex-between" style={{ marginBottom: '0.5rem' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            <span style={{ fontSize: '1.5rem' }}>{factor.icon}</span>
                                            <span style={{ fontWeight: 'bold', color: isActive ? `var(${factor.colorVar})` : 'var(--text-primary)' }}>
                                                {factor.name}
                                            </span>
                                        </div>
                                        <div className="text-secondary" style={{ fontSize: '0.8rem' }}>
                                            {isActive ? 'ACTIVE' : 'OFF'}
                                        </div>
                                    </div>
                                    <p className="text-secondary" style={{ fontSize: '0.9rem', lineHeight: 1.4, margin: 0 }}>{factor.description}</p>
                                </div>
                            )
                        })}
                    </div>
                </div>

                {/* Comparison Chart */}
                <GlassCard>
                    <div className="flex-between" style={{ marginBottom: '1rem' }}>
                        <h3>20-Year Growth Comparison</h3>
                        <button className="btn" onClick={() => setActiveFactors([...activeFactors])} style={{ fontSize: '0.8rem' }}>Rerun Sim</button>
                    </div>
                    <p className="text-secondary" style={{ marginBottom: '2rem' }}>Base Portfolio (60/40) vs Enhanced Portfolio</p>
                    <div style={{ height: '400px', width: '100%' }}>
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
                                    formatter={(value, name) => [`$${value.toLocaleString()}`, name === 'base' ? 'Standard 60/40' : 'With Power-Ups']}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="base"
                                    stroke="var(--text-secondary)"
                                    strokeWidth={2}
                                    strokeDasharray="5 5"
                                    dot={false}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="enhanced"
                                    stroke="var(--accent-purple)"
                                    strokeWidth={4}
                                    dot={{ fill: 'var(--bg-color)', stroke: 'var(--accent-purple)', strokeWidth: 2, r: 4 }}
                                    activeDot={{ r: 8, fill: 'var(--accent-purple)', stroke: 'var(--bg-color)' }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>

                    <div style={{ marginTop: '2rem', display: 'flex', gap: '2rem', borderTop: '1px solid var(--border)', paddingTop: '1.5rem' }}>
                        <div>
                            <div className="text-secondary" style={{ fontSize: '0.9rem' }}>Final Base Value</div>
                            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--text-secondary)' }}>
                                ${chartData[chartData.length - 1]?.base.toLocaleString()}
                            </div>
                        </div>
                        <div>
                            <div className="text-secondary" style={{ fontSize: '0.9rem' }}>Final Enhanced Value</div>
                            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--accent-purple)' }}>
                                ${chartData[chartData.length - 1]?.enhanced.toLocaleString()}
                            </div>
                        </div>
                    </div>
                </GlassCard>
            </div>

            <Modal isOpen={isInfoOpen} onClose={() => setIsInfoOpen(false)} title="Behind the Numbers: Factor Data">
                <p>Factors are historically proven drivers of asset returns, extensively documented in academic finance (such as the Fama-French models). When applied to a portfolio, they act like statistical "Power-Ups".</p>
                <ul>
                    <li><strong>Value (+2% Premium):</strong> Buying stocks that are cheap relative to their earnings. Historically, human behavior causes the market to overreact to bad news, meaning cheap stocks often rebound significantly over long periods.</li>
                    <li><strong>Momentum (+3% Premium):</strong> A phenomenon where winning assets keep winning, and losing assets keep losing, driven by investor psychology and herd behavior. It offers high returns but is prone to rare but sudden crashes.</li>
                    <li><strong>Quality (Lower Risk):</strong> Filtering for companies with high profitability, steady earnings, and low debt. These "fortress" companies survive economic recessions better, providing a protective shield against market drawdowns.</li>
                    <li><strong>Size (+2.5% Premium):</strong> Historically, small-cap companies have outperformed large-cap companies over long horizons. They are more nimble and have higher growth ceilings, though they are inherently more volatile and risky.</li>
                </ul>
                <p><em>Note: These premiums shown in the "Boost" are approximations of historical long-term averages. In any given decade, a factor might severely underperform the general market.</em></p>
            </Modal>
        </div>
    );
}
