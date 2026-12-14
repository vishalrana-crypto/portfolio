"use client";
// Animated 3D background behind the header. Set "effect3d" in content/site.json (theme):
//   "particles" | "globe" | "waves" | "shapes"  -> built in, drawn with three.js in your theme colours
//   "spline"                                     -> a scene made on spline.design (the kind 21st.dev 3D
//                                                   components use); put its URL in theme "spline":
//                                                   https://prod.spline.design/<id>/scene.splinecode
//                                                   or https://my.spline.design/<name>
// three.js and the Spline runtime are only downloaded when the effect is used.
import { useEffect, useRef } from "react";

export const SPLINE_URL = /^https:\/\/(prod\.spline\.design\/[\w-]+\/scene\.splinecode|my\.spline\.design\/[\w\-./]+)$/;

export default function Hero3D({ effect, spline, primary, accent, dark }) {
  const host = useRef(null);
  const embed = effect === "spline" && SPLINE_URL.test(spline || "") && spline.includes("my.spline.design");

  useEffect(() => {
    const el = host.current;
    if (!el || embed) return;
    let stop = () => {};
    let cancelled = false;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (effect === "spline") {
      if (!SPLINE_URL.test(spline || "")) return;
      import("@splinetool/runtime")
        .then(({ Application }) => {
          if (cancelled) return;
          const canvas = document.createElement("canvas");
          el.appendChild(canvas);
          const app = new Application(canvas);
          app.load(spline).catch(() => {});
          stop = () => {
            try { app.dispose?.(); } catch {}
            canvas.remove();
          };
        })
        .catch(() => {});
    } else if (["particles", "globe", "waves", "shapes"].includes(effect)) {
      import("three")
        .then((THREE) => {
          if (!cancelled) stop = startScene(THREE, el, effect, primary, accent, dark, reduced);
        })
        .catch(() => {});
    }
    return () => {
      cancelled = true;
      stop();
    };
  }, [effect, spline, primary, accent, dark, embed]);

  if (embed) {
    return (
      <div className="hero3d">
        <iframe src={spline} title="3D scene" loading="lazy" allow="autoplay; fullscreen" />
      </div>
    );
  }
  return <div className="hero3d" ref={host} aria-hidden="true" />;
}

