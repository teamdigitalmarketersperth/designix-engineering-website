/**
 * Hero: procedural machined part (illustrative, not a client project).
 * Flanged bearing housing: base 180 × 100 × 16 with 4 × Ø14, pedestal, Ø96 housing with Ø52 bore, grease point.
 * A clipping-plane sweep reveals the solid from its edge drawing: reveal 0 = edges only, 1 = solid.
 * Loaded on demand by hero-part.js.
 */
import {
  ACESFilmicToneMapping, BoxGeometry, BufferGeometry, CanvasTexture, Color, CylinderGeometry, DirectionalLight,
  EdgesGeometry, ExtrudeGeometry, Group, Line, LineBasicMaterial, LineSegments, MathUtils, Mesh, MeshBasicMaterial,
  MeshPhysicalMaterial, Path, PerspectiveCamera, Plane, PlaneGeometry, PMREMGenerator, Scene, Shape, SRGBColorSpace,
  Vector3, WebGLRenderer,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const X0 = -100, X1 = 100;

function shadowTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(128, 128, 8, 128, 128, 128);
  grd.addColorStop(0, 'rgba(21,25,29,0.34)'); grd.addColorStop(0.55, 'rgba(21,25,29,0.12)'); grd.addColorStop(1, 'rgba(21,25,29,0)');
  g.fillStyle = grd; g.fillRect(0, 0, 256, 256);
  return new CanvasTexture(c);
}

export function createPart(canvas) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.localClippingEnabled = true;

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;
  scene.environmentIntensity = 0.8;
  const key = new DirectionalLight(new Color('#ffffff'), 1.4); key.position.set(-200, 400, 300); scene.add(key);

  const clip = new Plane(new Vector3(-1, 0, 0), X0);
  const metal = new MeshPhysicalMaterial({ color: new Color('#b9bfc6'), metalness: 1, roughness: 0.3, clippingPlanes: [clip] });
  const bore = new MeshPhysicalMaterial({ color: new Color('#8d949b'), metalness: 1, roughness: 0.18, clippingPlanes: [clip] });
  const edgeMat = new LineBasicMaterial({ color: new Color('#15191d'), transparent: true, opacity: 0.9 });
  const sweepMat = new LineBasicMaterial({ color: new Color('#e8742b'), transparent: true, opacity: 1 });

  const part = new Group(); scene.add(part);
  const add = (geo, mat = metal, threshold = 28) => {
    part.add(new Mesh(geo, mat));
    part.add(new LineSegments(new EdgesGeometry(geo, threshold), edgeMat));
  };

  const fl = new Shape(); const fw = 90, fd = 50, r = 8;
  fl.moveTo(-fw + r, -fd); fl.lineTo(fw - r, -fd); fl.quadraticCurveTo(fw, -fd, fw, -fd + r); fl.lineTo(fw, fd - r); fl.quadraticCurveTo(fw, fd, fw - r, fd);
  fl.lineTo(-fw + r, fd); fl.quadraticCurveTo(-fw, fd, -fw, fd - r); fl.lineTo(-fw, -fd + r); fl.quadraticCurveTo(-fw, -fd, -fw + r, -fd);
  for (const [x, z] of [[-70, -30], [70, -30], [-70, 30], [70, 30]]) { const h = new Path(); h.absarc(x, z, 7, 0, Math.PI * 2, true); fl.holes.push(h); }
  const flange = new ExtrudeGeometry(fl, { depth: 16, bevelEnabled: true, bevelThickness: 1, bevelSize: 1, bevelSegments: 1, curveSegments: 32 });
  flange.rotateX(Math.PI / 2); flange.translate(0, 16, 0);
  add(flange);

  const ped = new BoxGeometry(78, 58, 50); ped.translate(0, 45, 0); add(ped);

  const ring = new Shape(); ring.absarc(0, 0, 48, 0, Math.PI * 2, false);
  const hole = new Path(); hole.absarc(0, 0, 26, 0, Math.PI * 2, true); ring.holes.push(hole);
  const housing = new ExtrudeGeometry(ring, { depth: 64, bevelEnabled: true, bevelThickness: 1.5, bevelSize: 1.5, bevelSegments: 2, curveSegments: 64 });
  housing.translate(0, 104, -32);
  add(housing, metal, 20);
  const boreGeo = new CylinderGeometry(26, 26, 64, 64, 1, true); boreGeo.rotateX(Math.PI / 2); boreGeo.translate(0, 104, 0);
  part.add(new Mesh(boreGeo, bore));
  const nip = new CylinderGeometry(5, 6, 12, 24); nip.translate(0, 157, 0); add(nip);
  const hex = new CylinderGeometry(7, 7, 6, 6); hex.translate(0, 152, 0); add(hex);

  const fr = new BufferGeometry().setFromPoints([new Vector3(0, -2, -62), new Vector3(0, -2, 62), new Vector3(0, 168, 62), new Vector3(0, 168, -62), new Vector3(0, -2, -62)]);
  const sweep = new Line(fr, sweepMat); part.add(sweep);

  const shadowMat = new MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false });
  const shadow = new Mesh(new PlaneGeometry(420, 320), shadowMat);
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = -0.4; part.add(shadow);

  const camera = new PerspectiveCamera(26, 1, 10, 4000);
  let reveal = 1, yaw = 0, tilt = 0;
  function apply() {
    const x = MathUtils.lerp(X0 - 2, X1 + 2, MathUtils.clamp(reveal, 0, 1));
    clip.constant = x;
    sweep.position.x = x;
    sweepMat.opacity = reveal > 0.002 && reveal < 0.998 ? 1 : 0;
    edgeMat.opacity = MathUtils.lerp(0.9, 0.28, reveal);
    shadowMat.opacity = 0.25 + 0.75 * reveal;
    const az = -0.62 + yaw, el = 0.42 + tilt, dist = 620;
    camera.position.set(Math.sin(az) * Math.cos(el) * dist, Math.sin(el) * dist + 60, Math.cos(az) * Math.cos(el) * dist);
    camera.lookAt(0, 66, 0);
  }
  function resize() {
    const rc = canvas.getBoundingClientRect();
    if (!rc.width || !rc.height) return;
    renderer.setSize(rc.width, rc.height, false);
    camera.aspect = rc.width / rc.height;
    camera.fov = camera.aspect < 0.9 ? 36 : 26;
    camera.updateProjectionMatrix();
  }
  resize(); apply();
  return {
    setReveal(v) { reveal = v; }, setYaw(v) { yaw = v; }, setTilt(v) { tilt = v; },
    resize, render() { apply(); renderer.render(scene, camera); },
  };
}

