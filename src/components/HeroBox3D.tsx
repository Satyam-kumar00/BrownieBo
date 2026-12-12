import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type { BrownieProduct } from '../data/brownies';

interface HeroBox3DProps {
  product: BrownieProduct;
  transitionTrigger: number;
  direction: 1 | -1;
  reducedMotion: boolean;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawBrownieArtwork(
  ctx: CanvasRenderingContext2D,
  product: BrownieProduct,
  w: number,
  h: number,
) {
  const { boxTheme, id } = product;

  // Base cream/blush/cocoa card surface
  const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
  bgGrad.addColorStop(0, boxTheme.primaryHex);
  bgGrad.addColorStop(1, boxTheme.secondaryHex === '#F7B5C9' ? '#3B180E' : boxTheme.primaryHex);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  // Subtle decorative grid inside box cover
  ctx.strokeStyle =
    boxTheme.textHex === '#FFF6EB'
      ? 'rgba(255, 246, 235, 0.08)'
      : 'rgba(45, 21, 14, 0.06)';
  ctx.lineWidth = 2;
  for (let gx = 0; gx < w; gx += 48) {
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, h);
    ctx.stroke();
  }
  for (let gy = 0; gy < h; gy += 48) {
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(w, gy);
    ctx.stroke();
  }

  // Soft cream arch window in middle for artwork
  ctx.save();
  drawRoundedRect(ctx, 42, 42, w - 84, h - 84, 28);
  ctx.strokeStyle = boxTheme.ribbonHex;
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.restore();

