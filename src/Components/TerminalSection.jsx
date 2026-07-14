import { useEffect, useRef, useState } from 'react';
import { EMAIL, HELP_TEXT, PROJECTS, SKILLS } from './portfolioContent';

const sectionLabelStyle = { fontFamily: "'IBM Plex Mono', monospace", fontSize: 13, letterSpacing: '0.12em', color: 'oklch(55% 0.02 240)', marginBottom: 12, textTransform: 'uppercase' };
const sectionHeadingStyle = { fontFamily: "'IBM Plex Sans', sans-serif", fontWeight: 700, fontSize: 'clamp(34px, 5vw, 56px)', color: 'oklch(96% 0.005 240)', margin: '0 0 28px 0' };
const baseLine = { color: 'oklch(78% 0.01 240)', whiteSpace: 'pre-wrap' };
const accentLine = { color: 'oklch(80% 0.16 150)', whiteSpace: 'pre-wrap' };
const inputLine = { color: 'oklch(90% 0.005 240)', whiteSpace: 'pre-wrap' };

// Electric-border canvas: renders a noisy animated outline around the
// terminal window, only ticking while the section itself is on screen
// (tracked via its own IntersectionObserver — no parent coordination needed).
function useElectricBorder(containerRef, canvasRef, active) {
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');
    const color = '#7df9ff';
    const speed = 1, chaos = 0.12, borderRadiusPx = 16;
    const octaves = 4, lacunarity = 1.6, gain = 0.7, frequency = 10, displacement = 22, borderOffset = 22;
    let width, height, lastDpr = Math.min(window.devicePixelRatio || 1, 1);
    const eb = { t: 0, last: 0, raf: null, running: active };

    const random = (x) => (Math.sin(x * 12.9898) * 43758.5453) % 1;
    const noise2D = (x, y) => {
      const i = Math.floor(x), j = Math.floor(y), fx = x - i, fy = y - j;
      const a = random(i + j * 57), b = random(i + 1 + j * 57), c = random(i + (j + 1) * 57), d = random(i + 1 + (j + 1) * 57);
      const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
      return a * (1 - ux) * (1 - uy) + b * ux * (1 - uy) + c * (1 - ux) * uy + d * ux * uy;
    };
    const octavedNoise = (x, time, seed) => {
      let y = 0, amplitude = chaos, freq = frequency;
      for (let i = 0; i < octaves; i++) {
        y += amplitude * noise2D(freq * x + seed * 100, time * freq * 0.3);
        freq *= lacunarity; amplitude *= gain;
      }
      return y;
    };
    const cornerPoint = (cx, cy, r, startAngle, arcLength, progress) => {
      const angle = startAngle + progress * arcLength;
      return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
    };
    const roundedRectPoint = (t, left, top, w, h, radius) => {
      const straightW = w - 2 * radius, straightH = h - 2 * radius, cornerArc = (Math.PI * radius) / 2;
      const total = 2 * straightW + 2 * straightH + 4 * cornerArc;
      const distance = t * total;
      let acc = 0;
      if (distance <= acc + straightW) return { x: left + radius + ((distance - acc) / straightW) * straightW, y: top };
      acc += straightW;
      if (distance <= acc + cornerArc) return cornerPoint(left + w - radius, top + radius, radius, -Math.PI / 2, Math.PI / 2, (distance - acc) / cornerArc);
      acc += cornerArc;
      if (distance <= acc + straightH) return { x: left + w, y: top + radius + ((distance - acc) / straightH) * straightH };
      acc += straightH;
      if (distance <= acc + cornerArc) return cornerPoint(left + w - radius, top + h - radius, radius, 0, Math.PI / 2, (distance - acc) / cornerArc);
      acc += cornerArc;
      if (distance <= acc + straightW) return { x: left + w - radius - ((distance - acc) / straightW) * straightW, y: top + h };
      acc += straightW;
      if (distance <= acc + cornerArc) return cornerPoint(left + radius, top + h - radius, radius, Math.PI / 2, Math.PI / 2, (distance - acc) / cornerArc);
      acc += cornerArc;
      if (distance <= acc + straightH) return { x: left, y: top + h - radius - ((distance - acc) / straightH) * straightH };
      acc += straightH;
      return cornerPoint(left + radius, top + radius, radius, Math.PI, Math.PI / 2, (distance - acc) / cornerArc);
    };

    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      const w = rect.width + borderOffset * 2, h = rect.height + borderOffset * 2;
      const dpr = Math.min(window.devicePixelRatio || 1, 1);
      canvas.width = w * dpr; canvas.height = h * dpr;
      canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
      width = w; height = h;
    };
    updateSize();

    const draw = (time) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1);
      if (dpr !== lastDpr) { lastDpr = dpr; updateSize(); }
      const dt = (time - eb.last) / 1000;
      eb.t += dt * speed; eb.last = time;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.scale(dpr, dpr);
      ctx.strokeStyle = color; ctx.lineWidth = 1.4; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      const left = borderOffset, top = borderOffset;
      const bw = width - 2 * borderOffset, bh = height - 2 * borderOffset;
      const radius = Math.min(borderRadiusPx, Math.min(bw, bh) / 2);
      const perimeter = 2 * (bw + bh) + 2 * Math.PI * radius;
      let samples = Math.floor(perimeter / 3);
      if (!Number.isFinite(samples) || samples < 4) samples = 4;
      if (samples > 220) samples = 220;
      ctx.beginPath();
      for (let i = 0; i <= samples; i++) {
        const progress = i / samples;
        const p = roundedRectPoint(progress, left, top, bw, bh, radius);
        const xN = octavedNoise(progress * 8, eb.t, 0);
        const yN = octavedNoise(progress * 8, eb.t, 1);
        const dx = p.x + xN * displacement, dy = p.y + yN * displacement;
        if (i === 0) ctx.moveTo(dx, dy); else ctx.lineTo(dx, dy);
      }
      ctx.closePath(); ctx.stroke();
      if (eb.running) eb.raf = requestAnimationFrame(draw);
    };
    if (eb.running) eb.raf = requestAnimationFrame(draw);

    const ro = new ResizeObserver(() => updateSize());
    ro.observe(container);

    return () => {
      cancelAnimationFrame(eb.raf);
      ro.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);
}

