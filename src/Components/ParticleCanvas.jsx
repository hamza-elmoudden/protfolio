import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import * as THREE from 'three';

const sectionTargets = {
  hero: { x: 1.9, y: 0.15, scale: 0.68 },
  about: { x: 2.4, y: 0.3, scale: 0.62 },
  skills: { x: -2.4, y: -0.2, scale: 0.55 },
  projects: { x: 2.4, y: 0.6, scale: 0.48 },
  services: { x: -2.2, y: 0.4, scale: 0.5 },
  terminal: { x: 2.6, y: -0.5, scale: 0.45 },
  contact: { x: 2.2, y: 0.3, scale: 0.55 },
};

// Fixed background: scanline/grid texture + a three.js wireframe shape that
// morphs position/scale/active-shape per active section (driven imperatively
// via the exposed setSection ref so scroll tracking stays in the parent).
const ParticleCanvas = forwardRef(function ParticleCanvas(_props, ref) {
  const canvasRef = useRef(null);
  const stateRef = useRef(null);

  useImperativeHandle(ref, () => ({
    setSection(id) {
      const state = stateRef.current;
      if (!state) return;
      state.target = sectionTargets[id] || sectionTargets.hero;
      state.activeShape = id;
    },
  }), []);

  useEffect(() => {
    if (!canvasRef.current) return;
    const w = window.innerWidth, h = window.innerHeight;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 100);
    camera.position.z = 5.2;
    const renderer = new THREE.WebGLRenderer({ canvas: canvasRef.current, antialias: false, alpha: true, powerPreference: 'low-power' });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1));

    const group = new THREE.Group();
    scene.add(group);

    const shapeDefs = {
      hero: { geo: new THREE.IcosahedronGeometry(1.5, 1), color: 0x6de3e8, opacity: 0.7 },
      about: { geo: new THREE.TorusKnotGeometry(1.1, 0.34, 90, 10), color: 0x5fe3a3 },
      skills: { geo: new THREE.OctahedronGeometry(1.8, 0), color: 0x6de3e8 },
      projects: { geo: new THREE.DodecahedronGeometry(1.6, 0), color: 0x5fe3a3 },
      services: { geo: new THREE.IcosahedronGeometry(1.6, 0), color: 0x5fe3a3 },
      terminal: { geo: new THREE.TorusGeometry(1.3, 0.42, 10, 24), color: 0x6de3e8 },
      contact: { geo: new THREE.BoxGeometry(2, 2, 2, 2, 2, 2), color: 0x5fe3a3 },
    };
    const shapeMeshes = {};
    Object.keys(shapeDefs).forEach((id) => {
      const { geo, color } = shapeDefs[id];
      const wireGeo = new THREE.WireframeGeometry(geo);
      const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity: id === 'hero' ? (shapeDefs[id].opacity ?? 0.85) : 0 });
      const m = new THREE.LineSegments(wireGeo, mat);
      group.add(m);
      shapeMeshes[id] = m;
    });

    const glowCanvas = document.createElement('canvas');
    glowCanvas.width = 256; glowCanvas.height = 256;
    const gctx = glowCanvas.getContext('2d');
    const grad = gctx.createRadialGradient(128, 128, 0, 128, 128, 128);
    grad.addColorStop(0, 'rgba(109,227,232,0.35)');
    grad.addColorStop(1, 'rgba(109,227,232,0)');
    gctx.fillStyle = grad;
    gctx.fillRect(0, 0, 256, 256);
    const glowTex = new THREE.CanvasTexture(glowCanvas);
    const glowSprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, transparent: true, depthWrite: false }));
    glowSprite.scale.set(6, 6, 1);
    glowSprite.position.z = -1;
    scene.add(glowSprite);

    const state = { mouseX: 0, mouseY: 0, t: 0, curScale: 1, target: sectionTargets.hero, activeShape: 'hero', raf: null };
    stateRef.current = state;

    const mouseHandler = (e) => {
      state.mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      state.mouseY = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('mousemove', mouseHandler);

    const animate = () => {
      state.t += 0.0035;
      group.rotation.y += 0.0022;
      group.rotation.x += 0.0009;
      group.rotation.y += (group.rotation.y + state.mouseX * 0.35 - group.rotation.y) * 0.02;
      group.rotation.x += (group.rotation.x + state.mouseY * 0.25 - group.rotation.x) * 0.02;

      const tgt = state.target;
      group.position.x += (tgt.x - group.position.x) * 0.07;
      group.position.y += (tgt.y - group.position.y) * 0.07;
      state.curScale += (tgt.scale - state.curScale) * 0.07;
      const pulse = 1 + Math.sin(state.t) * 0.03;
      group.scale.setScalar(state.curScale * pulse);

      Object.keys(shapeMeshes).forEach((id) => {
        const m = shapeMeshes[id];
        const targetOp = id === state.activeShape ? (shapeDefs[id].opacity ?? 0.85) : 0;
        m.material.opacity += (targetOp - m.material.opacity) * 0.06;
        m.rotation.z += id === state.activeShape ? 0.0016 : 0;
      });

      renderer.render(scene, camera);
      state.raf = requestAnimationFrame(animate);
    };
    animate();

    const onResize = () => {
      const w2 = window.innerWidth, h2 = window.innerHeight;
      renderer.setSize(w2, h2);
      camera.aspect = w2 / h2;
      camera.updateProjectionMatrix();
    };
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('mousemove', mouseHandler);
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(state.raf);
      renderer.dispose();
    };
  }, []);

  return (
    <>
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 1, backgroundImage: 'repeating-linear-gradient(to bottom, rgba(255,255,255,0.018) 0px, rgba(255,255,255,0.018) 1px, transparent 1px, transparent 3px)' }} />
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 1, backgroundImage: 'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)', backgroundSize: '48px 48px', maskImage: 'radial-gradient(ellipse at center, black 0%, transparent 75%)' }} />
      <canvas ref={canvasRef} style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', zIndex: 0, pointerEvents: 'none' }} />
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg, transparent, oklch(78% 0.15 195 / 0.5), transparent)', zIndex: 40 }} />
    </>
  );
});

export default ParticleCanvas;