function startScene(THREE, host, effect, primary, accent, dark, reduced) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  } catch {
    return () => {}; // no WebGL: keep the normal header
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
  camera.position.set(0, 0, 7);
  const c1 = new THREE.Color(primary || "#1e40af");
  const c2 = new THREE.Color(accent || "#f59e0b");
  const group = new THREE.Group();
  scene.add(group);
  const blending = dark ? THREE.AdditiveBlending : THREE.NormalBlending;
  let update = () => {};

  if (effect === "particles") {
    const n = 1500, pos = new Float32Array(n * 3), col = new Float32Array(n * 3), c = new THREE.Color();
    for (let i = 0; i < n; i++) {
      pos.set([(Math.random() - 0.5) * 16, (Math.random() - 0.5) * 9, (Math.random() - 0.5) * 8 - 1], i * 3);
      c.copy(c1).lerp(c2, Math.random());
      col.set([c.r, c.g, c.b], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("color", new THREE.BufferAttribute(col, 3));
    group.add(new THREE.Points(g, new THREE.PointsMaterial({
      size: 0.06, vertexColors: true, transparent: true, opacity: 0.85, depthWrite: false, blending,
    })));
    update = (t) => {
      group.rotation.y = t * 0.04;
      group.rotation.x = Math.sin(t * 0.15) * 0.08;
    };
  } else if (effect === "globe") {
    group.add(new THREE.Mesh(new THREE.IcosahedronGeometry(2.6, 3),
      new THREE.MeshBasicMaterial({ color: c1, wireframe: true, transparent: true, opacity: 0.28 })));
    const n = 700, pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { // evenly spread points (Fibonacci sphere)
      const y = 1 - (i / (n - 1)) * 2, r = Math.sqrt(1 - y * y), th = i * Math.PI * (3 - Math.sqrt(5));
      pos.set([Math.cos(th) * r * 2.65, y * 2.65, Math.sin(th) * r * 2.65], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    group.add(new THREE.Points(g, new THREE.PointsMaterial({ color: c2, size: 0.07, transparent: true, opacity: 0.9, depthWrite: false })));
    group.rotation.z = 0.35;
    update = (t) => { group.rotation.y = t * 0.15; };
  } else if (effect === "waves") {
    const cols = 110, rows = 46, n = cols * rows, pos = new Float32Array(n * 3), col = new Float32Array(n * 3), c = new THREE.Color();
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
      const k = (i * rows + j) * 3;
      pos[k] = (i / (cols - 1) - 0.5) * 20;
      pos[k + 2] = (j / (rows - 1) - 0.5) * 9;
      c.copy(c1).lerp(c2, i / (cols - 1));
      col.set([c.r, c.g, c.b], k);
    }
    const g = new THREE.BufferGeometry();
    const attr = new THREE.BufferAttribute(pos, 3);
    g.setAttribute("position", attr);
    g.setAttribute("color", new THREE.BufferAttribute(col, 3));
    group.add(new THREE.Points(g, new THREE.PointsMaterial({
      size: 0.06, vertexColors: true, transparent: true, opacity: 0.9, depthWrite: false, blending,
    })));
    group.rotation.x = 0.55;
    group.position.y = -1.6;
    update = (t) => {
      for (let k = 0; k < n * 3; k += 3) {
        pos[k + 1] = Math.sin(pos[k] * 0.45 + t) * 0.35 + Math.cos(pos[k + 2] * 0.6 + t * 0.8) * 0.3;
      }
      attr.needsUpdate = true;
    };
  } else if (effect === "shapes") {
    scene.add(new THREE.AmbientLight(0xffffff, 0.7));
    const sun = new THREE.DirectionalLight(0xffffff, 1.6);
    sun.position.set(3, 4, 5);
    scene.add(sun);
    const geos = [
      new THREE.TorusKnotGeometry(0.55, 0.18, 120, 16), new THREE.IcosahedronGeometry(0.7, 0),
      new THREE.TorusGeometry(0.55, 0.2, 24, 60), new THREE.OctahedronGeometry(0.65, 0),
      new THREE.DodecahedronGeometry(0.55, 0), new THREE.SphereGeometry(0.45, 32, 16),
    ];
    const spots = [[-4.6, 1.6, -1], [4.4, 1.9, -2], [-3.2, -1.8, 0], [3.4, -1.5, -0.5], [0.6, 2.6, -3], [-0.8, -2.6, -2.5]];
    const meshes = geos.map((geo, i) => {
      const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: i % 2 ? c2 : c1, roughness: 0.35, metalness: 0.25 }));
      m.position.set(...spots[i]);
      m.userData.seed = i * 1.7;
      group.add(m);
      return m;
    });
    update = (t) => meshes.forEach((m) => {
      const s = m.userData.seed;
      m.rotation.x = t * 0.3 + s;
      m.rotation.y = t * 0.4 + s;
      m.position.y = spots[meshes.indexOf(m)][1] + Math.sin(t * 0.8 + s) * 0.25;
    });
  }

  const resize = () => {
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  resize();
  let visible = true;
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
  io.observe(host);

  let raf = 0;
  const t0 = performance.now();
  const frame = () => {
    raf = requestAnimationFrame(frame);
    if (!visible || document.hidden) return; // no work while scrolled away or in a background tab
    update((performance.now() - t0) / 1000);
    renderer.render(scene, camera);
  };
  if (reduced) {
    update(0);
    renderer.render(scene, camera);
  } else {
    frame();
  }

  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    io.disconnect();
    scene.traverse((o) => {
      o.geometry?.dispose();
      o.material?.dispose?.();
    });
    renderer.dispose();
    renderer.domElement.remove();
  };
}