const TerminalSection = () => {
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(false);
  const [termLines, setTermLines] = useState([{ text: "Hamza's terminal — type 'help' to get started.", style: baseLine }]);
  const [termInput, setTermInput] = useState('');
  const rootRef = useRef(null);
  const electricContainerRef = useRef(null);
  const electricCanvasRef = useRef(null);
  const termOutputRef = useRef(null);
  const termInputRef = useRef(null);
  const termHistory = useRef([]);
  const termHistoryIndex = useRef(-1);

  useElectricBorder(electricContainerRef, electricCanvasRef, active);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setVisible(true);
          setActive(true);
        } else {
          setActive(false);
        }
      });
    }, { threshold: 0.4 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const runCommand = (raw) => {
    const cmd = raw.trim();
    const lower = cmd.toLowerCase();
    const lines = [...termLines, { text: '$ ' + cmd, style: inputLine }];
    if (cmd.length) {
      termHistory.current.push(cmd);
      termHistoryIndex.current = termHistory.current.length;
    }
    const push = (text, kind) => lines.push({ text, style: kind === 'accent' ? accentLine : baseLine });

    if (lower === '') {
      // no-op
    } else if (lower === 'help') {
      HELP_TEXT.forEach((l) => push(l));
    } else if (lower === 'info') {
      push('Hamza — Full-stack developer (backend-focused), open-source builder.', 'accent');
    } else if (lower === 'about' || lower === 'description') {
      push('Independent developer building backend frameworks and developer tooling, with');
      push('deep focus on TypeScript/Node.js and Python. Interested in clean architecture,');
      push('testable systems, and developer experience.');
    } else if (lower === 'skills') {
      push(SKILLS.join(', '));
    } else if (lower === 'projects') {
      PROJECTS.forEach((p) => push(p.name + ' — ' + p.desc, 'accent'));
    } else if (lower === 'email' || lower === 'contact') {
      push(EMAIL, 'accent');
      push('(use the copy button in the contact section, or select the text above)');
    } else if (lower === 'clear') {
      setTermLines([]);
      setTermInput('');
      return;
    } else {
      push(`command not found: ${cmd} — try 'help'`);
    }
    setTermLines(lines);
    setTermInput('');
  };

  const onTermKeyDown = (e) => {
    if (e.key === 'Enter') {
      runCommand(termInput);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (termHistory.current.length === 0) return;
      termHistoryIndex.current = Math.max(0, termHistoryIndex.current - 1);
      setTermInput(termHistory.current[termHistoryIndex.current] || '');
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (termHistory.current.length === 0) return;
      termHistoryIndex.current = Math.min(termHistory.current.length, termHistoryIndex.current + 1);
      setTermInput(termHistory.current[termHistoryIndex.current] || '');
    }
  };

  useEffect(() => {
    if (termOutputRef.current) termOutputRef.current.scrollTop = termOutputRef.current.scrollHeight;
  }, [termLines]);

  return (
    <section id="terminal" ref={rootRef} className="section-shell">
      <div style={{
        width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'flex-start',
        opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(28px)',
        transition: 'opacity 0.7s ease, transform 0.7s ease',
      }}>
        <div style={sectionLabelStyle}>05 · terminal</div>
        <h2 style={sectionHeadingStyle}>Try it</h2>
        <div ref={electricContainerRef} style={{ position: 'relative', width: '100%', maxWidth: 800, borderRadius: 16, isolation: 'isolate' }}>
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', pointerEvents: 'none', zIndex: 2 }}>
            <canvas ref={electricCanvasRef} style={{ display: 'block' }} />
          </div>
          <div style={{ position: 'relative', zIndex: 1, width: '100%', background: 'oklch(12% 0.006 240)', border: '1px solid oklch(35% 0.02 240)', borderRadius: 16, boxShadow: '0 0 40px oklch(78% 0.15 195 / 0.08)', overflow: 'hidden' }} onClick={() => termInputRef.current && termInputRef.current.focus()}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '12px 16px', background: 'oklch(18% 0.008 240)', borderBottom: '1px solid oklch(30% 0.02 240)' }}>
              <div style={{ width: 11, height: 11, borderRadius: '50%', background: 'oklch(65% 0.15 25)' }} />
              <div style={{ width: 11, height: 11, borderRadius: '50%', background: 'oklch(80% 0.13 90)' }} />
              <div style={{ width: 11, height: 11, borderRadius: '50%', background: 'oklch(75% 0.15 150)' }} />
              <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, color: 'oklch(55% 0.02 240)', marginLeft: 10 }}>hamza@portfolio: ~</div>
            </div>
            <div ref={termOutputRef} style={{ padding: '18px 20px', height: 360, overflowY: 'auto', fontFamily: "'IBM Plex Mono', monospace", fontSize: 14, lineHeight: 1.7 }}>
              {termLines.map((line, i) => <div key={i} style={line.style}>{line.text}</div>)}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', gap: 8 }}>
                <span style={{ color: 'oklch(78% 0.15 195)' }}>$</span>
                <input
                  ref={termInputRef}
                  value={termInput}
                  onChange={(e) => setTermInput(e.target.value)}
                  onKeyDown={onTermKeyDown}
                  spellCheck={false}
                  autoComplete="off"
                  style={{ flex: '0 1 auto', width: `${Math.max(termInput.length, 1)}ch`, maxWidth: 'calc(100% - 40px)', padding: 0, background: 'transparent', border: 'none', outline: 'none', color: 'oklch(92% 0.005 240)', fontFamily: "'IBM Plex Mono', monospace", fontSize: 14 }}
                />
                <div style={{ width: 8, height: 16, flexShrink: 0, background: 'oklch(78% 0.15 195)', animation: 'blink 1.1s step-end infinite' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TerminalSection;
