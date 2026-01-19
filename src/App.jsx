import { useState } from 'react';
import { Palette, Copy, Download, RefreshCw, Check } from 'lucide-react';
import { generateScale, generateNeutralScale, getComplementary, getAnalogous, getTriadic, hexToRgb, getContrastRatio } from './utils/colorUtils';
import './App.css';

function App() {
  const [primaryColor, setPrimaryColor] = useState('#3b82f6');
  const [copiedColor, setCopiedColor] = useState(null);

  const primaryScale = generateScale(primaryColor);
  const neutralScale = generateNeutralScale();
  const complementary = getComplementary(primaryColor);
  const analogous = getAnalogous(primaryColor);
  const triadic = getTriadic(primaryColor);

  const handleCopy = (color) => {
    navigator.clipboard.writeText(color);
    setCopiedColor(color);
    setTimeout(() => setCopiedColor(null), 2000);
  };

  const handleRandomColor = () => {
    const randomHex = '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
    setPrimaryColor(randomHex);
  };

  const exportCSS = () => {
    let css = ':root {\n';
    css += `  /* Primary Scale */\n`;
    primaryScale.forEach(color => {
      css += `  --primary-${color.name}: ${color.hex};\n`;
    });
    css += `\n  /* Neutral Scale */\n`;
    neutralScale.forEach(color => {
      css += `  --neutral-${color.name}: ${color.hex};\n`;
    });
    css += `\n  /* Complementary */\n`;
    css += `  --complementary: ${complementary};\n`;
    css += `\n  /* Analogous */\n`;
    css += `  --analogous-1: ${analogous[0]};\n`;
    css += `  --analogous-2: ${analogous[1]};\n`;
    css += `\n  /* Triadic */\n`;
    css += `  --triadic-1: ${triadic[0]};\n`;
    css += `  --triadic-2: ${triadic[1]};\n`;
    css += '}\n';

    const blob = new Blob([css], { type: 'text/css' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'color-system.css';
    a.click();
    URL.revokeObjectURL(url);
  };

  const ColorCard = ({ color, label, showContrast = false }) => {
    const rgb = hexToRgb(color);
    const contrastWhite = getContrastRatio(color, '#ffffff');
    const contrastBlack = getContrastRatio(color, '#000000');
    const textColor = contrastWhite > contrastBlack ? '#ffffff' : '#000000';

    return (
      <div 
        className="color-card"
        style={{ backgroundColor: color, color: textColor }}
        onClick={() => handleCopy(color)}
      >
        <div className="color-info">
          <span className="color-label">{label}</span>
          <span className="color-hex">{color}</span>
          {rgb && (
            <span className="color-rgb">
              rgb({rgb.r}, {rgb.g}, {rgb.b})
            </span>
          )}
          {showContrast && (
            <span className="color-contrast">
              WCAG: {contrastWhite > 4.5 ? '✓' : '✗'} White / {contrastBlack > 4.5 ? '✓' : '✗'} Black
            </span>
          )}
        </div>
        <div className="copy-icon">
          {copiedColor === color ? <Check size={20} /> : <Copy size={20} />}
        </div>
      </div>
    );
  };

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <h1>
            <Palette size={32} />
            Color System Generator
          </h1>
          <div className="header-actions">
            <button onClick={handleRandomColor} className="btn-secondary">
              <RefreshCw size={20} />
              Random
            </button>
            <button onClick={exportCSS} className="btn-primary">
              <Download size={20} />
              Export CSS
            </button>
          </div>
        </div>
      </header>

      <div className="container">
        <section className="picker-section">
          <div className="picker-card">
            <label htmlFor="colorPicker">Base Color</label>
            <div className="picker-input">
              <input
                type="color"
                id="colorPicker"
                value={primaryColor}
                onChange={(e) => setPrimaryColor(e.target.value)}
              />
              <input
                type="text"
                value={primaryColor}
                onChange={(e) => setPrimaryColor(e.target.value)}
                placeholder="#000000"
              />
            </div>
          </div>
        </section>

        <section className="scale-section">
          <h2>Primary Scale</h2>
          <div className="scale-grid">
            {primaryScale.map((color) => (
              <ColorCard
                key={color.name}
                color={color.hex}
                label={color.name}
                showContrast
              />
            ))}
          </div>
        </section>

        <section className="scale-section">
          <h2>Neutral Grays</h2>
          <p style={{ color: '#aaa', marginBottom: '20px', fontSize: '0.95em' }}>
            Perfect for backgrounds, borders, text, and UI elements
          </p>
          <div className="scale-grid">
            {neutralScale.map((color) => (
              <ColorCard
                key={color.name}
                color={color.hex}
                label={color.name}
                showContrast
              />
            ))}
          </div>
        </section>

        <section className="harmony-section">
          <h2>Color Harmonies</h2>
          
          <div className="harmony-group">
            <h3>Complementary</h3>
            <div className="harmony-grid">
              <ColorCard color={primaryColor} label="Base" />
              <ColorCard color={complementary} label="Complement" />
            </div>
          </div>

          <div className="harmony-group">
            <h3>Analogous</h3>
            <div className="harmony-grid">
              <ColorCard color={analogous[0]} label="Analogous 1" />
              <ColorCard color={primaryColor} label="Base" />
              <ColorCard color={analogous[1]} label="Analogous 2" />
            </div>
          </div>

          <div className="harmony-group">
            <h3>Triadic</h3>
            <div className="harmony-grid">
              <ColorCard color={primaryColor} label="Base" />
              <ColorCard color={triadic[0]} label="Triadic 1" />
              <ColorCard color={triadic[1]} label="Triadic 2" />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default App;