  // Top-right cocoa badge seal
  ctx.save();
  ctx.translate(w - 118, 118);
  ctx.fillStyle = '#2D150E';
  ctx.beginPath();
  for (let i = 0; i < 16; i++) {
    const angle = (i * Math.PI) / 8;
    const radius = i % 2 === 0 ? 54 : 47;
    const px = Math.cos(angle) * radius;
    const py = Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#FFF6EB';
  ctx.font = '800 18px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(boxTheme.cocoaLabel, 0, -4);
  ctx.font = '600 13px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#F7B5C9';
  ctx.fillText('PATISSERIE', 0, 18);
  ctx.restore();

  // Brand Title: BROWNIEBOX
  ctx.fillStyle = boxTheme.textHex;
  ctx.textAlign = 'center';
  ctx.font = '800 72px "Bricolage Grotesque", sans-serif';
  ctx.fillText('BROWNIE', w / 2, 168);
  ctx.font = '800 84px "Bricolage Grotesque", sans-serif';
  ctx.fillText('BOX', w / 2, 246);

  // Flavour script/editorial sub-headline
  ctx.fillStyle = boxTheme.ribbonHex === '#3A1C12' ? '#2D150E' : boxTheme.ribbonHex;
  if (boxTheme.textHex === '#FFF6EB') {
    ctx.fillStyle = '#F7B5C9';
  }
  ctx.font = '700 40px "Bricolage Grotesque", sans-serif';
  ctx.fillText(boxTheme.flavourTag, w / 2, 304);

  // Center illustration pedestal plate (warm cream ellipse)
  ctx.save();
  ctx.fillStyle = '#FFF6EB';
  ctx.shadowColor = 'rgba(29, 13, 7, 0.25)';
  ctx.shadowBlur = 24;
  ctx.shadowOffsetY = 14;
  ctx.beginPath();
  ctx.ellipse(w / 2, 650, 210, 62, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Plate inner rim
  ctx.strokeStyle = 'rgba(45, 21, 14, 0.12)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(w / 2, 646, 175, 44, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Draw stacked rich 3D-illustrated brownie squares on plate
  const drawBrownieSlice = (
    cx: number,
    cy: number,
    bw: number,
    bh: number,
    tiltDeg: number,
    topping: 'classic' | 'walnut' | 'fudge' | 'oreo' | 'double',
  ) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate((tiltDeg * Math.PI) / 180);

    // Side fudge body
    ctx.fillStyle = '#2B130B';
    drawRoundedRect(ctx, -bw / 2, -bh / 2 + 16, bw, bh, 12);
    ctx.fill();

    // Rich dark crumb texture specks
    ctx.fillStyle = '#4B2416';
    for (let sx = -bw / 2 + 16; sx < bw / 2 - 16; sx += 24) {
      for (let sy = -bh / 2 + 30; sy < bh / 2; sy += 20) {
        ctx.beginPath();
        ctx.arc(sx + (sy % 7), sy, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Glossy crackle top crust
    const crustGrad = ctx.createLinearGradient(-bw / 2, -bh / 2, bw / 2, -bh / 2 + 36);
    crustGrad.addColorStop(0, '#6A3824');
    crustGrad.addColorStop(0.5, '#542919');
    crustGrad.addColorStop(1, '#3D1C10');
    ctx.fillStyle = crustGrad;
    drawRoundedRect(ctx, -bw / 2 - 2, -bh / 2, bw + 4, 34, 10);
    ctx.fill();

    // Crackle lines
    ctx.strokeStyle = 'rgba(255, 240, 224, 0.22)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-bw * 0.35, -bh / 2 + 14);
    ctx.lineTo(-bw * 0.1, -bh / 2 + 22);
    ctx.lineTo(bw * 0.2, -bh / 2 + 12);
    ctx.stroke();

    // Flavour-specific toppings
    if (topping === 'walnut') {
      const nutPositions = [-48, 8, 52];
      nutPositions.forEach((nx) => {
        ctx.fillStyle = '#C98A4B';
        ctx.beginPath();
        ctx.ellipse(nx, -bh / 2 + 6, 18, 11, 0.15, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#734118';
        ctx.lineWidth = 2;
        ctx.stroke();
      });
    } else if (topping === 'fudge') {
      // Dripping molten ganache wave
      ctx.fillStyle = '#180904';
      ctx.beginPath();
      ctx.moveTo(-bw / 2 + 8, -bh / 2 + 24);
      ctx.quadraticCurveTo(-bw / 4, -bh / 2 + 74, 0, -bh / 2 + 34);
      ctx.quadraticCurveTo(bw / 4, -bh / 2 + 82, bw / 2 - 10, -bh / 2 + 26);
      ctx.lineTo(bw / 2 - 10, -bh / 2 + 6);
      ctx.lineTo(-bw / 2 + 8, -bh / 2 + 6);
      ctx.closePath();
      ctx.fill();
      // Glossy highlight on ganache
      ctx.strokeStyle = 'rgba(255, 245, 235, 0.4)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-bw * 0.2, -bh / 2 + 44);
      ctx.quadraticCurveTo(-bw * 0.1, -bh / 2 + 54, -bw * 0.02, -bh / 2 + 40);
      ctx.stroke();
    } else if (topping === 'oreo') {
      // Vanilla cream ribbon + dark cookie crumbles
      ctx.fillStyle = '#FAF2E6';
      drawRoundedRect(ctx, -bw / 2 + 12, -bh / 2 - 6, bw - 24, 18, 9);
      ctx.fill();
      ctx.fillStyle = '#1B110E';
      [-55, -20, 15, 50].forEach((ox, idx) => {
        ctx.beginPath();
        ctx.arc(ox, -bh / 2 - 6 + (idx % 2) * 4, 9, 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (topping === 'double') {
      // Chunks of dark and milk chocolate
      [
        { x: -50, y: -bh / 2 + 8, c: '#1C0B06' },
        { x: 0, y: -bh / 2 + 4, c: '#7D4226' },
        { x: 48, y: -bh / 2 + 9, c: '#1C0B06' },
      ].forEach((chunk) => {
        ctx.fillStyle = chunk.c;
        drawRoundedRect(ctx, chunk.x - 14, chunk.y - 10, 28, 20, 4);
        ctx.fill();
      });
    } else {
      // Classic sea salt flakes
      ctx.fillStyle = 'rgba(255, 250, 245, 0.8)';
      [-36, -6, 24, 48].forEach((sx, i) => {
        ctx.fillRect(sx, -bh / 2 + 8 + (i % 2) * 6, 5, 5);
      });
    }

    ctx.restore();
  };

  const toppingMode =
    id === 'walnut-brownie'
      ? 'walnut'
      : id === 'chocolate-fudge'
        ? 'fudge'
        : id === 'oreo-brownie'
          ? 'oreo'
          : id === 'double-chocolate'
            ? 'double'
            : 'classic';

  // Bottom two brownies & top hero brownie
  drawBrownieSlice(w / 2 - 52, 588, 200, 92, -5, toppingMode);
  drawBrownieSlice(w / 2 + 54, 578, 198, 92, 6, toppingMode);
  drawBrownieSlice(w / 2, 486, 212, 98, -2, toppingMode);

  // Bottom Net Weight & Batch Label (just like 400g on reference box)
  ctx.save();
  ctx.fillStyle = '#FFF6EB';
  drawRoundedRect(ctx, 64, h - 126, 134, 56, 12);
  ctx.fill();
  ctx.strokeStyle = '#2D150E';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#2D150E';
  ctx.textAlign = 'center';
  ctx.font = '800 28px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`${product.weightGrams} g`, 131, h - 89);
  ctx.restore();

  // Bottom-right batch tag
  ctx.fillStyle = boxTheme.textHex;
  ctx.textAlign = 'right';
  ctx.font = '700 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(boxTheme.badgeText, w - 68, h - 92);
}

function createBoxSideTexture(product: BrownieProduct): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 896;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = product.boxTheme.secondaryHex;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = product.boxTheme.ribbonHex;
  ctx.lineWidth = 6;
  ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);

  ctx.save();
  ctx.translate(canvas.width / 2, canvas.height / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle =
    product.boxTheme.secondaryHex === '#F7B5C9' ? '#2D150E' : '#FFF6EB';
  ctx.textAlign = 'center';
  ctx.font = '800 48px "Bricolage Grotesque", sans-serif';
  ctx.fillText('BROWNIEBOX', 0, -10);
  ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#F7B5C9';
  if (product.boxTheme.secondaryHex === '#F7B5C9') {
    ctx.fillStyle = '#4A1F14';
  }
  ctx.fillText(
    `${product.name.toUpperCase()} · ${product.weightGrams}G`,
    0,
    30,
  );
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBoxTopTexture(product: BrownieProduct): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = product.boxTheme.accentHex;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = product.boxTheme.ribbonHex;
  ctx.fillRect(0, canvas.height / 2 - 18, canvas.width, 36);

  ctx.fillStyle = '#2D150E';
  ctx.textAlign = 'center';
  ctx.font = '800 32px "Bricolage Grotesque", sans-serif';
  ctx.fillText('BROWNIEBOX', canvas.width / 2, 74);
  ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('HANDCRAFTED IN SMALL BATCHES', canvas.width / 2, 204);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBoxFrontTexture(product: BrownieProduct): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 896;
  const ctx = canvas.getContext('2d')!;
  drawBrownieArtwork(ctx, product, canvas.width, canvas.height);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 124);
  grad.addColorStop(0, 'rgba(45, 21, 14, 0.42)');
  grad.addColorStop(0.55, 'rgba(45, 21, 14, 0.18)');
  grad.addColorStop(1, 'rgba(45, 21, 14, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function HeroBox3D({
  product,
  transitionTrigger,
  direction,
  reducedMotion,
}: HeroBox3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const productRef = useRef(product);
  const reducedMotionRef = useRef(reducedMotion);
  const targetSpinOffsetRef = useRef(0);
  const pointerTiltRef = useRef({ x: 0, y: 0 });
  const updateTexturesRef = useRef<((p: BrownieProduct) => void) | null>(null);

  productRef.current = product;
  reducedMotionRef.current = reducedMotion;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isSoftwareGl = (() => {
      const gl = document.createElement('canvas').getContext('webgl2');
      if (!gl) return true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    const scene = new THREE.Scene();

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 480;

    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 100);
    camera.position.set(0, 0.25, 6.9);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2),
    );
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(
      new RoomEnvironment(),
      0.04,
    ).texture;
    scene.environment = envTexture;
    pmremGenerator.dispose();

    // 3-point warm/cool studio lighting
    const hemiLight = new THREE.HemisphereLight(0xfff5ec, 0x4b2216, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1e0, 1.9);
    keyLight.position.set(4.2, 5.5, 5.0);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xffd0e0, 1.15);
    rimLight.position.set(-4.5, 2.5, -3.5);
    scene.add(rimLight);

    // Master hero group
    const heroGroup = new THREE.Group();
    scene.add(heroGroup);

    const boxGroup = new THREE.Group();
    heroGroup.add(boxGroup);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    const makeMaterials = (p: BrownieProduct) => {
      const frontTex = createBoxFrontTexture(p);
      const sideTex = createBoxSideTexture(p);
      const topTex = createBoxTopTexture(p);
      frontTex.anisotropy = maxAniso;
      sideTex.anisotropy = maxAniso;
      topTex.anisotropy = maxAniso;

      const matProps = {
        roughness: 0.42,
        metalness: 0.04,
        clearcoat: 0.25,
        clearcoatRoughness: 0.35,
      };

      return {
        frontTex,
        sideTex,
        topTex,
        materials: [
          new THREE.MeshPhysicalMaterial({ map: sideTex, ...matProps }), // right
          new THREE.MeshPhysicalMaterial({ map: sideTex, ...matProps }), // left
          new THREE.MeshPhysicalMaterial({ map: topTex, ...matProps }), // top
          new THREE.MeshPhysicalMaterial({
            color: p.boxTheme.secondaryHex,
            roughness: 0.65,
            metalness: 0.02,
          }), // bottom
          new THREE.MeshPhysicalMaterial({ map: frontTex, ...matProps }), // front
          new THREE.MeshPhysicalMaterial({ map: frontTex, ...matProps }), // back
        ],
      };
    };

    // Part 1: Main Box Silhouette
    const boxGeom = new THREE.BoxGeometry(2.05, 2.86, 0.78);
    let currentMatBundle = makeMaterials(productRef.current);
    const boxMesh = new THREE.Mesh(boxGeom, currentMatBundle.materials);
    boxMesh.castShadow = true;
    boxMesh.receiveShadow = true;
    boxGroup.add(boxMesh);

    // Part 2: Embossed Metallic Gold Foil Top Ribbon Band
    const ribbonGeom = new THREE.BoxGeometry(2.08, 0.075, 0.81);
    const foilMat = new THREE.MeshPhysicalMaterial({
      color: 0xd49b54,
      metalness: 0.88,
      roughness: 0.22,
      clearcoat: 0.6,
      clearcoatRoughness: 0.15,
    });
    const ribbonMesh = new THREE.Mesh(ribbonGeom, foilMat);
    ribbonMesh.position.y = 1.24;
    boxGroup.add(ribbonMesh);

    // Part 3: Raised Gold Foil Crest Seal on Right Spine Corner
    const sealGeom = new THREE.CylinderGeometry(0.16, 0.16, 0.04, 24);
    sealGeom.rotateX(Math.PI / 2);
    const sealMesh = new THREE.Mesh(sealGeom, foilMat);
    sealMesh.position.set(0.7, -1.06, 0.39);
    boxGroup.add(sealMesh);

    // Part 4: Soft Contact Shadow Plane underneath
    const shadowTex = createShadowTexture();
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.72,
    });
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2, 1.35),
      shadowMat,
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(0, -1.72, 0);
    heroGroup.add(shadowPlane);

    // Part 5: 4 Floating 3D Chocolate Chunks orbiting gently around the box
    const chunkShape = new THREE.Shape();
    chunkShape.moveTo(-0.14, -0.14);
    chunkShape.lineTo(0.14, -0.14);
    chunkShape.lineTo(0.14, 0.14);
    chunkShape.lineTo(-0.14, 0.14);
    chunkShape.closePath();

    const chunkGeom = new THREE.ExtrudeGeometry(chunkShape, {
      depth: 0.12,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.025,
      bevelSegments: 2,
    });
    chunkGeom.center();

    const darkChocMat = new THREE.MeshPhysicalMaterial({
      color: 0x2a120a,
      roughness: 0.36,
      metalness: 0.05,
      clearcoat: 0.35,
      clearcoatRoughness: 0.28,
    });
    const milkChocMat = new THREE.MeshPhysicalMaterial({
      color: 0x5c2c18,
      roughness: 0.42,
      metalness: 0.04,
      clearcoat: 0.25,
    });

    const chunkConfigs = [
      { pos: [-1.52, 0.86, 0.55], rot: [0.4, 0.6, 0.2], scale: 1.05, mat: darkChocMat },
      { pos: [1.56, 0.68, -0.2], rot: [-0.3, 0.8, 0.5], scale: 0.9, mat: milkChocMat },
      { pos: [-1.45, -0.82, 0.2], rot: [0.6, -0.4, 0.7], scale: 0.85, mat: milkChocMat },
      { pos: [1.46, -0.86, 0.52], rot: [-0.5, 0.3, -0.4], scale: 1.1, mat: darkChocMat },
    ];

    const chunkMeshes = chunkConfigs.map((cfg) => {
      const m = new THREE.Mesh(chunkGeom, cfg.mat);
      m.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
      m.rotation.set(cfg.rot[0], cfg.rot[1], cfg.rot[2]);
      m.scale.setScalar(cfg.scale);
      heroGroup.add(m);
      return { mesh: m, baseY: cfg.pos[1], baseRot: cfg.rot };
    });

    updateTexturesRef.current = (nextProduct: BrownieProduct) => {
      const nextBundle = makeMaterials(nextProduct);
      boxMesh.material = nextBundle.materials;

      currentMatBundle.frontTex.dispose();
      currentMatBundle.sideTex.dispose();
      currentMatBundle.topTex.dispose();
      currentMatBundle.materials.forEach((m) => m.dispose());
      currentMatBundle = nextBundle;
    };

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      pointerTiltRef.current = { x: nx, y: ny };
    };

    const handlePointerLeave = () => {
      pointerTiltRef.current = { x: 0, y: 0 };
    };

    container.addEventListener('pointermove', handlePointerMove);
    container.addEventListener('pointerleave', handlePointerLeave);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 420;
      const h = container.clientHeight || 480;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();
    let frameId = 0;
    let currentRotY = -0.26;
    let currentRotX = 0.06;
    let currentSpin = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      const reduce = reducedMotionRef.current;

      const idleFloat = reduce ? 0 : Math.sin(elapsed * 1.45) * 0.085;
      const idleSway = reduce ? 0 : Math.sin(elapsed * 0.85) * 0.08;

      const targetY =
        -0.24 +
        idleSway +
        (reduce ? 0 : pointerTiltRef.current.x * 0.24) +
        targetSpinOffsetRef.current;
      const targetX =
        0.06 + (reduce ? 0 : -pointerTiltRef.current.y * 0.14);

      currentSpin = THREE.MathUtils.damp(
        currentSpin,
        targetSpinOffsetRef.current,
        6.5,
        delta,
      );
      currentRotY = THREE.MathUtils.damp(
        currentRotY,
        targetY - targetSpinOffsetRef.current + currentSpin,
        5.5,
        delta,
      );
      currentRotX = THREE.MathUtils.damp(currentRotX, targetX, 5.5, delta);

      boxGroup.rotation.y = currentRotY;
      boxGroup.rotation.x = currentRotX;
      boxGroup.position.y = idleFloat;

      // Subtle shadow breathing with float height
      shadowPlane.scale.setScalar(1 - idleFloat * 0.35);

      // Orbiting chocolate chunks
      chunkMeshes.forEach((item, idx) => {
        if (!reduce) {
          item.mesh.position.y =
            item.baseY + Math.sin(elapsed * 1.6 + idx * 1.4) * 0.12;
          item.mesh.rotation.x = item.baseRot[0] + elapsed * 0.35;
          item.mesh.rotation.y = item.baseRot[1] + elapsed * 0.42;
        }
      });

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);

      boxGeom.dispose();
      ribbonGeom.dispose();
      sealGeom.dispose();
      chunkGeom.dispose();
      shadowPlane.geometry.dispose();
      shadowTex.dispose();
      shadowMat.dispose();
      foilMat.dispose();
      darkChocMat.dispose();
      milkChocMat.dispose();
      envTexture.dispose();
      currentMatBundle.frontTex.dispose();
      currentMatBundle.sideTex.dispose();
      currentMatBundle.topTex.dispose();
      currentMatBundle.materials.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Update textures & trigger smooth 360-degree turn when active flavour changes
  useEffect(() => {
    if (transitionTrigger === 0) return;
    if (!reducedMotionRef.current) {
      targetSpinOffsetRef.current += direction * Math.PI * 2;
    }
    updateTexturesRef.current?.(product);
  }, [product, transitionTrigger, direction]);

  return (
    <div
      ref={containerRef}
      aria-label={`Interactive 3D packaging box for ${product.name}`}
      className="w-full h-[360px] sm:h-[420px] lg:h-[490px] cursor-grab active:cursor-grabbing select-none"
    />
  );
}
