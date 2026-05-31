import { useColorState } from './hooks/useColorState';
import ColorPreview from './components/ColorPreview';
import ColorSlider from './components/ColorSlider';
import './App.css';

function App() {
  const {
    l, c, h, a,
    setL, setC, setH, setA,
    setAll,
    isInGamut,
    oklchString,
    rgbString,
    hexString,
    displayColor,
    gradients,
  } = useColorState();

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">OKLCH Color Picker</h1>
        <p className="app__subtitle">Perceptually uniform color space explorer</p>
      </header>

      <main className="app__main">
        <section className="app__preview">
          <ColorPreview
            displayColor={displayColor}
            oklchString={oklchString}
            rgbString={rgbString}
            hexString={hexString}
            isInGamut={isInGamut}
            onColorParsed={setAll}
          />
        </section>

        <section className="app__sliders">
          <ColorSlider
            label="Lightness"
            value={l}
            min={0}
            max={1}
            step={0.001}
            onChange={setL}
            gradient={gradients.l}
            formatValue={(v) => v.toFixed(3)}
            channel="l"
          />
          <ColorSlider
            label="Chroma"
            value={c}
            min={0}
            max={0.4}
            step={0.001}
            onChange={setC}
            gradient={gradients.c}
            formatValue={(v) => v.toFixed(3)}
            channel="c"
          />
          <ColorSlider
            label="Hue"
            value={h}
            min={0}
            max={360}
            step={1}
            onChange={setH}
            gradient={gradients.h}
            formatValue={(v) => Math.round(v) + '°'}
            channel="h"
          />
          <ColorSlider
            label="Alpha"
            value={a}
            min={0}
            max={1}
            step={0.01}
            onChange={setA}
            gradient={gradients.a}
            formatValue={(v) => Math.round(v * 100) + '%'}
            channel="a"
          />
        </section>
      </main>
    </div>
  );
}

export default App;
