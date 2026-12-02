"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { COUNTRIES } from "@/lib/content";

type Ring = number[][];
type GeoFeature = {
  type: string;
  geometry: { type: string; coordinates: number[][][] | number[][][][] };
};

const R = 2;

function vec(lat: number, lon: number, r = R) {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lon + 180) * Math.PI) / 180;
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta),
  );
}

function drawRing(ctx: CanvasRenderingContext2D, ring: Ring, w: number, h: number) {
  ctx.beginPath();
  ring.forEach(([lon, lat], i) => {
    const x = ((lon + 180) / 360) * w;
    const y = ((90 - lat) / 180) * h;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.closePath();
}

function buildTexture(features: GeoFeature[]) {
  const W = 2048;
  const H = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;

  // graticule
  ctx.strokeStyle = "rgba(255,255,255,0.045)";
  ctx.lineWidth = 1;
  for (let lon = -180; lon <= 180; lon += 15) {
    const x = ((lon + 180) / 360) * W;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, H);
    ctx.stroke();
  }
  for (let lat = -75; lat <= 75; lat += 15) {
    const y = ((90 - lat) / 180) * H;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }

  // land
  ctx.fillStyle = "#1b2739";
  ctx.strokeStyle = "rgba(122,160,232,0.5)";
  ctx.lineWidth = 1.1;
  for (const f of features) {
    const g = f.geometry;
    if (g.type === "Polygon") {
      const polys = g.coordinates as number[][][];
      polys.forEach((ring) => {
        drawRing(ctx, ring, W, H);
        ctx.fill();
        ctx.stroke();
      });
    } else if (g.type === "MultiPolygon") {
      const polys = g.coordinates as number[][][][];
      polys.forEach((poly) => {
        poly.forEach((ring) => {
          drawRing(ctx, ring, W, H);
          ctx.fill();
          ctx.stroke();
        });
      });
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export default function WorldGlobe({
  selected,
  onSelect,
}: {
  selected: number;
  onSelect: (i: number) => void;
}) {
  const mount = useRef<HTMLDivElement>(null);
  const selectedRef = useRef(selected);
  const [ready, setReady] = useState(false);

  selectedRef.current = selected;

  useEffect(() => {
    const el = mount.current;
    if (!el) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0.55, 6.1);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setClearColor(0x000000, 0);
    el.appendChild(renderer.domElement);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const group = new THREE.Group();
    group.rotation.x = 0.22;
    scene.add(group);

    const sphereGeo = new THREE.SphereGeometry(R, 96, 72);
    const sphereMat = new THREE.MeshBasicMaterial({ color: 0x0e1726 });
    const sphere = new THREE.Mesh(sphereGeo, sphereMat);
    group.add(sphere);

    const glow = new THREE.Mesh(
      new THREE.SphereGeometry(R * 1.06, 64, 48),
      new THREE.MeshBasicMaterial({
        color: 0x2b5bd7,
        transparent: true,
        opacity: 0.07,
      }),
    );
    group.add(glow);

    const markers: THREE.Mesh[] = [];
    const markerGroup = new THREE.Group();
    group.add(markerGroup);

    COUNTRIES.forEach((c, i) => {
      const p = vec(c.lat, c.lon, R * 1.004);
      const m = new THREE.Mesh(
        new THREE.SphereGeometry(0.028, 12, 12),
        new THREE.MeshBasicMaterial({ color: 0xffffff }),
      );
      m.position.copy(p);
      m.userData.index = i;
      markerGroup.add(m);
      markers.push(m);

      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.045, 0.058, 40),
        new THREE.MeshBasicMaterial({
          color: 0x7cc4ff,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.9,
        }),
      );
      const q = new THREE.Quaternion().setFromUnitVectors(
        new THREE.Vector3(0, 0, 1),
        p.clone().normalize(),
      );
      ring.quaternion.copy(q);
      ring.position.copy(p.clone().multiplyScalar(1.002));
      markerGroup.add(ring);
      markerGroup.userData[`ring${i}`] = ring;
      if (i !== 0) ring.visible = false;
    });

    // connections from India to each market
    const arcs: { line: THREE.Line; curve: THREE.QuadraticBezierCurve3; pulse: THREE.Mesh }[] = [];
    const from = vec(COUNTRIES[0].lat, COUNTRIES[0].lon, R * 1.006);
    COUNTRIES.slice(1).forEach((c) => {
      const to = vec(c.lat, c.lon, R * 1.006);
      const mid = from.clone().add(to).normalize().multiplyScalar(R * 1.38);
      const curve = new THREE.QuadraticBezierCurve3(from, mid, to);
      const geo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(64));
      const line = new THREE.Line(
        geo,
        new THREE.LineBasicMaterial({
          color: 0x5c8dff,
          transparent: true,
          opacity: 0.42,
        }),
      );
      group.add(line);
      const pulse = new THREE.Mesh(
        new THREE.SphereGeometry(0.02, 8, 8),
        new THREE.MeshBasicMaterial({ color: 0xcfe0ff }),
      );
      group.add(pulse);
      arcs.push({ line, curve, pulse });
    });

    // stars
    const starGeo = new THREE.BufferGeometry();
    const starPos: number[] = [];
    for (let i = 0; i < 260; i++) {
      const v = new THREE.Vector3()
        .randomDirection()
        .multiplyScalar(9 + Math.random() * 6);
      starPos.push(v.x, v.y, v.z);
    }
    starGeo.setAttribute("position", new THREE.Float32BufferAttribute(starPos, 3));
    scene.add(
      new THREE.Points(
        starGeo,
        new THREE.PointsMaterial({
          color: 0x8fa9d6,
          size: 0.03,
          transparent: true,
          opacity: 0.55,
        }),
      ),
    );

    let rotY = 0;
    let rotX = 0.22;
    let targetY = 0;
    let targetX = 0.22;
    let auto = true;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let moved = 0;

    const nearest = (to: number, fromAngle: number) => {
      let d = ((to - fromAngle + Math.PI) % (Math.PI * 2)) - Math.PI;
      if (d < -Math.PI) d += Math.PI * 2;
      return fromAngle + d;
    };

    const focus = (i: number) => {
      const p = vec(COUNTRIES[i].lat, COUNTRIES[i].lon, 1);
      targetY = nearest(Math.atan2(-p.x, p.z), rotY);
      targetX = THREE.MathUtils.clamp(Math.atan2(p.y, Math.hypot(p.x, p.z)) * 0.75, -0.9, 0.9);
      auto = false;
    };

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      moved = 0;
      lastX = e.clientX;
      lastY = e.clientY;
      renderer.domElement.setPointerCapture(e.pointerId);
      renderer.domElement.style.cursor = "grabbing";
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      moved += Math.abs(dx) + Math.abs(dy);
      rotY += dx * 0.006;
      rotX = THREE.MathUtils.clamp(rotX + dy * 0.004, -1.1, 1.1);
      targetY = rotY;
      targetX = rotX;
      auto = false;
    };
    const onPointerUp = (e: PointerEvent) => {
      dragging = false;
      renderer.domElement.style.cursor = "grab";
      if (moved < 6) {
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hit = raycaster.intersectObjects(markers, false)[0];
        if (hit) onSelect(hit.object.userData.index as number);
      }
    };

    renderer.domElement.style.cursor = "grab";
    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    renderer.domElement.addEventListener("pointermove", onPointerMove);
    renderer.domElement.addEventListener("pointerup", onPointerUp);
    renderer.domElement.addEventListener("pointerleave", () => {
      dragging = false;
    });

    const resize = () => {
      const w = el.clientWidth || 600;
      const h = el.clientHeight || 600;
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    let lastSelected = -1;
    let raf = 0;
    const clock = new THREE.Clock();

    const tick = () => {
      const t = clock.getElapsedTime();
      if (selectedRef.current !== lastSelected) {
        lastSelected = selectedRef.current;
        focus(lastSelected);
        markers.forEach((m, i) => {
          const ring = markerGroup.userData[`ring${i}`] as THREE.Mesh;
          if (ring) ring.visible = i === lastSelected;
          (m.material as THREE.MeshBasicMaterial).color.setHex(
            i === lastSelected ? 0xffffff : 0xbcd0ef,
          );
        });
      }

      if (auto && !reduced) targetY += 0.0016;
      rotY += (targetY - rotY) * 0.07;
      rotX += (targetX - rotX) * 0.07;
      group.rotation.y = rotY;
      group.rotation.x = rotX;

      arcs.forEach((a, i) => {
        if (reduced) {
          a.pulse.visible = false;
          return;
        }
        const p = (t * 0.16 + i * 0.19) % 1;
        a.pulse.position.copy(a.curve.getPoint(p));
        a.pulse.visible = true;
      });

      markerGroup.children.forEach((child) => {
        if (child instanceof THREE.Mesh && child.geometry.type === "RingGeometry") {
          const s = 1 + Math.sin(t * 1.6) * 0.12;
          child.scale.setScalar(s);
        }
      });

      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };

    let tex: THREE.CanvasTexture | null = null;
    fetch("/geo/world-110m.json")
      .then((r) => r.json())
      .then((data: { features: GeoFeature[] }) => {
        tex = buildTexture(data.features);
        sphereMat.map = tex;
        sphereMat.color.setHex(0xffffff);
        sphereMat.needsUpdate = true;
        setReady(true);
      })
      .catch(() => setReady(true));

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      renderer.domElement.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("pointerup", onPointerUp);
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh || o instanceof THREE.Line || o instanceof THREE.Points) {
          (o.geometry as THREE.BufferGeometry).dispose();
          const mat = o.material as THREE.Material | THREE.Material[];
          if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
          else mat.dispose();
        }
      });
      tex?.dispose();
      renderer.dispose();
      el.removeChild(renderer.domElement);
    };
  }, [onSelect]);

  return (
    <div
      ref={mount}
      style={{ position: "absolute", inset: 0, touchAction: "none" }}
      aria-hidden="true"
      data-ready={ready}
    />
  );
}
