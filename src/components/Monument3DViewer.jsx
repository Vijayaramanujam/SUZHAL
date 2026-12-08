import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import {
  Upload,
  RotateCw,
  Pause,
  Box,
  Layers,
  Sparkles,
  Grid,
  CheckCircle2,
  Camera,
  Trash2,
  MapPin,
} from 'lucide-react';

const DB_NAME = 'suzhal_3d_cache';
const STORE_NAME = 'models';
const MODEL_KEY = 'uploaded_glb';

function saveGlbToDb(arrayBuffer, fileName) {
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(STORE_NAME)) {
          req.result.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = () => {
        const tx = req.result.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).put({ buffer: arrayBuffer, name: fileName }, MODEL_KEY);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      };
      req.onerror = () => resolve(false);
    } catch {
      resolve(false);
    }
  });
}

function loadGlbFromDb() {
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(STORE_NAME)) {
          req.result.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = () => {
        const tx = req.result.transaction(STORE_NAME, 'readonly');
        const getReq = tx.objectStore(STORE_NAME).get(MODEL_KEY);
        getReq.onsuccess = () => resolve(getReq.result || null);
        getReq.onerror = () => resolve(null);
      };
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

function clearGlbFromDb() {
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(DB_NAME, 1);
      req.onsuccess = () => {
        const tx = req.result.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).delete(MODEL_KEY);
        tx.oncomplete = () => resolve(true);
      };
      req.onerror = () => resolve(false);
    } catch {
      resolve(false);
    }
  });
}

function countGeometryStats(root) {
  let faces = 0;
  let vertices = 0;
  root.traverse((obj) => {
    if (obj.isMesh && obj.geometry) {
      const geom = obj.geometry;
      const pos = geom.attributes.position;
      if (pos) vertices += pos.count;
      if (geom.index) {
        faces += Math.floor(geom.index.count / 3);
      } else if (pos) {
        faces += Math.floor(pos.count / 3);
      }
    }
  });
  return { faces, vertices };
}

