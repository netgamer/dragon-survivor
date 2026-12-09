import * as THREE from 'three';
import { mobModelGeometry, propGeometry, buildBossRig, loadBossAsset, BOSSES } from '/src/game/enemies3d.js';
import { MOB_GEO } from '/src/game/models/mob-geo.js';

const params = new URLSearchParams(location.search);
const MODE = params.get('mode') || 'mobs';
const W = 1400;
const H = 900;
const canvas = document.getElementById('c');
canvas.width = W;
canvas.height = H;
canvas.style.width = W + 'px';
canvas.style.height = H + 'px';
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(1);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.setClearColor(0x1b1a26, 1);
const scene = new THREE.Scene();
const cam = new THREE.PerspectiveCamera(40, W / H, 0.1, 200);
scene.add(new THREE.HemisphereLight(0xffffff, 0x333344, 2.2));
const key = new THREE.DirectionalLight(0xffffff, 2.4);
key.position.set(4, 8, 6);
scene.add(key);
const rim = new THREE.DirectionalLight(0x8090ff, 1.1);
rim.position.set(-5, 4, -6);
scene.add(rim);
scene.add(new THREE.GridHelper(40, 40, 0x555577, 0x333349));

const labels = document.getElementById('labels');
function label(text, x, y) {
  const d = document.createElement('div');
  d.textContent = text;
  d.style.cssText = `position:absolute;left:${x}px;top:${y}px;transform:translate(-50%,0);font:700 12px monospace;color:#fff;text-shadow:0 1px 3px #000`;
  labels.appendChild(d);
}
const project = (x, y, z) => {
  const v = new THREE.Vector3(x, y, z).project(cam);
  return [((v.x + 1) / 2) * W, ((-v.y + 1) / 2) * H];
};

const mat = new THREE.MeshPhongMaterial({ vertexColors: true, shininess: 30, specular: 0x99a0b0 });

if (MODE === 'one') {
  const name = params.get('name');
  cam.position.set(0, 1.6, 3.2);
  cam.lookAt(0, 0.5, 0);
  cam.updateMatrixWorld(true);
  scene.add(new THREE.Mesh(mobModelGeometry(name), mat));
} else if (MODE === 'mobs') {
  const names = Object.keys(MOB_GEO.enemies);
  const perRow = 6;
  cam.position.set(0, 4.6, 9.5);
  cam.lookAt(0, 0.6, -1.6);
  cam.updateMatrixWorld(true);
  names.forEach((name, i) => {
    const geo = mobModelGeometry(name);
    const mesh = new THREE.Mesh(geo, mat);
    const row = Math.floor(i / perRow);
    const col = i % perRow;
    mesh.position.set((col - (perRow - 1) / 2) * 2.0, 0, -row * 2.0);
    scene.add(mesh);
    const [lx, ly] = project(mesh.position.x, 0, mesh.position.z + 1.0);
    label(name, lx, ly + 4);
  });
} else if (MODE === 'props') {
  const names = Object.keys(MOB_GEO.props);
  const perRow = 6;
  cam.position.set(0, 5.2, 11.5);
  cam.lookAt(0, 0.5, -2.4);
  cam.updateMatrixWorld(true);
  names.forEach((name, i) => {
    const mesh = new THREE.Mesh(propGeometry(name), mat);
    const row = Math.floor(i / perRow);
    const col = i % perRow;
    mesh.position.set((col - (perRow - 1) / 2) * 2.4, 0, -row * 2.4);
    scene.add(mesh);
    const [lx, ly] = project(mesh.position.x, 0, mesh.position.z + 1.2);
    label(name, lx, ly + 4);
  });
} else {
  const kinds = Object.keys(BOSSES).filter((k) => BOSSES[k].rig);
  Promise.all(kinds.map((k) => loadBossAsset(k))).then((assets) => {
    kinds.forEach((kind, i) => {
      const asset = assets[i];
      if (!asset) return;
      const rig = buildBossRig(kind, asset);
      rig.position.set((i % 4 - 1.5) * 3.4, 0, -Math.floor(i / 4) * 3.6);
      rig.scale.setScalar(0.62);
      scene.add(rig);
      const [lx, ly] = project(rig.position.x, 0, rig.position.z + 1.6);
      label(kind, lx, ly + 4);
    });
    cam.position.set(0, 5.0, 11.5);
    cam.lookAt(0, 1.0, -1.4);
    cam.updateMatrixWorld(true);
    for (const rig of scene.children) if (rig.userData && rig.userData.rig) rig.userData.rig.mixer.update(0.6);
    renderer.render(scene, cam);
    window.__ready = true;
  });
}
cam.updateMatrixWorld(true);
cam.updateProjectionMatrix();
renderer.render(scene, cam);
if (MODE !== 'bosses') window.__ready = true;
