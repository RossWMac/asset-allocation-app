import './Slider.css';

export function Slider({ value, onChange, colorVar = '--accent-blue', label }) {
    return (
        <div className="slider-container">
            <div className="flex-between" style={{ marginBottom: '0.5rem' }}>
                <label style={{ fontWeight: 600, fontSize: '1.1rem' }}>{label}</label>
                <span style={{ color: `var(${colorVar})`, fontWeight: 'bold', fontSize: '1.2rem', textShadow: `0 0 10px var(${colorVar})` }}>
                    {value}%
                </span>
            </div>
            <input
                type="range"
                min="0"
                max="100"
                value={value}
                onChange={(e) => onChange(Number(e.target.value))}
                className="custom-slider"
                style={{ '--slider-color': `var(${colorVar})` }}
            />
        </div>
    )
}