// High-craft procedural Thiruvalluvar Statue + Atharapeedam Pedestal + Coastal Rock
function buildProceduralThiruvalluvar() {
  const group = new THREE.Group();

  // Coastal rock island base
  const rockGeo = new THREE.CylinderGeometry(4.4, 5.2, 0.9, 14, 2);
  const rockPos = rockGeo.attributes.position;
  for (let i = 0; i < rockPos.count; i++) {
    const x = rockPos.getX(i);
    const z = rockPos.getZ(i);
    const angle = Math.atan2(z, x);
    const jitter = 1 + 0.08 * Math.sin(angle * 5) + 0.05 * Math.cos(angle * 9);
    rockPos.setX(i, x * jitter);
    rockPos.setZ(i, z * jitter);
  }
  rockGeo.computeVertexNormals();
  const rockMat = new THREE.MeshStandardMaterial({ color: 0x3b4442, roughness: 0.92, metalness: 0.06 });
  const rock = new THREE.Mesh(rockGeo, rockMat);
  rock.position.y = 0.45;
  rock.receiveShadow = true;
  rock.castShadow = true;
  group.add(rock);

  // Lower Mandapam stepped plinths
  const tier1 = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.45, 5.2), new THREE.MeshStandardMaterial({ color: 0xb9bec0, roughness: 0.72 }));
  tier1.position.y = 1.1;
  tier1.castShadow = true;
  tier1.receiveShadow = true;
  group.add(tier1);

  const tier2 = new THREE.Mesh(new THREE.BoxGeometry(4.3, 0.45, 4.3), new THREE.MeshStandardMaterial({ color: 0xc8cdcf, roughness: 0.7 }));
  tier2.position.y = 1.55;
  tier2.castShadow = true;
  group.add(tier2);

  // Main Atharapeedam hall
  const hall = new THREE.Mesh(new THREE.BoxGeometry(3.3, 1.85, 3.3), new THREE.MeshStandardMaterial({ color: 0xd0d5d7, roughness: 0.68 }));
  hall.position.y = 2.7;
  hall.castShadow = true;
  hall.receiveShadow = true;
  group.add(hall);

  // Mandapam perimeter colonnade pillars
  const pillarGeo = new THREE.CylinderGeometry(0.11, 0.13, 1.85, 10);
  const pillarMat = new THREE.MeshStandardMaterial({ color: 0xe2e6e7, roughness: 0.62 });
  const offsets = [-1.82, -0.9, 0, 0.9, 1.82];
  offsets.forEach((ox) => {
    offsets.forEach((oz) => {
      if (Math.abs(ox) === 1.82 || Math.abs(oz) === 1.82) {
        const p = new THREE.Mesh(pillarGeo, pillarMat);
        p.position.set(ox, 2.7, oz);
        p.castShadow = true;
        group.add(p);
      }
    });
  });

  // Mandapam cornice & roof slab
  const cornice = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.3, 4.0), new THREE.MeshStandardMaterial({ color: 0xdbe0e2, roughness: 0.6 }));
  cornice.position.y = 3.75;
  cornice.castShadow = true;
  group.add(cornice);

  // Upper lotus / carved pedestal base
  const lotusBase = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.45, 0.75, 16), new THREE.MeshStandardMaterial({ color: 0xc4c9cb, roughness: 0.65 }));
  lotusBase.position.y = 4.25;
  lotusBase.castShadow = true;
  group.add(lotusBase);

  // Statue body (sculpted granite figure)
  const statueMat = new THREE.MeshStandardMaterial({ color: 0xd7dcde, roughness: 0.62, metalness: 0.08 });

  // Lower draped dhoti / legs
  const lowerRobe = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.88, 2.55, 24, 6), statueMat);
  lowerRobe.position.y = 5.9;
  lowerRobe.castShadow = true;
  group.add(lowerRobe);

  // Vertical pleat details on robe
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    const pleat = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.1, 2.4, 8), statueMat);
    pleat.position.set(Math.cos(angle) * 0.64, 5.88, Math.sin(angle) * 0.64);
    group.add(pleat);
  }

  // Torso + angavastram sash
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.58, 1.95, 22), statueMat);
  torso.position.y = 8.05;
  torso.castShadow = true;
  group.add(torso);

  const sash = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.13, 10, 24), statueMat);
  sash.position.set(0, 8.15, 0.05);
  sash.rotation.set(0.55, 0.2, 0.45);
  group.add(sash);

  // Shoulders
  const shoulders = new THREE.Mesh(new THREE.SphereGeometry(0.76, 18, 14), statueMat);
  shoulders.scale.set(1.25, 0.55, 0.75);
  shoulders.position.y = 8.92;
  shoulders.castShadow = true;
  group.add(shoulders);

  // Left arm holding Thirukkural palm-leaf scroll
  const leftUpperArm = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.15, 1.0, 12), statueMat);
  leftUpperArm.position.set(-0.82, 8.4, 0.12);
  leftUpperArm.rotation.z = 0.22;
  group.add(leftUpperArm);

  const leftForearm = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.13, 0.85, 12), statueMat);
  leftForearm.position.set(-0.55, 7.9, 0.48);
  leftForearm.rotation.set(1.15, 0, -0.5);
  group.add(leftForearm);

  const scroll = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.16, 0.22), new THREE.MeshStandardMaterial({ color: 0xe6d6b8, roughness: 0.5 }));
  scroll.position.set(-0.22, 7.82, 0.75);
  scroll.rotation.y = 0.25;
  group.add(scroll);

  // Right arm raised in blessing / 3-finger Aram-Porul-Inbam mudra
  const rightUpperArm = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.15, 0.95, 12), statueMat);
  rightUpperArm.position.set(0.84, 8.45, 0.14);
  rightUpperArm.rotation.z = -0.26;
  group.add(rightUpperArm);

  const rightForearm = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.12, 0.9, 12), statueMat);
  rightForearm.position.set(0.88, 9.12, 0.36);
  rightForearm.rotation.set(-0.45, 0, 0.14);
  group.add(rightForearm);

  const rightHand = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 10), statueMat);
  rightHand.position.set(0.82, 9.58, 0.56);
  group.add(rightHand);

  // 3 raised fingers (Aram, Porul, Inbam)
  [-0.06, 0, 0.06].forEach((fx) => {
    const finger = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.028, 0.24, 8), statueMat);
    finger.position.set(0.82 + fx, 9.76, 0.58);
    group.add(finger);
  });

  // Head, beard & traditional topknot (kudumi)
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.35, 14), statueMat);
  neck.position.y = 9.35;
  group.add(neck);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.42, 20, 18), statueMat);
  head.scale.set(0.92, 1.15, 0.98);
  head.position.y = 9.85;
  head.castShadow = true;
  group.add(head);

  const beard = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.52, 12), statueMat);
  beard.rotation.x = Math.PI;
  beard.position.set(0, 9.42, 0.24);
  group.add(beard);

  const topknot = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.48, 14), statueMat);
  topknot.position.set(0, 10.48, -0.05);
  group.add(topknot);

  return group;
}

const HOTSPOTS = [
  {
    id: 'solar',
    title: 'PM Surya Ghar + 16th FC',
    subtitle: '45 kWp Panchayat Solar',
    pos: [2.6, 8.8, 1.4],
    scenarioId: 'solar_panchayat',
    color: '#10b981',
  },
  {
    id: 'water',
    title: 'JJM + SBM-G + VB-G RAM G',
    subtitle: '680 FHTC Coastal Water',
    pos: [-2.8, 6.2, 1.8],
    scenarioId: 'water_sanitation',
    color: '#38bdf8',
  },
  {
    id: 'compliance',
    title: 'Clause Engine rk(P)=1',
    subtitle: '0 Double Funding • 100% Cited',
    pos: [2.5, 3.3, -2.0],
    scenarioId: 'rural_roads_agamt',
    color: '#f59e0b',
  },
];

export default function Monument3DViewer({ activeScenarioId, onSelectScenario, activeBlock }) {
  const mountRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const controlsRef = useRef(null);
  const modelGroupRef = useRef(null);
  const oceanRef = useRef(null);
  const auraRingRef = useRef(null);
  const fileInputRef = useRef(null);

  const [renderMode, setRenderMode] = useState('clay'); // clay | granite | wireframe | aura
  const [autoRotate, setAutoRotate] = useState(true);
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const [modelSource, setModelSource] = useState('procedural'); // procedural | glb
  const [modelName, setModelName] = useState('Thiruvalluvar Twin (Procedural Fallback)');
  const [meshStats, setMeshStats] = useState({ faces: 0, vertices: 0, topology: 'Triangle' });
  const [loadingText, setLoadingText] = useState('');
  const [hotspotScreenPos, setHotspotScreenPos] = useState([]);

  const autoRotateRef = useRef(autoRotate);
  autoRotateRef.current = autoRotate;

  const applyMaterialMode = useCallback((root, mode) => {
    if (!root) return;
    root.traverse((obj) => {
      if (!obj.isMesh) return;
      if (!obj.userData.origMaterial) {
        obj.userData.origMaterial = obj.material;
      }
      if (mode === 'wireframe') {
        obj.material = new THREE.MeshBasicMaterial({
          color: 0x34d399,
          wireframe: true,
          transparent: true,
          opacity: 0.78,
        });
      } else if (mode === 'clay') {
        obj.material = new THREE.MeshStandardMaterial({
          color: 0xd4d8da,
          roughness: 0.74,
          metalness: 0.05,
        });
      } else if (mode === 'aura') {
        obj.material = new THREE.MeshStandardMaterial({
          color: 0x0f766e,
          emissive: 0x065f46,
          emissiveIntensity: 0.55,
          roughness: 0.32,
          metalness: 0.65,
        });
      } else {
        // granite / original GLB textures
        if (obj.userData.isGlb && obj.userData.origMaterial) {
          obj.material = obj.userData.origMaterial;
        } else {
          obj.material = new THREE.MeshStandardMaterial({
            color: 0xcbc7be,
            roughness: 0.68,
            metalness: 0.1,
          });
        }
      }
    });
  }, []);

  const mountModelObject = useCallback(
    (newObj, isGlb, label) => {
      const holder = modelGroupRef.current;
      if (!holder) return;

      while (holder.children.length > 0) {
        holder.remove(holder.children[0]);
      }

      if (isGlb) {
        // Normalize GLB to sit cleanly on our coastal pedestal
        const box = new THREE.Box3().setFromObject(newObj);
        const size = new THREE.Vector3();
        box.getSize(size);
        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const targetHeight = 9.8;
        const scale = targetHeight / maxDim;
        newObj.scale.setScalar(scale);

        const scaledBox = new THREE.Box3().setFromObject(newObj);
        const center = new THREE.Vector3();
        scaledBox.getCenter(center);

        newObj.position.x -= center.x;
        newObj.position.z -= center.z;
        newObj.position.y -= scaledBox.min.y;
        newObj.position.y += 0.65; // Lift onto ocean rock plane

        newObj.traverse((c) => {
          if (c.isMesh) {
            c.castShadow = true;
            c.receiveShadow = true;
            c.userData.isGlb = true;
            c.userData.origMaterial = c.material;
          }
        });
      }

      holder.add(newObj);
      const stats = countGeometryStats(newObj);
      setMeshStats({ ...stats, topology: 'Triangle' });
      setModelSource(isGlb ? 'glb' : 'procedural');
      setModelName(label);
      applyMaterialMode(newObj, isGlb ? 'granite' : renderMode);
      if (isGlb) setRenderMode('granite');
    },
    [applyMaterialMode, renderMode]
  );

  const loadGlbArrayBuffer = useCallback(
    (buffer, fileName) => {
      setLoadingText(`Parsing ${fileName}...`);
      const loader = new GLTFLoader();
      const dracoLoader = new DRACOLoader();
      dracoLoader.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.7/');
      loader.setDRACOLoader(dracoLoader);

      loader.parse(
        buffer,
        '',
        (gltf) => {
          mountModelObject(gltf.scene, true, fileName);
          setLoadingText('');
        },
        (err) => {
          console.error('GLB parse failed:', err);
          setLoadingText('Could not parse GLB — showing fallback twin.');
          setTimeout(() => setLoadingText(''), 3000);
        }
      );
    },
    [mountModelObject]
  );

  const handleFile = useCallback(
    async (file) => {
      if (!file) return;
      const lower = file.name.toLowerCase();
      if (!lower.endsWith('.glb') && !lower.endsWith('.gltf')) {
        setLoadingText('Please upload a .glb or .gltf 3D model file.');
        setTimeout(() => setLoadingText(''), 3000);
        return;
      }
      const buffer = await file.arrayBuffer();
      await saveGlbToDb(buffer, file.name);
      loadGlbArrayBuffer(buffer, file.name);
    },
    [loadGlbArrayBuffer]
  );

  const handleResetToProcedural = async () => {
    await clearGlbFromDb();
    const fallback = buildProceduralThiruvalluvar();
    mountModelObject(fallback, false, 'Thiruvalluvar Twin (Procedural Fallback)');
    setRenderMode('clay');
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 500;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x061311, 0.022);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 150);
    camera.position.set(10.5, 8.2, 13.5);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.target.set(0, 5.4, 0);
    controls.minDistance = 5;
    controls.maxDistance = 28;
    controls.maxPolarAngle = Math.PI / 2 - 0.04;
    controlsRef.current = controls;

    // Lighting — Kanyakumari Tri-Sea Dawn + Studio Key
    const hemi = new THREE.HemisphereLight(0xd1fae5, 0x0b1f1c, 1.0);
    scene.add(hemi);

    const sunKey = new THREE.DirectionalLight(0xfff4d6, 2.2);
    sunKey.position.set(12, 18, 10);
    sunKey.castShadow = true;
    sunKey.shadow.mapSize.set(1024, 1024);
    scene.add(sunKey);

    const rimCyan = new THREE.DirectionalLight(0x38bdf8, 1.1);
    rimCyan.position.set(-12, 9, -10);
    scene.add(rimCyan);

    const emeraldFill = new THREE.PointLight(0x10b981, 1.6, 26);
    emeraldFill.position.set(0, 4.5, 6.5);
    scene.add(emeraldFill);

    // Coastal Sea Surface (Indian Ocean / Bay of Bengal / Arabian Sea confluence)
    const oceanGeo = new THREE.PlaneGeometry(80, 80, 48, 48);
    oceanGeo.rotateX(-Math.PI / 2);
    const oceanMat = new THREE.MeshStandardMaterial({
      color: 0x072624,
      roughness: 0.22,
      metalness: 0.72,
      flatShading: true,
      transparent: true,
      opacity: 0.92,
    });
    const ocean = new THREE.Mesh(oceanGeo, oceanMat);
    ocean.receiveShadow = true;
    scene.add(ocean);
    oceanRef.current = ocean;

    // Orbital Civic Telemetry Rings
    const ringGroup = new THREE.Group();
    const r1 = new THREE.Mesh(
      new THREE.TorusGeometry(6.3, 0.025, 8, 96),
      new THREE.MeshBasicMaterial({ color: 0x10b981, transparent: true, opacity: 0.45 })
    );
    r1.rotation.x = Math.PI / 2;
    r1.position.y = 0.28;
    ringGroup.add(r1);

    const r2 = new THREE.Mesh(
      new THREE.TorusGeometry(7.2, 0.018, 8, 96),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.3 })
    );
    r2.rotation.x = Math.PI / 2 + 0.12;
    r2.position.y = 4.8;
    ringGroup.add(r2);

    scene.add(ringGroup);
    auraRingRef.current = ringGroup;

    // Model Holder
    const modelGroup = new THREE.Group();
    scene.add(modelGroup);
    modelGroupRef.current = modelGroup;

    // 1. Check IndexedDB for persisted user GLB, 2. Try /models/thiruvalluvar.glb, 3. Fallback procedural
    (async () => {
      const cached = await loadGlbFromDb();
      if (cached && cached.buffer) {
        loadGlbArrayBuffer(cached.buffer, cached.name || 'Uploaded Model.glb');
        return;
      }
      try {
        const res = await fetch('/models/thiruvalluvar.glb');
        if (res.ok && res.headers.get('content-type')?.includes('model')) {
          const buf = await res.arrayBuffer();
          loadGlbArrayBuffer(buf, 'thiruvalluvar.glb');
          return;
        }
      } catch {
        // ignore missing static file
      }
      const fallback = buildProceduralThiruvalluvar();
      mountModelObject(fallback, false, 'Thiruvalluvar Twin (Procedural Fallback)');
    })();

    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Subtle ocean wave motion
      if (oceanRef.current) {
        const pos = oceanRef.current.geometry.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          const x = pos.getX(i);
          const z = pos.getZ(i);
          pos.setY(i, Math.sin(x * 0.35 + t * 1.1) * 0.08 + Math.cos(z * 0.4 + t * 0.9) * 0.07);
        }
        pos.needsUpdate = true;
      }

      if (auraRingRef.current) {
        auraRingRef.current.rotation.y = t * 0.14;
      }

      controls.autoRotate = autoRotateRef.current;
      controls.autoRotateSpeed = 0.85;
      controls.update();

      // Project 3D hotspots to 2D
      const projected = HOTSPOTS.map((hs) => {
        const v = new THREE.Vector3(...hs.pos);
        v.project(camera);
        const w = container.clientWidth || 640;
        const h = container.clientHeight || 500;
        return {
          ...hs,
          x: (v.x * 0.5 + 0.5) * w,
          y: (-(v.y * 0.5) + 0.5) * h,
          visible: v.z < 1,
        };
      });
      setHotspotScreenPos(projected);

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 500;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      controls.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [loadGlbArrayBuffer, mountModelObject]);

  useEffect(() => {
    if (modelGroupRef.current && modelGroupRef.current.children[0]) {
      applyMaterialMode(modelGroupRef.current.children[0], renderMode);
    }
  }, [renderMode, applyMaterialMode]);

  const setCameraPreset = (preset) => {
    const cam = cameraRef.current;
    const ctrl = controlsRef.current;
    if (!cam || !ctrl) return;
    if (preset === 'full') {
      cam.position.set(10.5, 8.2, 13.5);
      ctrl.target.set(0, 5.4, 0);
    } else if (preset === 'pedestal') {
      cam.position.set(7.4, 3.6, 8.5);
      ctrl.target.set(0, 2.7, 0);
    } else if (preset === 'crown') {
      cam.position.set(4.5, 10.8, 5.6);
      ctrl.target.set(0, 9.1, 0);
    } else if (preset === 'aerial') {
      cam.position.set(0.5, 17.5, 12.0);
      ctrl.target.set(0, 4.0, 0);
    }
    ctrl.update();
  };

  return (
    <div
      className="glass-panel-glow"
      style={{
        position: 'relative',
        overflow: 'hidden',
        minHeight: '530px',
        display: 'flex',
        flexDirection: 'column',
      }}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDraggingOver(true);
      }}
      onDragLeave={() => setIsDraggingOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setIsDraggingOver(false);
        const file = e.dataTransfer?.files?.[0];
        if (file) handleFile(file);
      }}
    >
      {/* Top Studio Telemetry Header */}
      <div
        style={{
          position: 'absolute',
          top: 14,
          left: 14,
          right: 14,
          zIndex: 10,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: 12,
          pointerEvents: 'none',
          flexWrap: 'wrap',
        }}
      >
        {/* Mesh Telemetry Card (Inspired by user's 3D studio screenshot) */}
        <div
          style={{
            background: 'rgba(5, 16, 14, 0.84)',
            border: '1px solid rgba(16, 185, 129, 0.28)',
            borderRadius: 12,
            padding: '10px 14px',
            backdropFilter: 'blur(12px)',
            pointerEvents: 'auto',
            minWidth: 230,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginBottom: 6 }}>
            <span className="pill pill-emerald" style={{ fontSize: 10 }}>
              <Box size={11} /> 3D DIGITAL TWIN
            </span>
            <span style={{ fontSize: 11, color: '#34d399', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <CheckCircle2 size={12} /> {modelSource === 'glb' ? 'GLB Loaded' : 'Interactive Twin'}
            </span>
          </div>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: '#f1f7f5', marginBottom: 6, maxWidth: 250, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {modelName}
          </div>
          <div className="font-mono-code" style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '3px 16px', fontSize: 11, color: '#9bb8ae' }}>
            <span>Topology</span>
            <span style={{ textAlign: 'right', color: '#e2e8f0' }}>{meshStats.topology}</span>
            <span>Faces</span>
            <span style={{ textAlign: 'right', color: '#6ee7b7' }}>{meshStats.faces.toLocaleString()}</span>
            <span>Vertices</span>
            <span style={{ textAlign: 'right', color: '#7dd3fc' }}>{meshStats.vertices.toLocaleString()}</span>
          </div>
        </div>

        {/* Upload .GLB Action Pill */}
        <div style={{ display: 'flex', gap: 8, pointerEvents: 'auto', alignItems: 'center', flexWrap: 'wrap' }}>
          <input
            ref={fileInputRef}
            type="file"
            accept=".glb,.gltf"
            style={{ display: 'none' }}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleFile(file);
            }}
          />
          <button
            className="btn-primary"
            style={{ padding: '8px 13px', fontSize: 12 }}
            onClick={() => fileInputRef.current?.click()}
            title="Upload your Thiruvalluvar .GLB file"
          >
            <Upload size={14} /> Load Your .GLB File
          </button>
          {modelSource === 'glb' && (
            <button className="btn-secondary" style={{ padding: '8px 10px' }} onClick={handleResetToProcedural} title="Revert to procedural twin">
              <Trash2 size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Three.js Canvas Mount */}
      <div ref={mountRef} style={{ width: '100%', height: '530px', cursor: 'grab' }} />

      {/* Projected 3D Spatial Hotspots */}
      {hotspotScreenPos.map((hs) =>
        hs.visible ? (
          <button
            key={hs.id}
            onClick={() => onSelectScenario?.(hs.scenarioId)}
            style={{
              position: 'absolute',
              left: `${hs.x}px`,
              top: `${hs.y}px`,
              transform: 'translate(-50%, -50%)',
              zIndex: 8,
              background: activeScenarioId === hs.scenarioId ? 'rgba(16, 185, 129, 0.92)' : 'rgba(6, 20, 17, 0.84)',
              color: activeScenarioId === hs.scenarioId ? '#03150f' : '#ecfdf5',
              border: `1px solid ${hs.color}`,
              borderRadius: 10,
              padding: '5px 9px',
              fontSize: 10.5,
              fontWeight: 700,
              cursor: 'pointer',
              backdropFilter: 'blur(8px)',
              boxShadow: '0 6px 18px rgba(0,0,0,0.45)',
              display: 'flex',
              alignItems: 'center',
              gap: 5,
              pointerEvents: 'auto',
              whiteSpace: 'nowrap',
            }}
          >
            <MapPin size={11} />
            <span>{hs.title}</span>
          </button>
        ) : null
      )}

      {/* Drag & Drop Overlay */}
      {isDraggingOver && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 25,
            background: 'rgba(6, 24, 19, 0.88)',
            border: '2px dashed #34d399',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
          }}
        >
          <Upload size={36} color="#34d399" />
          <div style={{ fontSize: 17, fontWeight: 700 }}>Drop your .GLB 3D model here</div>
          <div style={{ fontSize: 12.5, color: '#9bb8ae' }}>Persists locally in browser storage & auto-scales onto Kanyakumari Rock</div>
        </div>
      )}

      {loadingText && (
        <div
          style={{
            position: 'absolute',
            bottom: 72,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 20,
            background: 'rgba(5, 16, 14, 0.92)',
            border: '1px solid #34d399',
            borderRadius: 999,
            padding: '6px 14px',
            fontSize: 12,
            color: '#a7f3d0',
          }}
        >
          {loadingText}
        </div>
      )}

      {/* Bottom 3D Studio Control Bar */}
      <div
        style={{
          position: 'absolute',
          bottom: 14,
          left: 14,
          right: 14,
          zIndex: 10,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
          flexWrap: 'wrap',
          pointerEvents: 'none',
        }}
      >
        {/* Shader / Topology Modes */}
        <div
          style={{
            display: 'flex',
            gap: 5,
            background: 'rgba(5, 16, 14, 0.86)',
            border: '1px solid rgba(16, 185, 129, 0.25)',
            borderRadius: 12,
            padding: 5,
            backdropFilter: 'blur(12px)',
            pointerEvents: 'auto',
          }}
        >
          {[
            { id: 'clay', label: 'Clay', icon: Box },
            { id: 'granite', label: 'Granite', icon: Layers },
            { id: 'wireframe', label: 'Mesh', icon: Grid },
            { id: 'aura', label: 'SDG Aura', icon: Sparkles },
          ].map((m) => {
            const Icon = m.icon;
            return (
              <button
                key={m.id}
                onClick={() => setRenderMode(m.id)}
                className={`btn-secondary ${renderMode === m.id ? 'active' : ''}`}
                style={{ padding: '6px 10px', fontSize: 11.5 }}
              >
                <Icon size={13} /> {m.label}
              </button>
            );
          })}
        </div>

        {/* Camera & Block Indicator */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            background: 'rgba(5, 16, 14, 0.86)',
            border: '1px solid rgba(16, 185, 129, 0.25)',
            borderRadius: 12,
            padding: 5,
            backdropFilter: 'blur(12px)',
            pointerEvents: 'auto',
            flexWrap: 'wrap',
          }}
        >
          <span className="pill pill-cyan" style={{ fontSize: 10.5 }}>
            {activeBlock?.name || 'Agastheeswaram'} • {activeBlock?.lgd}
          </span>
          <button className="btn-secondary" style={{ padding: '6px 9px', fontSize: 11 }} onClick={() => setCameraPreset('full')}>
            <Camera size={12} /> Full
          </button>
          <button className="btn-secondary" style={{ padding: '6px 9px', fontSize: 11 }} onClick={() => setCameraPreset('pedestal')}>
            Pedestal
          </button>
          <button className="btn-secondary" style={{ padding: '6px 9px', fontSize: 11 }} onClick={() => setCameraPreset('crown')}>
            Scroll
          </button>
          <button className="btn-secondary" style={{ padding: '6px 9px', fontSize: 11 }} onClick={() => setCameraPreset('aerial')}>
            Aerial
          </button>
          <button
            className={`btn-secondary ${autoRotate ? 'active' : ''}`}
            style={{ padding: '6px 9px', fontSize: 11 }}
            onClick={() => setAutoRotate((v) => !v)}
          >
            {autoRotate ? <Pause size={12} /> : <RotateCw size={12} />}
          </button>
        </div>
      </div>
    </div>
  );
}
