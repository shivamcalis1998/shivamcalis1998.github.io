"use client";
import { useEffect } from "react";
import { mapNodes, EDGES } from "./data";
import * as THREE_NS from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
gsap.registerPlugin(ScrollTrigger);
const T = Object.assign({}, THREE_NS, {
  RoomEnvironment,
  RoundedBoxGeometry,
  EffectComposer,
  RenderPass,
  UnrealBloomPass,
  OutputPass,
  ShaderPass,
});
/** @this {import("./portfolio").default} */
function startExperience(els) {
  var self = this;
  var doc = els.doc;
  const webgl = !!document.createElement("canvas").getContext("webgl2");
  document.documentElement.classList.toggle("no-webgl", !webgl);
  var CYAN = 0x2ee6f6,
    PLUM = 0x9b5cff,
    BG = 0x060608;
  var mq = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : null;
  var fine = !!(
    window.matchMedia && window.matchMedia("(pointer: fine)").matches
  );
  if (gsap) gsap.ticker.lagSmoothing(0); // transitions finish in real time even on slow frames
  var mouse = { x: 0, y: 0, cx: -100, cy: -100, seen: false };
  var onMove = function (e) {
    mouse.x = (e.clientX / (window.innerWidth || 1)) * 2 - 1;
    mouse.y = (e.clientY / (window.innerHeight || 1)) * 2 - 1;
    mouse.cx = e.clientX;
    mouse.cy = e.clientY;
    mouse.seen = true;
  };
  window.addEventListener("pointermove", onMove, { passive: true });
  this._cleanups.push(function () {
    window.removeEventListener("pointermove", onMove);
  });

  var clamp01 = function (x) {
    return x < 0 ? 0 : x > 1 ? 1 : x;
  };
  var seg = function (p, a, b) {
    return clamp01((p - a) / (b - a));
  };
  var ease = function (x) {
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  };
  var lerp = function (a, b, k) {
    return a + (b - a) * k;
  };
  var RB = T.RoundedBoxGeometry;
  const fonts = getComputedStyle(doc.documentElement);
  const FONT_D = fonts.getPropertyValue("--disp");
  const FONT_B = fonts.getPropertyValue("--body");
  const FONT_M = fonts.getPropertyValue("--mono");

  /* ---------- adaptive rendering: tier from device hints, refined by measured frame rate ---------- */
  var mem =
      ("deviceMemory" in navigator ? Number(navigator.deviceMemory) : 0) || 8,
    cores = navigator.hardwareConcurrency || 8,
    coarse = !fine;
  var tier = 2;
  if (coarse || mem <= 4 || cores <= 4) tier = 1;
  if (coarse && (mem <= 3 || cores <= 4)) tier = 0;
  var Q = {
    tier: tier,
    name: ["Lite", "Balanced", "High"][tier],
    dpr: Math.min(window.devicePixelRatio || 1, [1, 1.5, 1.75][tier]),
    part: [0.35, 0.65, 1][tier],
    shadows: tier >= 1,
    bloom: tier >= 1,
    fps: 0,
  };
  this._quality = Q;

  var scenes = [];
  var clockT = 2.0;
  var story = { p: 0, target: 0 };

  var canvasTex = function (w, h, draw, srgb) {
    var c = doc.createElement("canvas");
    c.width = w;
    c.height = h;
    var g = c.getContext("2d");
    draw(g, w, h);
    var t = new T.CanvasTexture(c);
    if (srgb !== false) t.colorSpace = T.SRGBColorSpace;
    t.anisotropy = 8;
    t.userData.redraw = function (fn) {
      fn(g, w, h);
      t.needsUpdate = true;
    };
    return t;
  };
  var rr = function (g, x, y, w, h, r) {
    g.beginPath();
    g.moveTo(x + r, y);
    g.arcTo(x + w, y, x + w, y + h, r);
    g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r);
    g.arcTo(x, y, x + w, y, r);
    g.closePath();
  };
  var glowTex = canvasTex(128, 128, function (g) {
    var gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, "rgba(255,255,255,1)");
    gr.addColorStop(0.22, "rgba(255,255,255,0.45)");
    gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr;
    g.fillRect(0, 0, 128, 128);
  });

  var FinishShader = {
    uniforms: {
      tDiffuse: { value: null },
      uTime: { value: 0 },
      uRes: { value: new T.Vector2(1, 1) },
      uVig: { value: 0.5 },
    },
    vertexShader:
      "varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",
    fragmentShader: [
      "uniform sampler2D tDiffuse; uniform float uTime; uniform vec2 uRes; uniform float uVig; varying vec2 vUv;",
      "float rand(vec2 c){ return fract(sin(dot(c, vec2(12.9898,78.233)))*43758.5453); }",
      "void main(){",
      " vec2 d=vUv-0.5; float r=dot(d,d); float ca=0.005*r;",
      " vec4 c=texture2D(tDiffuse,vUv);",
      " c.r=texture2D(tDiffuse,vUv+d*ca).r; c.b=texture2D(tDiffuse,vUv-d*ca).b;",
      " float vig=smoothstep(0.9,0.25,length(d*vec2(1.0,1.15)));",
      " c.rgb*=mix(1.0-uVig,1.0,vig);",
      " float n=rand(vUv*uRes+fract(uTime*7.0)*91.0)-0.5;",
      " c.rgb+=n*0.012*(0.35+c.rgb);",
      " gl_FragColor=c;",
      "}",
    ].join("\n"),
  };

  function lazyScene(canvas, build) {
    if (!canvas || !webgl) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        if (!self._alive) return;
        build();
        if (self._reduce) reducedRender();
      },
      { rootMargin: "650px" },
    );
    observer.observe(canvas);
    self._cleanups.push(() => observer.disconnect());
  }
  var make = function (canvas, opts, build) {
    if (!canvas || !webgl) return null;
    var renderer = new T.WebGLRenderer({
      canvas: canvas,
      antialias: Q.tier > 0,
      alpha: !!opts.alpha,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Q.dpr);
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = opts.exposure || 1.0;
    renderer.setClearColor(
      opts.clear != null ? opts.clear : BG,
      opts.alpha ? 0 : 1,
    );
    if (opts.shadows && Q.shadows) {
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = T.VSMShadowMap;
    }
    var scene = new T.Scene();
    if (!opts.alpha)
      scene.background = new T.Color(opts.clear != null ? opts.clear : BG);
    var camera = opts.ortho
      ? new T.OrthographicCamera(-1, 1, 1, -1, 0, 1)
      : new T.PerspectiveCamera(opts.fov || 30, 1, 0.1, 120);
    let environment;
    if (opts.env) {
      var pm = new T.PMREMGenerator(renderer);
      const room = new T.RoomEnvironment();
      environment = pm.fromScene(room, 0.04);
      scene.environment = environment.texture;
      room.dispose();
      pm.dispose();
    }
    var composer = null,
      bloom = null,
      finish = null;
    if (!opts.plain) {
      composer = new T.EffectComposer(renderer);
      composer.addPass(new T.RenderPass(scene, camera));
      bloom = new T.UnrealBloomPass(
        new T.Vector2(256, 256),
        opts.bloom || 0.3,
        opts.bloomRadius || 0.4,
        opts.threshold || 1.0,
      );
      bloom.enabled = Q.bloom;
      composer.addPass(bloom);
      finish = new T.ShaderPass(FinishShader);
      finish.uniforms.uVig.value = opts.vignette == null ? 0.4 : opts.vignette;
      composer.addPass(finish);
      composer.addPass(new T.OutputPass());
    }
    var sc = {
      canvas: canvas,
      renderer: renderer,
      scene: scene,
      camera: camera,
      composer: composer,
      finish: finish,
      bloom: bloom,
      visible: true,
      active: true,
      rotY: 0,
      rotX: 0,
      velY: 0,
      velX: 0,
      dragging: false,
      aspect: 1,
      onResize: null,
      w: 1,
      h: 1,
    };
    sc.update = build(sc);
    sc.resize = function () {
      var w = canvas.clientWidth || 1,
        h = canvas.clientHeight || 1;
      sc.w = w;
      sc.h = h;
      renderer.setPixelRatio(Q.dpr);
      renderer.setSize(w, h, false);
      if (composer) {
        composer.setPixelRatio(Q.dpr);
        composer.setSize(w, h);
        bloom.resolution.set(w / 2, h / 2);
        finish.uniforms.uRes.value.set(w * Q.dpr, h * Q.dpr);
      }
      if (camera instanceof T.PerspectiveCamera) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      }
      sc.aspect = w / h;
      if (sc.onResize) sc.onResize();
      if (!opts.manual) renderOne(sc, clockT, 0);
    };
    sc.resize();
    if (window.ResizeObserver) {
      var ro = new ResizeObserver(sc.resize);
      ro.observe(canvas);
      self._cleanups.push(function () {
        ro.disconnect();
      });
    }
    if (window.IntersectionObserver && !opts.manual) {
      var io = new IntersectionObserver(
        function (es) {
          es.forEach(function (e) {
            sc.visible = e.isIntersecting;
            if (sc.visible && self._reduce) renderOne(sc, 2, 0);
          });
        },
        { rootMargin: "150px" },
      );
      io.observe(canvas);
      self._cleanups.push(function () {
        io.disconnect();
      });
    }
    if (opts.draggable) {
      var lx = 0,
        ly = 0,
        moved = 0;
      canvas.style.touchAction = "pan-y";
      var down = function (e) {
        sc.dragging = true;
        moved = 0;
        lx = e.clientX;
        ly = e.clientY;
        sc.velY = 0;
        sc.velX = 0;
        try {
          canvas.setPointerCapture(e.pointerId);
        } catch (x) {}
      };
      var mv = function (e) {
        if (!sc.dragging) return;
        var dx = e.clientX - lx,
          dy = e.clientY - ly;
        lx = e.clientX;
        ly = e.clientY;
        moved += Math.abs(dx) + Math.abs(dy);
        sc.rotY += dx * 0.009;
        sc.velY = dx * 0.009;
        sc.rotX = Math.max(-0.6, Math.min(0.6, sc.rotX + dy * 0.004));
        sc.velX = dy * 0.004;
        if (self._reduce) renderOne(sc, clockT, 0);
      };
      var up = function (e) {
        var wasDrag = moved > 6;
        sc.dragging = false;
        if (!wasDrag && sc.onTap) sc.onTap(e);
      };
      canvas.addEventListener("pointerdown", down);
      canvas.addEventListener("pointermove", mv);
      canvas.addEventListener("pointerup", up);
      const cancel = () => {
        sc.dragging = false;
      };
      canvas.addEventListener("pointercancel", cancel);
      self._cleanups.push(function () {
        canvas.removeEventListener("pointercancel", cancel);
        canvas.removeEventListener("pointerdown", down);
        canvas.removeEventListener("pointermove", mv);
        canvas.removeEventListener("pointerup", up);
      });
    }
    self._cleanups.push(function () {
      scene.traverse((o) => {
        if (o instanceof T.Light) o.shadow?.dispose();
        if (!(
          o instanceof T.Mesh ||
          o instanceof T.Sprite ||
          o instanceof T.Line ||
          o instanceof T.Points
        ))
          return;
        o.geometry?.dispose();

        if (o instanceof T.InstancedMesh) o.dispose();
        for (const mat of [].concat(o.material || [])) {
          for (const prop of Object.values(mat))
            if (prop?.isTexture) prop.dispose();
          mat.dispose();
        }
      });
      environment?.dispose();
      composer?.passes.forEach((pass) => pass.dispose?.());
      composer?.dispose();
      renderer.dispose();
    });
    scenes.push(sc);
    return sc;
  };
  var renderOne = function (sc, t, dt) {
    sc.update(t, dt);
    if (sc.composer) {
      sc.finish.uniforms.uTime.value = t;
      sc.composer.render(dt || 0.016);
    } else sc.renderer.render(sc.scene, sc.camera);
  };
  var inertia = function (sc, dt) {
    if (!sc.dragging && dt > 0) {
      sc.rotY += sc.velY;
      sc.velY *= Math.pow(0.9, dt * 60);
      sc.rotY *= Math.pow(0.985, dt * 60);
      sc.rotX *= Math.pow(0.96, dt * 60);
    }
  };
  var ray = new T.Raycaster(),
    ndc = new T.Vector2();
  var setNdc = function (sc) {
    var r = sc.canvas.getBoundingClientRect();
    ndc.set(
      ((mouse.cx - r.left) / (r.width || 1)) * 2 - 1,
      -((mouse.cy - r.top) / (r.height || 1)) * 2 + 1,
    );
    return (
      mouse.cx >= r.left &&
      mouse.cx <= r.right &&
      mouse.cy >= r.top &&
      mouse.cy <= r.bottom
    );
  };

  /* =================== HERO: living neural core =================== */
  var NOISE = [
    "vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}",
    "vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}",
    "vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}",
    "vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}",
    "float snoise(vec3 v){",
    " const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);",
    " vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);",
    " vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);",
    " vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;",
    " i=mod289(i);",
    " vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));",
    " float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx;",
    " vec4 j=p-49.0*floor(p*ns.z*ns.z); vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);",
    " vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);",
    " vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);",
    " vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));",
    " vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;",
    " vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);",
    " vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));",
    " p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;",
    " vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;",
    " return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));",
    "}",
  ].join("\n");
  var DUST_VS = [
    "attribute vec3 aColor; attribute float aSize;",
    "uniform float uTime; uniform vec3 uMouse; uniform float uRepel; uniform float uPulse; uniform float uPx;",
    "varying vec3 vC;",
    "void main(){",
    " vec3 p=position;",
    " vec3 d=p-uMouse; float dl=length(d);",
    " p+=normalize(d+vec3(1e-4))*uRepel*0.9*exp(-dl*dl*0.8);",
    " float rl=length(p.xz); float pr=uPulse*3.4+1.6;",
    " p+=normalize(vec3(p.x,0.0,p.z)+vec3(1e-4))*0.55*exp(-pow(rl-pr,2.0)*2.5)*max(0.0,1.0-uPulse*0.45);",
    " vec4 mv=modelViewMatrix*vec4(p,1.0);",
    " gl_PointSize=aSize*uPx/(-mv.z);",
    " gl_Position=projectionMatrix*mv; vC=aColor;",
    "}",
  ].join("\n");
  var DUST_FS =
    "varying vec3 vC; void main(){ vec2 c=gl_PointCoord-0.5; float a=smoothstep(0.5,0.05,length(c)); gl_FragColor=vec4(vC*a,a); }";

  var heroSc = make(
    els.hero,
    {
      env: true,
      fov: 32,
      bloom: 0.28,
      bloomRadius: 0.4,
      threshold: 0.95,
      vignette: 0.35,
    },
    function (sc) {
      var scene = sc.scene,
        camera = sc.camera;
      camera.position.set(0, 0, 9);
      var root = new T.Group();
      scene.add(root);
      var group = new T.Group();
      root.add(group);

      var kL = new T.DirectionalLight(0xffffff, 0.9);
      kL.position.set(3, 4, 5);
      scene.add(kL);
      var cL = new T.DirectionalLight(CYAN, 1.6);
      cL.position.set(-5, 1.5, -2);
      scene.add(cL);
      var pL = new T.DirectionalLight(PLUM, 1.1);
      pL.position.set(5, -1, -1);
      scene.add(pL);
      var U = {
        uTime: { value: 0 },
        uAmp: { value: 0.075 },
        uHit: { value: new T.Vector3(0, 0, 1) },
        uHitAmt: { value: 0 },
        uPulseO: { value: new T.Vector3(0, 0, 1) },
        uPulse: { value: 10 },
      };
      var mat = new T.MeshPhysicalMaterial({
        color: 0x101a24,
        metalness: 0.35,
        roughness: 0.18,
        clearcoat: 1,
        clearcoatRoughness: 0.08,
        iridescence: 1,
        iridescenceIOR: 1.7,
        iridescenceThicknessRange: [260, 720],
        envMapIntensity: 1.0,
        emissive: 0x000000,
      });
      mat.userData.uniforms = U;
      var CORE_FN = [
        "uniform float uTime; uniform float uAmp; uniform vec3 uHit; uniform float uHitAmt; uniform vec3 uPulseO; uniform float uPulse; varying float vTouch;",
        NOISE,
        "float field(vec3 n){ float t=uTime; return snoise(n*0.7+vec3(0.0,t*0.14,t*0.05))*0.8 + snoise(n*1.4-vec3(t*0.09))*0.2; }",
        "float touchF(vec3 n){ float d=distance(n,uHit); return uHitAmt*(-0.14*exp(-d*d*8.0) + 0.018*sin(d*18.0-uTime*6.0)*exp(-d*2.4)); }",
        "float pulseF(vec3 n){ float a=acos(clamp(dot(n,uPulseO),-1.0,1.0)); float r=uPulse*1.6; return 0.09*exp(-pow(a-r,2.0)*14.0)*max(0.0,1.0-uPulse*0.55); }",
        "vec3 dispP(vec3 n){ return n*(1.0+field(n)*uAmp+touchF(n)+pulseF(n)); }",
      ].join("\n");
      mat.onBeforeCompile = function (sh) {
        Object.keys(U).forEach(function (k) {
          sh.uniforms[k] = U[k];
        });
        sh.vertexShader = sh.vertexShader
          .replace("#include <common>", "#include <common>\n" + CORE_FN)
          .replace(
            "#include <beginnormal_vertex>",
            [
              "float R0 = length(position); vec3 nrm0 = position / R0;",
              "vec3 up0 = abs(nrm0.y) < 0.99 ? vec3(0.0,1.0,0.0) : vec3(1.0,0.0,0.0);",
              "vec3 tg0 = normalize(cross(nrm0, up0)); vec3 bt0 = normalize(cross(nrm0, tg0));",
              "vec3 P0 = dispP(nrm0); vec3 P1 = dispP(normalize(nrm0 + tg0*0.008)); vec3 P2 = dispP(normalize(nrm0 + bt0*0.008));",
              "vec3 objectNormal = normalize(cross(P1 - P0, P2 - P0)); if (dot(objectNormal, nrm0) < 0.0) objectNormal = -objectNormal;",
              "#ifdef USE_TANGENT",
              "vec3 objectTangent = vec3( tangent.xyz );",
              "#endif",
              "vTouch = uHitAmt*exp(-pow(distance(nrm0,uHit),2.0)*22.0) + pulseF(nrm0)*2.5;",
            ].join("\n"),
          )
          .replace("#include <begin_vertex>", "vec3 transformed = P0 * R0;");
        sh.fragmentShader = sh.fragmentShader
          .replace(
            "#include <common>",
            "#include <common>\nvarying float vTouch;",
          )
          .replace(
            "#include <emissivemap_fragment>",
            "#include <emissivemap_fragment>\ntotalEmissiveRadiance += vec3(0.18,0.9,0.96) * clamp(vTouch,0.0,1.0) * 0.3;",
          )
          .replace(
            "#include <opaque_fragment>",
            "float frs = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 3.2);\noutgoingLight += mix(vec3(0.62,0.36,1.0), vec3(0.18,0.9,0.96), smoothstep(-0.4, 0.5, normal.y + normal.x * 0.4)) * frs * 0.85;\n#include <opaque_fragment>",
          );
      };
      var core = new T.Mesh(
        new T.SphereGeometry(
          1.22,
          Q.tier === 0 ? 128 : 256,
          Q.tier === 0 ? 96 : 192,
        ),
        mat,
      );
      group.add(core);
      var halo = new T.Sprite(
        new T.SpriteMaterial({
          map: glowTex,
          color: CYAN,
          transparent: true,
          opacity: 0.12,
          blending: T.AdditiveBlending,
          depthWrite: false,
        }),
      );
      halo.scale.set(8, 8, 1);
      halo.position.z = -1.5;
      root.add(halo);
      var shellGeo = new T.IcosahedronGeometry(1.85, 1);
      var shell = new T.LineSegments(
        new T.EdgesGeometry(shellGeo),
        new T.LineBasicMaterial({
          color: CYAN,
          transparent: true,
          opacity: 0.06,
          depthWrite: false,
        }),
      );
      group.add(shell);
      var mkRing = function (r, tiltX, tiltZ, op) {
        var ring = new T.Mesh(
          new T.TorusGeometry(r, 0.0045, 8, 256),
          new T.MeshBasicMaterial({
            color: CYAN,
            transparent: true,
            opacity: op,
            depthWrite: false,
          }),
        );
        ring.rotation.set(tiltX, 0, tiltZ);
        var sat = new T.Mesh(
          new T.SphereGeometry(0.045, 16, 16),
          new T.MeshBasicMaterial({
            color: new T.Color(0.9, 1.0, 1.05),
          }),
        );
        ring.add(sat);
        root.add(ring);
        return { sat: sat, r: r };
      };
      var r1 = mkRing(2.35, 1.25, 0.35, 0.28);
      var r2 = mkRing(2.75, 1.7, -0.6, 0.14);
      // GPU particles: repelled by the cursor, pushed out by a click pulse
      var N = Math.round(2400 * Q.part),
        pos = new Float32Array(N * 3),
        col = new Float32Array(N * 3),
        siz = new Float32Array(N);
      var cA = new T.Color(CYAN),
        cB = new T.Color(PLUM),
        cW = new T.Color(0xffffff);
      for (var i = 0; i < N; i++) {
        var a = Math.random() * Math.PI * 2,
          rr2 = 2.0 + Math.pow(Math.random(), 1.6) * 3.8,
          yy = (Math.random() - 0.5) * (0.25 + rr2 * 0.2);
        pos[i * 3] = Math.cos(a) * rr2;
        pos[i * 3 + 1] = yy;
        pos[i * 3 + 2] = Math.sin(a) * rr2;
        var c = Math.random() < 0.7 ? cA : Math.random() < 0.5 ? cB : cW;
        col[i * 3] = c.r * 0.6;
        col[i * 3 + 1] = c.g * 0.6;
        col[i * 3 + 2] = c.b * 0.6;
        siz[i] = 0.025 + Math.random() * 0.05;
      }
      var dg = new T.BufferGeometry();
      dg.setAttribute("position", new T.BufferAttribute(pos, 3));
      dg.setAttribute("aColor", new T.BufferAttribute(col, 3));
      dg.setAttribute("aSize", new T.BufferAttribute(siz, 1));
      var dustMat = new T.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uMouse: { value: new T.Vector3(99, 99, 99) },
          uRepel: { value: 0 },
          uPulse: { value: 10 },
          uPx: { value: 400 },
        },
        vertexShader: DUST_VS,
        fragmentShader: DUST_FS,
        transparent: true,
        depthWrite: false,
        blending: T.AdditiveBlending,
      });
      var dust = new T.Points(dg, dustMat);
      dust.rotation.x = 0.32;
      dust.rotation.z = -0.12;
      root.add(dust);
      // neural connections: drifting nodes link up when close
      var NN = Math.round(80 * Q.part) + 20,
        nodes = [];
      for (var k = 0; k < NN; k++) {
        var th = Math.random() * Math.PI * 2,
          ph = Math.acos(Math.random() * 2 - 1),
          rad = 1.9 + Math.random() * 1.3;
        nodes.push({
          b: new T.Vector3(
            Math.sin(ph) * Math.cos(th) * rad,
            Math.cos(ph) * rad * 0.8,
            Math.sin(ph) * Math.sin(th) * rad,
          ),
          p: new T.Vector3(),
          s: Math.random() * 6,
          f: 0.2 + Math.random() * 0.4,
        });
      }
      var MAXSEG = 360,
        lpos = new Float32Array(MAXSEG * 6),
        lcol = new Float32Array(MAXSEG * 6);
      var lg = new T.BufferGeometry();
      lg.setAttribute("position", new T.BufferAttribute(lpos, 3));
      lg.setAttribute("color", new T.BufferAttribute(lcol, 3));
      var links = new T.LineSegments(
        lg,
        new T.LineBasicMaterial({
          vertexColors: true,
          transparent: true,
          opacity: 0.9,
          blending: T.AdditiveBlending,
          depthWrite: false,
        }),
      );
      group.add(links);
      var npos = new Float32Array(NN * 3),
        ng = new T.BufferGeometry();
      ng.setAttribute("position", new T.BufferAttribute(npos, 3));
      group.add(
        new T.Points(
          ng,
          new T.PointsMaterial({
            color: new T.Color(0.75, 0.9, 0.95),
            size: 0.06,
            map: glowTex,
            transparent: true,
            depthWrite: false,
            blending: T.AdditiveBlending,
          }),
        ),
      );
      var tx = 0,
        ty = 0,
        baseY = 0.95,
        hitAmt = 0,
        pulseT = -10,
        hitLocal = new T.Vector3(0, 0, 1),
        tmpV = new T.Vector3(),
        sph = new T.Sphere(),
        plane = new T.Plane(new T.Vector3(0, 0, 1), 0),
        mWorld = new T.Vector3();
      sc.onResize = function () {
        root.scale.setScalar(
          sc.w <= 860 || sc.aspect < 0.9
            ? Math.max(0.42, Math.min(0.62, sc.aspect * 0.8))
            : Math.max(0.5, Math.min(1, sc.aspect * 0.72)),
        );
        baseY =
          sc.w <= 860 || sc.aspect < 0.9 ? (sc.h < 700 ? 1.65 : 1.45) : 0.95;
        dustMat.uniforms.uPx.value = sc.h * Q.dpr * 1.1;
      };
      sc.pulse = function () {
        pulseT = clockT;
        mat.userData.uniforms.uPulseO.value.copy(
          hitAmt > 0.2 ? hitLocal : new T.Vector3(0, 0, 1),
        );
      };
      return function (t, dt) {
        mat.userData.uniforms.uTime.value = t;
        var k2 = dt > 0 ? 1 - Math.pow(0.95, dt * 60) : 1;
        tx += (mouse.x * 0.45 - tx) * k2;
        ty += (mouse.y * 0.3 - ty) * k2;
        var s = self._scrollMode ? clamp01((window.scrollY || 0) / 900) : 0;
        group.rotation.y = t * 0.12 + tx + s * 2.2;
        group.rotation.x = ty;
        shell.rotation.y = -t * 0.09;
        shell.rotation.x = t * 0.035;
        dust.rotation.y = t * 0.035 + tx * 0.4 + s * 0.8;
        root.rotation.x = ty * 0.35;
        root.position.y = baseY + s * 1.4;
        camera.position.z = 9 - s * 2.4;
        mat.userData.uniforms.uAmp.value = 0.075 + s * 0.08;
        // cursor → surface hit (dent + ripple) and particle repulsion
        root.updateMatrixWorld(true);
        var inside = fine && setNdc(sc);
        var hitNow = false;
        if (inside) {
          ray.setFromCamera(ndc, camera);
          group.getWorldPosition(sph.center);
          sph.radius = 1.32 * root.scale.x;
          if (ray.ray.intersectSphere(sph, tmpV)) {
            hitLocal.copy(group.worldToLocal(tmpV.clone())).normalize();
            hitNow = true;
          }
          if (ray.ray.intersectPlane(plane, mWorld)) {
            dustMat.uniforms.uMouse.value.copy(
              dust.worldToLocal(mWorld.clone()),
            );
          }
        }
        hitAmt +=
          ((hitNow ? 1 : 0) - hitAmt) *
          (dt > 0 ? 1 - Math.pow(0.9, dt * 60) : 1);
        mat.userData.uniforms.uHit.value.lerp(hitLocal, 0.25);
        mat.userData.uniforms.uHitAmt.value = hitAmt;
        dustMat.uniforms.uRepel.value +=
          ((inside ? 1 : 0) - dustMat.uniforms.uRepel.value) * 0.08;
        var pu = t - pulseT;
        mat.userData.uniforms.uPulse.value = pu;
        dustMat.uniforms.uPulse.value = pu;
        // drifting nodes + links
        var segs = 0;
        for (var a1 = 0; a1 < NN; a1++) {
          var nd = nodes[a1];
          nd.p.set(
            nd.b.x + Math.sin(t * nd.f + nd.s) * 0.22,
            nd.b.y + Math.cos(t * nd.f * 0.8 + nd.s) * 0.22,
            nd.b.z + Math.sin(t * nd.f * 0.6 + nd.s * 2.0) * 0.22,
          );
          npos[a1 * 3] = nd.p.x;
          npos[a1 * 3 + 1] = nd.p.y;
          npos[a1 * 3 + 2] = nd.p.z;
        }
        ng.attributes.position.needsUpdate = true;
        for (var a2 = 0; a2 < NN && segs < MAXSEG; a2++)
          for (var b2 = a2 + 1; b2 < NN && segs < MAXSEG; b2++) {
            var P1 = nodes[a2].p,
              P2 = nodes[b2].p,
              dd = P1.distanceTo(P2);
            if (dd < 0.95) {
              var w =
                (1 - dd / 0.95) * (0.35 + 0.25 * Math.sin(t * 2.0 + a2 * 0.7)) +
                (pu < 2 ? (1 - pu / 2) * 0.6 : 0);
              var o = segs * 6;
              lpos[o] = P1.x;
              lpos[o + 1] = P1.y;
              lpos[o + 2] = P1.z;
              lpos[o + 3] = P2.x;
              lpos[o + 4] = P2.y;
              lpos[o + 5] = P2.z;
              for (var q = 0; q < 2; q++) {
                lcol[o + q * 3] = 0.18 * w;
                lcol[o + q * 3 + 1] = 0.9 * w;
                lcol[o + q * 3 + 2] = 0.96 * w;
              }
              segs++;
            }
          }
        lg.setDrawRange(0, segs * 2);
        lg.attributes.position.needsUpdate = true;
        lg.attributes.color.needsUpdate = true;
        r1.sat.position.set(
          Math.cos(t * 0.55) * r1.r,
          Math.sin(t * 0.55) * r1.r,
          0,
        );
        r2.sat.position.set(
          Math.cos(-t * 0.38 + 2) * r2.r,
          Math.sin(-t * 0.38 + 2) * r2.r,
          0,
        );
        halo.material.opacity =
          0.11 +
          Math.sin(t * 1.3) * 0.02 +
          (pu < 1.5 ? (1 - pu / 1.5) * 0.12 : 0);
      };
    },
  );
  var heroSection = doc.getElementById("home");
  if (heroSection && heroSc) {
    var onHeroDown = function (e) {
      if (e.target.closest && e.target.closest("a, button, input")) return;
      heroSc.pulse();
      sfx("pulse");
    };
    heroSection.addEventListener("pointerdown", onHeroDown);
    this._cleanups.push(function () {
      heroSection.removeEventListener("pointerdown", onHeroDown);
    });
  }

  /* =================== PROJECTS: scroll story =================== */
  var FLOOR = -2.5;
  lazyScene(els.show, () =>
    make(
      els.show,
      {
        fov: 30,
        shadows: true,
        env: true,
        bloom: 0.22,
        bloomRadius: 0.35,
        threshold: 1.25,
        vignette: 0.42,
        exposure: 0.95,
        draggable: true,
      },
      function (sc) {
        var scene = sc.scene,
          camera = sc.camera;
        scene.fog = new T.Fog(BG, 9, 21);

        /* lights */
        var key = new T.DirectionalLight(0xfff6ee, 2.1);
        key.position.set(4, 8, 5);
        key.castShadow = true;
        key.shadow.mapSize.set(2048, 2048);
        var sCam = key.shadow.camera;
        sCam.left = -6;
        sCam.right = 6;
        sCam.top = 6;
        sCam.bottom = -6;
        sCam.near = 1;
        sCam.far = 30;
        key.shadow.radius = 9;
        key.shadow.blurSamples = 20;
        key.shadow.bias = -0.0005;
        scene.add(key);
        scene.add(key.target);
        var rim = new T.DirectionalLight(0xdbe9ff, 0.9);
        rim.position.set(-6, 3, -5);
        scene.add(rim);
        var fill = new T.DirectionalLight(0xcfd8ff, 0.35);
        fill.position.set(6, 0.5, -3);
        scene.add(fill);
        var front = new T.DirectionalLight(0xffffff, 0.25);
        front.position.set(0, 1, 8);
        scene.add(front);

        /* floor */
        var floor = new T.Mesh(
          new T.PlaneGeometry(80, 80),
          new T.MeshStandardMaterial({
            color: 0x0b0b0e,
            roughness: 0.92,
            metalness: 0.0,
            envMapIntensity: 0.15,
          }),
        );
        floor.rotation.x = -Math.PI / 2;
        floor.position.y = FLOOR;
        floor.receiveShadow = true;
        scene.add(floor);

        var world = new T.Group();
        scene.add(world);
        var spin = new T.Group();
        world.add(spin);
        var shadowAll = function (o) {
          o.traverse(function (m) {
            if (m.isMesh) {
              m.castShadow = true;
              m.receiveShadow = true;
            }
          });
        };

        /* ---------------- laptop ---------------- */
        var lap = new T.Group();
        spin.add(lap);
        var LS = 0.74;
        lap.scale.setScalar(LS);
        var W = 3.4,
          D = 2.3,
          BH = 0.11,
          LT = 0.05,
          LD = 2.2;
        var alu = new T.MeshPhysicalMaterial({
          color: 0x55585f,
          metalness: 1,
          roughness: 0.52,
          envMapIntensity: 0.75,
        });
        var aluDark = new T.MeshPhysicalMaterial({
          color: 0x2a2c31,
          metalness: 1,
          roughness: 0.45,
          envMapIntensity: 0.6,
        });
        var base = new T.Mesh(new RB(W, BH, D, 6, 0.045), alu);
        base.position.y = BH / 2;
        lap.add(base);
        var lip = new T.Mesh(new RB(0.6, 0.02, 0.05, 2, 0.008), aluDark);
        lip.position.set(0, BH - 0.004, D / 2 - 0.012);
        lap.add(lip);
        var well = new T.Mesh(
          new RB(W - 0.6, 0.008, 1.1, 2, 0.003),
          new T.MeshStandardMaterial({ color: 0x050608, roughness: 0.9 }),
        );
        well.position.set(0, BH - 0.0015, -0.35);
        lap.add(well);
        var backlight = new T.Mesh(
          new T.PlaneGeometry(W - 0.7, 1.02),
          new T.MeshBasicMaterial({ color: 0x000000 }),
        );
        backlight.rotation.x = -Math.PI / 2;
        backlight.position.set(0, BH + 0.0035, -0.35);
        lap.add(backlight);
        var U = 0.19,
          GAP = 0.024;
        var rows = [
          {
            z: -0.83,
            d: 0.09,
            w: [
              1.0357, 1.0357, 1.0357, 1.0357, 1.0357, 1.0357, 1.0357, 1.0357,
              1.0357, 1.0357, 1.0357, 1.0357, 1.0357, 1.0357,
            ],
          },
          {
            z: -0.67,
            d: 0.165,
            w: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5],
          },
          {
            z: -0.48,
            d: 0.165,
            w: [1.5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
          },
          {
            z: -0.29,
            d: 0.165,
            w: [1.75, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.75],
          },
          {
            z: -0.1,
            d: 0.165,
            w: [2.25, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.25],
          },
          { z: 0.09, d: 0.165, w: [1, 1, 1, 1.25, 5, 1.25, 1, 1, 1, 1] },
        ];
        var nKeys = rows.reduce(function (a, r) {
          return a + r.w.length;
        }, 0);
        var keys = new T.InstancedMesh(
          new RB(1, 1, 1, 3, 0.22),
          new T.MeshStandardMaterial({
            color: 0x111215,
            roughness: 0.72,
            metalness: 0.0,
          }),
          nKeys,
        );
        var km = new T.Matrix4(),
          kq = new T.Quaternion(),
          kv = new T.Vector3(),
          ks = new T.Vector3(),
          ki = 0;
        rows.forEach(function (r) {
          var x = (-14.5 * U) / 2;
          r.w.forEach(function (w) {
            kv.set(x + (w * U) / 2, BH + 0.019, r.z);
            ks.set(w * U - GAP, 0.034, r.d);
            km.compose(kv, kq, ks);
            keys.setMatrixAt(ki++, km);
            x += w * U;
          });
        });
        keys.instanceMatrix.needsUpdate = true;
        lap.add(keys);
        var holeG = new T.CircleGeometry(0.0075, 10);
        holeG.rotateX(-Math.PI / 2);
        var holes = new T.InstancedMesh(
          holeG,
          new T.MeshBasicMaterial({ color: 0x030304 }),
          2 * 4 * 44,
        );
        var hi = 0;
        [-1, 1].forEach(function (side) {
          for (var cx = 0; cx < 4; cx++)
            for (var rz = 0; rz < 44; rz++) {
              km.makeTranslation(
                side * (W / 2 - 0.13 - cx * 0.028),
                BH + 0.0012,
                -0.88 + rz * 0.024 + (cx % 2) * 0.012,
              );
              holes.setMatrixAt(hi++, km);
            }
        });
        holes.instanceMatrix.needsUpdate = true;
        lap.add(holes);
        var pad = new T.Mesh(
          new RB(1.35, 0.006, 0.8, 2, 0.003),
          new T.MeshPhysicalMaterial({
            color: 0x4a4d54,
            metalness: 0.9,
            roughness: 0.38,
            envMapIntensity: 0.7,
          }),
        );
        pad.position.set(0, BH, 0.66);
        lap.add(pad);
        var hinge = new T.Mesh(
          new T.CylinderGeometry(0.052, 0.052, W - 0.55, 32),
          aluDark,
        );
        hinge.rotation.z = Math.PI / 2;
        hinge.position.set(0, BH + 0.015, -D / 2 + 0.05);
        lap.add(hinge);

        var lid = new T.Group();
        lid.position.set(0, BH + 0.012, -D / 2 + 0.05);
        lap.add(lid);
        var lidBody = new T.Mesh(new RB(W, LT, LD, 6, 0.022), alu);
        lidBody.position.set(0, LT / 2, LD / 2);
        lid.add(lidBody);
        var glass = new T.Mesh(
          new T.PlaneGeometry(W - 0.04, LD - 0.04),
          new T.MeshPhysicalMaterial({
            color: 0x030304,
            roughness: 0.22,
            metalness: 0.0,
            envMapIntensity: 0.35,
          }),
        );
        glass.rotation.x = Math.PI / 2;
        glass.position.set(0, -0.0012, LD / 2);
        lid.add(glass);
        var scrW = W - 0.22,
          scrH = LD - 0.3;
        var scrTex = canvasTex(
          2048,
          Math.round((2048 * scrH) / scrW),
          function () {},
        );
        var drawScreen = function (g, w, h) {
          g.fillStyle = "#07080c";
          g.fillRect(0, 0, w, h);
          var gr = g.createRadialGradient(
            w * 0.62,
            h * 0.55,
            0,
            w * 0.62,
            h * 0.55,
            w * 0.55,
          );
          gr.addColorStop(0, "rgba(46,230,246,0.16)");
          gr.addColorStop(1, "rgba(46,230,246,0)");
          g.fillStyle = gr;
          g.fillRect(0, 0, w, h);
          g.fillStyle = "#0c0d12";
          g.fillRect(0, 0, w, 84);
          g.fillStyle = "rgba(255,255,255,0.06)";
          g.fillRect(0, 84, w, 2);
          g.fillStyle = "#ECECF1";
          rr(g, 36, 22, 40, 40, 10);
          g.fill();
          g.fillStyle = "#060608";
          g.font = "800 20px " + FONT_D;
          g.textAlign = "center";
          g.textBaseline = "middle";
          g.fillText("SS", 56, 43);
          g.textAlign = "left";
          g.fillStyle = "#ECECF1";
          g.font = "600 24px " + FONT_D;
          g.fillText("Shivam Swami", 92, 43);
          g.fillStyle = "rgba(255,255,255,0.06)";
          rr(g, w / 2 - 230, 22, 460, 40, 20);
          g.fill();
          g.fillStyle = "#8E8E9C";
          g.font = "400 20px " + FONT_M;
          g.textAlign = "center";
          g.fillText("shivamswami.dev/projects", w / 2, 43);
          g.textAlign = "left";
          g.fillStyle = "rgba(255,255,255,0.05)";
          g.fillRect(380, 86, 2, h - 86);
          g.fillStyle = "#8E8E9C";
          g.font = "500 18px " + FONT_M;
          g.fillText("PROJECTS", 40, 140);
          var items = [
            ["PhysioFlow", true],
            ["Calisthenics Athlete OS", false],
            ["FluidGPT integrations", false],
          ];
          items.forEach(function (it, ii) {
            var y = 172 + ii * 64;
            if (it[1]) {
              g.fillStyle = "rgba(46,230,246,0.12)";
              rr(g, 24, y, 332, 50, 12);
              g.fill();
            }
            g.fillStyle = it[1] ? "#2EE6F6" : "#4a4d58";
            g.beginPath();
            g.arc(48, y + 25, 6, 0, Math.PI * 2);
            g.fill();
            g.fillStyle = it[1] ? "#ECECF1" : "#B4B4C2";
            g.font = "500 22px " + FONT_B;
            g.fillText(it[0], 68, y + 26);
          });
          g.fillStyle = "#8E8E9C";
          g.font = "500 18px " + FONT_M;
          g.fillText("ARCHIVE · 6", 40, 400);
          g.fillStyle = "#F2F2F6";
          g.font = "700 96px " + FONT_D;
          g.fillText("Selected work.", 440, 220);
          g.fillStyle = "#2EE6F6";
          g.font = "500 22px " + FONT_M;
          g.fillText("3 FEATURED · SCROLL TO OPEN", 444, 300);
          var cards = ["PhysioFlow", "Athlete OS", "FluidGPT"];
          var cw = (w - 440 - 40 - 2 * 28) / 3,
            ch = h - 420;
          cards.forEach(function (name, ci) {
            var x = 440 + ci * (cw + 28),
              y = 360;
            g.fillStyle = "#0e0f15";
            rr(g, x, y, cw, ch, 22);
            g.fill();
            g.strokeStyle =
              ci === 0 ? "rgba(46,230,246,0.6)" : "rgba(255,255,255,0.08)";
            g.lineWidth = 2;
            rr(g, x, y, cw, ch, 22);
            g.stroke();
            var cx2 = x + cw / 2,
              cy2 = y + ch * 0.42;
            g.strokeStyle = "#2EE6F6";
            g.lineWidth = 3;
            g.fillStyle = "rgba(46,230,246,0.12)";
            if (ci === 0) {
              for (var v = 0; v < 6; v++) {
                rr(
                  g,
                  cx2 - 44 + Math.sin(v * 0.6) * 8,
                  cy2 - 120 + v * 40,
                  88,
                  26,
                  10,
                );
                g.fill();
                g.stroke();
              }
            }
            if (ci === 1) {
              [-50, 50].forEach(function (dx) {
                g.beginPath();
                g.moveTo(cx2 + dx, cy2 - 150);
                g.lineTo(cx2 + dx, cy2 - 30);
                g.stroke();
                g.beginPath();
                g.arc(cx2 + dx, cy2 + 20, 46, 0, Math.PI * 2);
                g.stroke();
              });
            }
            if (ci === 2) {
              for (var l = 0; l < 4; l++) {
                var yy2 = cy2 - 90 + l * 52;
                g.beginPath();
                g.moveTo(cx2 - 100, yy2);
                g.lineTo(cx2, yy2 - 34);
                g.lineTo(cx2 + 100, yy2);
                g.lineTo(cx2, yy2 + 34);
                g.closePath();
                g.fill();
                g.stroke();
              }
            }
            g.fillStyle = "#ECECF1";
            g.font = "600 34px " + FONT_D;
            g.fillText(name, x + 30, y + ch - 56);
            g.fillStyle = "#8E8E9C";
            g.font = "400 18px " + FONT_M;
            g.fillText("0" + (ci + 1), x + 30, y + 44);
          });
        };
        scrTex.userData.redraw(drawScreen);
        if (doc.fonts && doc.fonts.ready)
          doc.fonts.ready.then(function () {
            scrTex.userData.redraw(drawScreen);
          });
        var scrMat = new T.MeshPhysicalMaterial({
          color: 0x000000,
          emissive: 0xffffff,
          emissiveMap: scrTex,
          emissiveIntensity: 0,
          roughness: 0.35,
          envMapIntensity: 0.15,
        });
        var screen = new T.Mesh(new T.PlaneGeometry(scrW, scrH), scrMat);
        screen.rotation.x = Math.PI / 2;
        screen.position.set(0, -0.0025, LD / 2 + 0.06);
        lid.add(screen);
        var cam = new T.Mesh(
          new T.CircleGeometry(0.014, 20),
          new T.MeshPhysicalMaterial({
            color: 0x0a0b0e,
            roughness: 0.1,
            clearcoat: 1,
          }),
        );
        cam.rotation.x = Math.PI / 2;
        cam.position.set(0, -0.003, LD - 0.06);
        lid.add(cam);
        var logoTex = canvasTex(
          256,
          256,
          function (g) {
            g.fillStyle = "#fff";
            g.font = "800 120px " + FONT_D;
            g.textAlign = "center";
            g.textBaseline = "middle";
            g.fillText("SS", 128, 134);
          },
          false,
        );
        var logo = new T.Mesh(
          new T.PlaneGeometry(0.42, 0.42),
          new T.MeshPhysicalMaterial({
            color: 0x8d9099,
            metalness: 1,
            roughness: 0.25,
            alphaMap: logoTex,
            transparent: true,
            envMapIntensity: 0.9,
          }),
        );
        logo.rotation.x = -Math.PI / 2;
        logo.position.set(0, LT + 0.0015, LD / 2);
        lid.add(logo);
        shadowAll(lap);
        holes.castShadow = false;
        screen.castShadow = false;
        glass.castShadow = false;
        logo.castShadow = false;

        /* ---------------- spine ---------------- */
        var spineG = new T.Group();
        spin.add(spineG);
        var spineInner = new T.Group();
        spineG.add(spineInner);
        var boneBump = canvasTex(
          512,
          512,
          function (g, w, h) {
            g.fillStyle = "#808080";
            g.fillRect(0, 0, w, h);
            for (var n = 0; n < 9000; n++) {
              var v = Math.random();
              g.fillStyle =
                "rgba(" +
                (v > 0.5 ? "255,255,255" : "0,0,0") +
                "," +
                (0.05 + Math.random() * 0.12) +
                ")";
              g.beginPath();
              g.arc(
                Math.random() * w,
                Math.random() * h,
                0.6 + Math.random() * 2.4,
                0,
                Math.PI * 2,
              );
              g.fill();
            }
          },
          false,
        );
        boneBump.wrapS = boneBump.wrapT = T.RepeatWrapping;
        var V2 = function (a) {
          return new T.Vector2(a[0], a[1]);
        };
        var bodyG = new T.LatheGeometry(
          [
            [0, -0.13],
            [0.28, -0.13],
            [0.34, -0.12],
            [0.366, -0.098],
            [0.34, -0.045],
            [0.33, 0],
            [0.34, 0.045],
            [0.366, 0.098],
            [0.34, 0.12],
            [0.28, 0.13],
            [0, 0.13],
          ].map(V2),
          72,
        );
        var discG = new T.LatheGeometry(
          [
            [0, -0.046],
            [0.3, -0.046],
            [0.332, -0.028],
            [0.342, 0],
            [0.332, 0.028],
            [0.3, 0.046],
            [0, 0.046],
          ].map(V2),
          72,
        );
        var V3 = function (x, y, z) {
          return new T.Vector3(x, y, z);
        };
        var archG = new T.TubeGeometry(
          new T.CatmullRomCurve3([
            V3(-0.25, 0, -0.24),
            V3(-0.25, 0.01, -0.44),
            V3(0, 0.03, -0.58),
            V3(0.25, 0.01, -0.44),
            V3(0.25, 0, -0.24),
          ]),
          64,
          0.062,
          18,
          false,
        );
        var spinG = new T.TubeGeometry(
          new T.CatmullRomCurve3([
            V3(0, 0.03, -0.56),
            V3(0, -0.04, -0.8),
            V3(0, -0.17, -1.0),
          ]),
          32,
          0.058,
          16,
          false,
        );
        var trG = function (s) {
          return new T.TubeGeometry(
            new T.CatmullRomCurve3([
              V3(s * 0.22, 0.01, -0.38),
              V3(s * 0.46, 0.04, -0.44),
              V3(s * 0.6, 0.03, -0.52),
            ]),
            24,
            0.048,
            14,
            false,
          );
        };
        var trL = trG(-1),
          trR = trG(1);
        var capG = new T.SphereGeometry(0.06, 20, 14);
        var facetG = new T.SphereGeometry(0.05, 16, 12);
        var discMat = new T.MeshPhysicalMaterial({
          color: 0xbdf8fc,
          transmission: 0.55,
          thickness: 0.3,
          roughness: 0.35,
          ior: 1.35,
          attenuationColor: new T.Color(CYAN),
          attenuationDistance: 0.6,
          emissive: CYAN,
          emissiveIntensity: 0.08,
          envMapIntensity: 0.6,
        });
        var pieces = [],
          verts = [];
        var NV = 11,
          H = 4.0;
        var curveZ = function (u) {
          return Math.sin(u * Math.PI * 1.55 + 0.25) * 0.3;
        };
        var rnd = function () {
          return new T.Vector3(
            Math.random() - 0.5,
            Math.random() - 0.5,
            Math.random() - 0.5,
          ).normalize();
        };
        for (var i = 0; i < NV; i++) {
          var u = i / (NV - 1);
          var bone = new T.MeshPhysicalMaterial({
            color: 0xe4dccb,
            roughness: 0.74,
            bumpMap: boneBump,
            bumpScale: 0.9,
            sheen: 0.25,
            sheenRoughness: 0.8,
            sheenColor: new T.Color(0xfff6e8),
            envMapIntensity: 0.6,
            emissive: CYAN,
            emissiveIntensity: 0,
          });
          var v = new T.Group();
          var vy = (0.5 - u) * H;
          v.position.set(0, vy, curveZ(u));
          var vs = 0.82 + u * 0.36;
          v.scale.setScalar(vs);
          v.add(new T.Mesh(bodyG, bone));
          v.add(new T.Mesh(archG, bone));
          v.add(new T.Mesh(spinG, bone));
          var tip = new T.Mesh(capG, bone);
          tip.position.set(0, -0.17, -1.0);
          tip.scale.set(0.9, 1.25, 1.1);
          v.add(tip);
          v.add(new T.Mesh(trL, bone));
          v.add(new T.Mesh(trR, bone));
          [-1, 1].forEach(function (s2) {
            var e1 = new T.Mesh(capG, bone);
            e1.position.set(s2 * 0.6, 0.03, -0.52);
            e1.scale.setScalar(0.85);
            v.add(e1);
            var f1 = new T.Mesh(facetG, bone);
            f1.position.set(s2 * 0.15, 0.1, -0.42);
            v.add(f1);
            var f2 = new T.Mesh(facetG, bone);
            f2.position.set(s2 * 0.15, -0.09, -0.44);
            v.add(f2);
          });
          shadowAll(v);
          spineInner.add(v);
          verts.push({ mat: bone, y: vy });
          pieces.push({
            o: v,
            base: v.position.clone(),
            s: vs,
            dir: rnd().multiplyScalar(3.5 + Math.random() * 2.5),
            rx: (Math.random() - 0.5) * 6,
            ry: (Math.random() - 0.5) * 6,
          });
          if (i < NV - 1) {
            var dsc = new T.Mesh(discG, discMat);
            var u2 = (i + 0.5) / (NV - 1);
            dsc.position.set(0, (0.5 - u2) * H, curveZ(u2));
            var ds = 0.82 + u2 * 0.36;
            dsc.scale.setScalar(ds);
            spineInner.add(dsc);
            pieces.push({
              o: dsc,
              base: dsc.position.clone(),
              s: ds,
              dir: rnd().multiplyScalar(3 + Math.random() * 3),
              rx: (Math.random() - 0.5) * 6,
              ry: 0,
            });
          }
        }
        var cordPts = [];
        for (var cI = 0; cI <= 20; cI++) {
          var cu = cI / 20;
          cordPts.push(
            V3(0, (0.5 - cu) * H, curveZ(cu) - 0.4 * (0.82 + cu * 0.36)),
          );
        }
        var cord = new T.Mesh(
          new T.TubeGeometry(
            new T.CatmullRomCurve3(cordPts),
            120,
            0.028,
            10,
            false,
          ),
          new T.MeshBasicMaterial({
            color: new T.Color(CYAN).multiplyScalar(0.9),
          }),
        );
        spineInner.add(cord);
        var scanG = new T.Group();
        var scan = new T.Mesh(
          new T.TorusGeometry(1.0, 0.007, 8, 200),
          new T.MeshBasicMaterial({
            color: new T.Color(CYAN).multiplyScalar(1.4),
            transparent: true,
            depthWrite: false,
          }),
        );
        scan.rotation.x = Math.PI / 2;
        scanG.add(scan);
        var scanDisc = new T.Mesh(
          new T.CircleGeometry(1.0, 72),
          new T.MeshBasicMaterial({
            color: CYAN,
            transparent: true,
            opacity: 0.06,
            depthWrite: false,
            side: T.DoubleSide,
            blending: T.AdditiveBlending,
          }),
        );
        scanDisc.rotation.x = -Math.PI / 2;
        scanG.add(scanDisc);
        spineG.add(scanG);

        /* ---------------- rings ---------------- */
        var ringsG = new T.Group();
        spin.add(ringsG);
        var woodTex = canvasTex(2048, 256, function (g, w, h) {
          var gr = g.createLinearGradient(0, 0, 0, h);
          gr.addColorStop(0, "#b98957");
          gr.addColorStop(0.5, "#d7ad7c");
          gr.addColorStop(1, "#b98957");
          g.fillStyle = gr;
          g.fillRect(0, 0, w, h);
          for (var n = 0; n < 140; n++) {
            var y = Math.random() * h,
              a = 0.05 + Math.random() * 0.16,
              amp = 2 + Math.random() * 6,
              f = 0.002 + Math.random() * 0.006,
              ph = Math.random() * 6;
            g.strokeStyle =
              "rgba(" +
              (Math.random() < 0.7 ? "92,58,30" : "245,215,170") +
              "," +
              a +
              ")";
            g.lineWidth = 0.6 + Math.random() * 2.2;
            g.beginPath();
            for (var x = 0; x <= w; x += 16) {
              var yy = y + Math.sin(x * f + ph) * amp;
              if (x === 0) g.moveTo(x, yy);
              else g.lineTo(x, yy);
            }
            g.stroke();
          }
        });
        woodTex.wrapS = woodTex.wrapT = T.RepeatWrapping;
        woodTex.repeat.set(2, 1);
        var webTex = canvasTex(128, 512, function (g, w, h) {
          g.fillStyle = "#16171c";
          g.fillRect(0, 0, w, h);
          for (var y = 0; y < h; y += 4) {
            g.fillStyle =
              (y / 4) % 2 ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.25)";
            g.fillRect(0, y, w, 2);
          }
          for (var x = 0; x < w; x += 6) {
            g.fillStyle = "rgba(255,255,255,0.03)";
            g.fillRect(x, 0, 2, h);
          }
          g.fillStyle = "rgba(255,255,255,0.07)";
          g.fillRect(6, 0, 3, h);
          g.fillRect(w - 9, 0, 3, h);
        });
        webTex.wrapS = webTex.wrapT = T.RepeatWrapping;
        webTex.repeat.set(1, 6);
        var wood = new T.MeshPhysicalMaterial({
          map: woodTex,
          roughness: 0.62,
          clearcoat: 0.18,
          clearcoatRoughness: 0.5,
          envMapIntensity: 0.6,
        });
        var strapMat = new T.MeshStandardMaterial({
          map: webTex,
          roughness: 0.85,
          metalness: 0.05,
        });
        var stitchMat = new T.MeshBasicMaterial({
          color: new T.Color(CYAN).multiplyScalar(0.7),
        });
        var chrome = new T.MeshPhysicalMaterial({
          color: 0xb9bdc4,
          metalness: 1,
          roughness: 0.32,
          envMapIntensity: 0.8,
        });
        var L = 3.4,
          pivots = [];
        [-1.1, 1.1].forEach(function (x, k) {
          var pv = new T.Group();
          pv.position.set(x, 3.75, 0);
          var strap = new T.Mesh(new RB(0.12, L, 0.03, 2, 0.008), strapMat);
          strap.position.y = -L / 2;
          pv.add(strap);
          [-0.04, 0.04].forEach(function (sx) {
            var st = new T.Mesh(
              new T.BoxGeometry(0.006, L - 0.4, 0.034),
              stitchMat,
            );
            st.position.set(sx, -L / 2 + 0.1, 0);
            pv.add(st);
          });
          var buckle = new T.Mesh(new RB(0.2, 0.16, 0.07, 3, 0.02), chrome);
          buckle.position.y = -L + 0.7;
          pv.add(buckle);
          var bar = new T.Mesh(
            new T.CylinderGeometry(0.012, 0.012, 0.22, 12),
            chrome,
          );
          bar.rotation.z = Math.PI / 2;
          bar.position.set(0, -L + 0.62, 0.04);
          pv.add(bar);
          var loop = new T.Mesh(
            new T.TorusGeometry(0.1, 0.035, 16, 40),
            strapMat,
          );
          loop.rotation.y = Math.PI / 2;
          loop.position.y = -L - 0.02;
          pv.add(loop);
          var ring = new T.Mesh(new T.TorusGeometry(0.64, 0.08, 64, 220), wood);
          ring.position.y = -L - 0.68;
          pv.add(ring);
          shadowAll(pv);
          stitchMat &&
            pv.children.forEach(function (m) {
              if (m instanceof T.Mesh && m.material === stitchMat)
                m.castShadow = false;
            });
          ringsG.add(pv);
          pivots.push({ g: pv, ph: k * 1.7 });
        });
        var NC = 260,
          cp = new Float32Array(NC * 3),
          csp = new Float32Array(NC);
        for (var ci = 0; ci < NC; ci++) {
          cp[ci * 3] = (Math.random() - 0.5) * 6;
          cp[ci * 3 + 1] = (Math.random() - 0.5) * 5;
          cp[ci * 3 + 2] = (Math.random() - 0.5) * 3;
          csp[ci] = 0.04 + Math.random() * 0.1;
        }
        var cg = new T.BufferGeometry();
        cg.setAttribute("position", new T.BufferAttribute(cp, 3));
        ringsG.add(
          new T.Points(
            cg,
            new T.PointsMaterial({
              color: 0xfff1de,
              size: 0.022,
              map: glowTex,
              transparent: true,
              opacity: 0.3,
              depthWrite: false,
              blending: T.AdditiveBlending,
            }),
          ),
        );

        /* ---------------- AI layer stack ---------------- */
        var stackG = new T.Group();
        spin.add(stackG);
        var stackInner = new T.Group();
        stackG.add(stackInner);
        var SW = 2.8,
          SD = 1.9,
          ST = 0.09;
        var plateG = new RB(SW, ST, SD, 6, 0.04);
        var decalG = new T.PlaneGeometry(SW - 0.12, SD - 0.12);
        decalG.rotateX(-Math.PI / 2);
        var traceTex = canvasTex(1024, 700, function (g, w, h) {
          g.fillStyle = "#000";
          g.fillRect(0, 0, w, h);
          g.strokeStyle = "#2EE6F6";
          g.lineCap = "round";
          for (var n = 0; n < 46; n++) {
            var x = Math.random() * w,
              y = Math.random() * h;
            g.lineWidth = 1 + Math.random() * 2.5;
            g.globalAlpha = 0.25 + Math.random() * 0.6;
            g.beginPath();
            g.moveTo(x, y);
            for (var s = 0; s < 4; s++) {
              if (Math.random() < 0.5) x += (Math.random() - 0.5) * 360;
              else y += (Math.random() - 0.5) * 260;
              g.lineTo(x, y);
            }
            g.stroke();
            g.globalAlpha = 1;
            g.fillStyle = "#2EE6F6";
            g.beginPath();
            g.arc(x, y, 4, 0, Math.PI * 2);
            g.fill();
          }
        });
        var chatTex = canvasTex(1024, 700, function () {});
        var drawChat = function (g, w, h, ph) {
          g.fillStyle = "#05060a";
          g.fillRect(0, 0, w, h);
          g.fillStyle = "#ECECF1";
          g.font = "600 30px " + FONT_D;
          g.fillText("FluidGPT", 40, 58);
          g.fillStyle = "#2EE6F6";
          g.beginPath();
          g.arc(28, 48, 6, 0, Math.PI * 2);
          g.fill();
          g.fillStyle = "rgba(255,255,255,0.08)";
          g.fillRect(0, 86, w, 2);
          g.fillStyle = "#1c1e26";
          rr(g, w - 460, 116, 420, 64, 22);
          g.fill();
          g.fillStyle = "#ECECF1";
          g.font = "400 24px " + FONT_B;
          g.fillText("Map our order pipeline", w - 436, 156);
          var reveal = clamp01(ph);
          var line = "Here’s the flow, rendered live:";
          g.fillStyle = "#B4B4C2";
          g.font = "400 24px " + FONT_B;
          g.fillText(
            line.slice(0, Math.floor(line.length * clamp01(reveal * 3))),
            40,
            236,
          );
          var nodes = ["Order", "Validate", "Agent", "CRM"];
          nodes.forEach(function (nm, ni) {
            var a = clamp01(reveal * 5 - 0.6 - ni * 0.7);
            if (a <= 0) return;
            var x = 40 + ni * 240,
              y = 300;
            g.globalAlpha = a;
            g.fillStyle = ni === 2 ? "rgba(46,230,246,0.18)" : "#12141b";
            rr(g, x, y, 190, 90, 16);
            g.fill();
            g.strokeStyle = "#2EE6F6";
            g.lineWidth = 3;
            rr(g, x, y, 190, 90, 16);
            g.stroke();
            g.fillStyle = "#ECECF1";
            g.font = "600 26px " + FONT_D;
            g.textAlign = "center";
            g.fillText(nm, x + 95, y + 54);
            g.textAlign = "left";
            if (ni < 3) {
              g.strokeStyle = "#2EE6F6";
              g.beginPath();
              g.moveTo(x + 194, y + 45);
              g.lineTo(x + 236, y + 45);
              g.stroke();
              g.beginPath();
              g.moveTo(x + 226, y + 37);
              g.lineTo(x + 236, y + 45);
              g.lineTo(x + 226, y + 53);
              g.stroke();
            }
            g.globalAlpha = 1;
          });
          var bars = clamp01(reveal * 3 - 2);
          g.fillStyle = "rgba(180,180,194,0.35)";
          [600, 520, 680].forEach(function (bw, bi) {
            rr(g, 40, 450 + bi * 40, bw * clamp01(bars * 3 - bi), 16, 8);
            g.fill();
          });
          g.fillStyle = "rgba(255,255,255,0.06)";
          rr(g, 30, h - 92, w - 60, 62, 31);
          g.fill();
          g.fillStyle = "#8E8E9C";
          g.font = "400 22px " + FONT_B;
          g.fillText("Ask anything…", 62, h - 52);
        };
        chatTex.userData.redraw(function (g, w, h) {
          drawChat(g, w, h, 1);
        });
        var layerDefs = [
          new T.MeshPhysicalMaterial({
            color: 0x15171c,
            metalness: 0.8,
            roughness: 0.55,
            envMapIntensity: 0.6,
          }),
          new T.MeshPhysicalMaterial({
            color: 0x1d1f25,
            metalness: 0.7,
            roughness: 0.5,
            envMapIntensity: 0.6,
          }),
          new T.MeshPhysicalMaterial({
            color: 0xd8fbfd,
            transmission: 1,
            thickness: 0.6,

            ior: 1.45,
            attenuationColor: new T.Color(0x9fe9ef),
            attenuationDistance: 2.4,
            roughness: 0.18,
            envMapIntensity: 0.7,
          }),
          new T.MeshPhysicalMaterial({
            color: 0x07080a,
            metalness: 0.2,
            roughness: 0.3,
            envMapIntensity: 0.5,
          }),
        ];
        var layers = [];
        var starts = [V3(-6, -2, 1), V3(6, -1, -1), V3(-5, 3, -2), V3(5, 4, 1)];
        for (var li = 0; li < 4; li++) {
          var lg = new T.Group();
          var plate = new T.Mesh(plateG, layerDefs[li]);
          plate.castShadow = true;
          plate.receiveShadow = li !== 2;
          lg.add(plate);
          stackInner.add(lg);
          layers.push(lg);
        }
        var traces = new T.Mesh(
          decalG,
          new T.MeshBasicMaterial({
            map: traceTex,
            color: new T.Color(0.75, 0.75, 0.75),
            transparent: true,
            blending: T.AdditiveBlending,
            depthWrite: false,
          }),
        );
        traces.position.y = ST / 2 + 0.003;
        layers[0].add(traces);
        var modMat = new T.MeshPhysicalMaterial({
          color: 0x2c2f36,
          metalness: 0.85,
          roughness: 0.42,
          envMapIntensity: 0.7,
        });
        var padLit = new T.MeshBasicMaterial({
          color: new T.Color(CYAN).multiplyScalar(1.0),
        });
        for (var mI = 0; mI < 5; mI++) {
          var mx = -1.0 + mI * 0.5;
          var mod = new T.Mesh(new RB(0.32, 0.08, 0.32, 3, 0.02), modMat);
          mod.position.set(mx, ST / 2 + 0.04, 0);
          mod.castShadow = true;
          layers[1].add(mod);
          var lit2 = new T.Mesh(new RB(0.12, 0.012, 0.12, 2, 0.004), padLit);
          lit2.position.set(mx, ST / 2 + 0.085, 0);
          layers[1].add(lit2);
          var wire = new T.Mesh(new T.BoxGeometry(0.01, 0.004, 0.55), padLit);
          wire.position.set(mx, ST / 2 + 0.003, mI % 2 ? 0.45 : -0.45);
          layers[1].add(wire);
        }
        var brain = new T.Mesh(
          new T.IcosahedronGeometry(0.16, 3),
          new T.MeshBasicMaterial({
            color: new T.Color(CYAN).multiplyScalar(1.3),
          }),
        );
        brain.position.y = 0.0;
        layers[2].add(brain);
        var brainGlow = new T.Sprite(
          new T.SpriteMaterial({
            map: glowTex,
            color: CYAN,
            transparent: true,
            opacity: 0.6,
            blending: T.AdditiveBlending,
            depthWrite: false,
          }),
        );
        brainGlow.scale.set(1.4, 1.4, 1);
        layers[2].add(brainGlow);
        var chat = new T.Mesh(
          decalG,
          new T.MeshBasicMaterial({
            map: chatTex,
            color: new T.Color(1.0, 1.0, 1.0),
            toneMapped: true,
          }),
        );
        chat.position.y = ST / 2 + 0.002;
        layers[3].add(chat);
        var NS = 320,
          spos = new Float32Array(NS * 3),
          sspd = new Float32Array(NS);
        for (var q = 0; q < NS; q++) {
          spos[q * 3] = (Math.random() - 0.5) * (SW - 0.4);
          spos[q * 3 + 1] = -1.3 + Math.random() * 2.8;
          spos[q * 3 + 2] = (Math.random() - 0.5) * (SD - 0.3);
          sspd[q] = 0.3 + Math.random() * 0.7;
        }
        var sg = new T.BufferGeometry();
        sg.setAttribute("position", new T.BufferAttribute(spos, 3));
        var streamMat = new T.PointsMaterial({
          color: new T.Color(CYAN).multiplyScalar(0.9),
          size: 0.03,
          map: glowTex,
          transparent: true,
          opacity: 0.9,
          depthWrite: false,
          blending: T.AdditiveBlending,
        });
        stackInner.add(new T.Points(sg, streamMat));

        /* ---------------- choreography ---------------- */
        var lapCamP = V3(0, FLOOR + 2.4, 6.4),
          lapCamT = V3(0, FLOOR + 0.55, -0.4);
        var projCamP = V3(0, 0.55, 10.6),
          projCamT = V3(0, 0.15, 0);
        var camP = new T.Vector3(),
          camT = new T.Vector3();
        var screenPt = V3(0, FLOOR + 0.85, -1.05),
          home = V3(0, 0.3, 0);
        var tanHalf = Math.tan(T.MathUtils.degToRad(15));
        var chatClock = 0,
          lastChat = 0;
        sc.onResize = function () {};

        return function (t, dt) {
          var p = story.p,
            a = sc.aspect;
          inertia(sc, dt);
          spin.rotation.y = sc.rotY;
          spin.rotation.x = sc.rotX;

          var open = ease(seg(p, 0.02, 0.12)),
            close = ease(seg(p, 0.95, 1.0));
          var kIn = ease(seg(p, 0.12, 0.24)),
            kOut = ease(seg(p, 0.86, 0.95));
          var k = kIn * (1 - kOut);
          lid.rotation.x = -1.9 * open * (1 - close);
          lap.position.set(0, FLOOR, -k * 7);
          lap.rotation.y =
            0.6 * (1 - open) + 0.6 * close + Math.sin(t * 0.35) * 0.03;
          lap.visible = k < 0.99;
          var lit = open * (1 - close);
          scrMat.emissiveIntensity = 1.0 * lit;
          backlight.material.color.setRGB(0.03 * lit, 0.16 * lit, 0.18 * lit);

          camP.copy(lapCamP).lerp(projCamP, k);
          camT.copy(lapCamT).lerp(projCamT, k);
          var dist = camP.distanceTo(camT);
          if (sc.w <= 860 || a < 1.05) {
            // narrow screens: fit the current model into the area above the caption, by pulling the camera back
            var avail = Math.max(0.34, Math.min(0.8, (sc.h - 300) / sc.h));
            var hT = k < 0.5 ? 1.7 : p < 0.45 ? 4.6 : 3.1;
            sc.hObj =
              sc.hObj == null
                ? hT
                : sc.hObj +
                  (hT - sc.hObj) * (dt > 0 ? 1 - Math.pow(0.93, dt * 60) : 1);
            var wT = k < 0.5 ? 3.4 : p < 0.45 ? 2.2 : 3.9;
            sc.wObj =
              sc.wObj == null
                ? wT
                : sc.wObj +
                  (wT - sc.wObj) * (dt > 0 ? 1 - Math.pow(0.93, dt * 60) : 1);
            var wObj = sc.wObj;
            var need = Math.max(
              dist,
              wObj / (0.88 * 2 * tanHalf * a),
              sc.hObj / (avail * 0.9 * 2 * tanHalf),
            );
            camP
              .sub(camT)
              .multiplyScalar(need / dist)
              .add(camT);
            dist = need;
            var lift = (0.5 - avail / 2) * 2 * dist * tanHalf;
            camT.y -= lift;
            camP.y -= lift;
          } else if (fine) {
            camP.x += mouse.x * 0.25;
            camP.y += -mouse.y * 0.15;
          }
          camera.position.copy(camP);
          camera.lookAt(camT);
          // fog follows the camera distance, so models never fade out when the camera pulls back (phones)
          scene.fog.near = Math.max(9, dist - 1.5);
          scene.fog.far = Math.max(21, dist + 12);
          world.position.x = a > 1.15 ? 0.27 * dist * tanHalf * a : 0;
          world.position.y = 0;
          world.scale.setScalar(1);

          var eS = ease(seg(p, 0.13, 0.26)),
            eSx = ease(seg(p, 0.4, 0.5));
          spineG.visible = eS > 0.001 && eSx < 0.999;
          if (spineG.visible) {
            spineG.position.lerpVectors(screenPt, home, eS);
            spineG.scale.setScalar(lerp(0.05, 1, eS));
            spineInner.rotation.y =
              0.95 + (p - 0.26) * 9 + Math.sin(t * 0.3) * 0.12;
            for (var i = 0; i < pieces.length; i++) {
              var pc = pieces[i];
              pc.o.position.copy(pc.base).addScaledVector(pc.dir, eSx);
              pc.o.rotation.set(pc.rx * eSx, pc.ry * eSx, 0);
              pc.o.scale.setScalar(pc.s * (1 - eSx * 0.95));
            }
            cord.scale.set(1 - eSx, 1 - eSx, 1 - eSx);
            cord.visible = eSx < 0.6;
            var sy = Math.sin(t * 0.7) * 2.0;
            scanG.position.y = sy;
            scanG.visible = eSx < 0.05 && eS > 0.9;
            for (var vI = 0; vI < verts.length; vI++)
              verts[vI].mat.emissiveIntensity =
                Math.max(0, 1 - Math.abs(verts[vI].y - sy) / 0.45) *
                0.22 *
                (1 - eSx) *
                (scanG.visible ? 1 : 0);
          }

          var eR = ease(seg(p, 0.43, 0.54)),
            eRx = ease(seg(p, 0.64, 0.74));
          ringsG.visible = eR > 0.001 && eRx < 0.999;
          if (ringsG.visible) {
            ringsG.position.y = (1 - eR) * 8 + eRx * 8.5;
            ringsG.rotation.y = Math.sin(t * 0.25) * 0.3 + (p - 0.55) * 5;
            var amp = 0.06 + (1 - eR) * 0.35 + eRx * 0.2;
            for (var pI = 0; pI < pivots.length; pI++) {
              var pv = pivots[pI];
              pv.g.rotation.z = Math.sin(t * 1.05 + pv.ph) * amp;
              pv.g.rotation.x = Math.sin(t * 0.8 + pv.ph) * 0.05;
              pv.g.rotation.y = Math.sin(t * 0.45 + pv.ph) * 0.35;
            }
            if (dt > 0) {
              var ca = cg.attributes.position.array;
              for (var j = 0; j < NC; j++) {
                ca[j * 3 + 1] -= csp[j] * dt;
                if (ca[j * 3 + 1] < -2.5) ca[j * 3 + 1] = 2.5;
              }
              cg.attributes.position.needsUpdate = true;
            }
          }

          var eL = ease(seg(p, 0.66, 0.78)),
            gapE = ease(seg(p, 0.78, 0.88)),
            eLo = ease(seg(p, 0.88, 0.96));
          stackG.visible = eL > 0.001 && eLo < 0.999;
          if (stackG.visible) {
            var gap =
              lerp(0.22, 0.7, gapE) * (1 - eLo) + Math.sin(t * 0.8) * 0.025;
            for (var l2 = 0; l2 < 4; l2++) {
              layers[l2].position.set(
                starts[l2].x * (1 - eL),
                (l2 - 1.5) * gap + starts[l2].y * (1 - eL),
                starts[l2].z * (1 - eL),
              );
              layers[l2].rotation.set(
                (1 - eL) * 0.6,
                0,
                (1 - eL) * (l2 % 2 ? 1.1 : -1.1),
              );
            }
            stackInner.rotation.y =
              -0.45 + Math.sin(t * 0.25) * 0.18 + (p - 0.82) * 1.6;
            stackInner.rotation.x = 0.38;
            stackG.position.lerpVectors(home, screenPt, eLo);
            stackG.scale.setScalar(1.18 * (1 - eLo * 0.95));
            brain.rotation.y = t * 0.6;
            brain.rotation.x = t * 0.4;
            brainGlow.material.opacity = 0.22 + Math.sin(t * 2.2) * 0.06;
            chatClock = gapE > 0 ? gapE : seg(p, 0.7, 0.8);
            if (Math.abs(chatClock - lastChat) > 0.015) {
              lastChat = chatClock;
              chatTex.userData.redraw(function (g, w, h) {
                drawChat(g, w, h, chatClock);
              });
            }
            if (dt > 0) {
              var sa = sg.attributes.position.array,
                top = 1.5 * gap + 0.2,
                bot = -1.5 * gap - 0.1;
              for (var j2 = 0; j2 < NS; j2++) {
                sa[j2 * 3 + 1] += sspd[j2] * dt;
                if (sa[j2 * 3 + 1] > top || sa[j2 * 3 + 1] < bot - 0.5)
                  sa[j2 * 3 + 1] = bot;
              }
              sg.attributes.position.needsUpdate = true;
            }
            streamMat.opacity = 0.55 * eL * (1 - eLo);
          }
        };
      },
    ),
  );

  /* =================== NEURAL MAP: technologies, projects and roles =================== */
  var NODES = mapNodes.map((node) => ({
    ...node,
    i: 0,
    nb: [],
    pos: null,
    mat: null,
    base: null,
    mesh: null,
    tex: null,
    spr: null,
  }));
  var byId = {};
  NODES.forEach(function (n, i) {
    n.i = i;
    byId[n.id] = n;
    n.nb = [];
  });
  EDGES.forEach(function (e) {
    byId[e[0]].nb.push(e[1]);
    byId[e[1]].nb.push(e[0]);
  });
  var isApp = function (m) {
    return m.kind.indexOf("roject") > -1 || m.kind === "Role";
  };
  NODES.forEach(function (n) {
    if (n.desc && isApp(n)) {
      var tech = n.nb
        .map(function (x) {
          return byId[x];
        })
        .filter(function (m) {
          return !isApp(m);
        })
        .map(function (m) {
          return m.label;
        });
      var apps = n.nb
        .map(function (x) {
          return byId[x];
        })
        .filter(isApp)
        .map(function (m) {
          return m.label;
        });
      n.desc =
        n.desc +
        (tech.length ? " Uses: " + tech.join(", ") + "." : "") +
        (apps.length ? " Linked to: " + apps.join(", ") + "." : "");
    }
    if (!n.desc) {
      var used = n.nb
        .map(function (x) {
          return byId[x];
        })
        .filter(function (m) {
          return m.kind.indexOf("roject") > -1 || m.kind === "Role";
        })
        .map(function (m) {
          return m.label;
        });
      n.desc = used.length
        ? "Used in " + used.join(", ") + "."
        : "Part of the " + n.kind.toLowerCase() + " toolkit.";
    }
  });
  lazyScene(els.eco, () =>
    make(
      els.eco,
      {
        fov: 35,
        bloom: 0.35,
        bloomRadius: 0.4,
        threshold: 0.9,
        vignette: 0.25,
        clear: 0x0a0a0d,
        draggable: true,
      },
      function (sc) {
        var scene = sc.scene,
          camera = sc.camera;
        camera.position.set(0, 0, 8.2);
        var g = new T.Group();
        scene.add(g);
        var R = 2.05,
          golden = Math.PI * (3 - Math.sqrt(5));
        var order = NODES.map(function (n, i) {
          return { n: n, k: (i * 11) % NODES.length };
        })
          .sort(function (a, b) {
            return a.k - b.k;
          })
          .map(function (o) {
            return o.n;
          });
        order.forEach(function (n, i) {
          var y = 1 - (i / (order.length - 1)) * 2,
            r = Math.sqrt(1 - y * y),
            th = golden * i;
          n.pos = new T.Vector3(
            Math.cos(th) * r * R * 1.25,
            y * R * 0.95,
            Math.sin(th) * r * R,
          );
        });
        var dotG = new T.SphereGeometry(1, 20, 14);
        NODES.forEach(function (n) {
          var feat = n.kind === "Featured project",
            role = n.kind === "Role",
            proj = n.kind === "Project";
          var col = feat
            ? new T.Color(CYAN).multiplyScalar(1.3)
            : role
              ? new T.Color(0xf3e6d2)
              : proj
                ? new T.Color(0x9fe9ef)
                : new T.Color(0xc9ccd6);
          n.mat = new T.MeshBasicMaterial({ color: col.clone() });
          n.base = col;
          n.mesh = new T.Mesh(dotG, n.mat);
          n.mesh.scale.setScalar(
            feat ? 0.075 : role ? 0.06 : proj ? 0.048 : 0.032,
          );
          n.mesh.position.copy(n.pos);
          n.mesh.userData.n = n;
          g.add(n.mesh);
          var tex = canvasTex(512, 128, function (c, w, h) {
            c.font =
              (feat || role ? "600 " : "500 ") +
              (feat ? 58 : 50) +
              "px " +
              FONT_B;
            c.fillStyle = feat ? "#2EE6F6" : "#ECECF1";
            c.textAlign = "center";
            c.textBaseline = "middle";
            c.fillText(n.label, 256, 64);
          });
          n.tex = tex;
          n.spr = new T.Sprite(
            new T.SpriteMaterial({
              map: tex,
              transparent: true,
              depthWrite: false,
              opacity: 0.9,
            }),
          );
          n.spr.scale.set(1.5, 0.375, 1).multiplyScalar(feat ? 0.85 : 0.68);
          n.spr.position
            .copy(n.pos)
            .add(new T.Vector3(0, feat ? 0.22 : 0.16, 0));
          n.spr.userData.n = n;
          g.add(n.spr);
        });
        var lp = new Float32Array(EDGES.length * 6),
          lc = new Float32Array(EDGES.length * 6);
        EDGES.forEach(function (e, i) {
          var a = byId[e[0]].pos,
            b = byId[e[1]].pos;
          lp.set([a.x, a.y, a.z, b.x, b.y, b.z], i * 6);
        });
        var eg = new T.BufferGeometry();
        eg.setAttribute("position", new T.BufferAttribute(lp, 3));
        eg.setAttribute("color", new T.BufferAttribute(lc, 3));
        g.add(
          new T.LineSegments(
            eg,
            new T.LineBasicMaterial({
              vertexColors: true,
              transparent: true,
              depthWrite: false,
              blending: T.AdditiveBlending,
            }),
          ),
        );
        // signals travelling along edges
        var NSIG = Math.round(40 * Q.part) + 10,
          sigs = [],
          sp = new Float32Array(NSIG * 3);
        for (var s = 0; s < NSIG; s++)
          sigs.push({
            e: Math.floor(Math.random() * EDGES.length),
            t: Math.random(),
            v: 0.15 + Math.random() * 0.3,
          });
        var sgeo = new T.BufferGeometry();
        sgeo.setAttribute("position", new T.BufferAttribute(sp, 3));
        g.add(
          new T.Points(
            sgeo,
            new T.PointsMaterial({
              color: new T.Color(CYAN).multiplyScalar(1.6),
              size: 0.09,
              map: glowTex,
              transparent: true,
              depthWrite: false,
              blending: T.AdditiveBlending,
            }),
          ),
        );
        var picked = null,
          last = null,
          wp = new T.Vector3(),
          targets = NODES.map(function (n) {
            return n.mesh;
          }).concat(
            NODES.map(function (n) {
              return n.spr;
            }),
          );
        var turnTo = null;
        function hitNode() {
          if (!setNdc(sc)) return null;
          ray.setFromCamera(ndc, camera);
          return (
            ray.intersectObjects(targets, false)[0]?.object.userData.n || null
          );
        }
        sc.onTap = function (e) {
          onMove(e);
          var n = hitNode();
          if (!n) {
            picked = null;
            turnTo = null;
            if (self._reduce) renderOne(sc, 2, 0);
            return;
          }
          picked = picked === n ? null : n;
          if (picked) {
            var a = -Math.atan2(n.pos.x, n.pos.z);
            var cur = sc.rotY;
            var d =
              ((((a - cur + Math.PI) % (Math.PI * 2)) + Math.PI * 2) %
                (Math.PI * 2)) -
              Math.PI;
            turnTo = cur + d;
            sc.velY = 0;
          } else turnTo = null;
          if (self._reduce) {
            if (turnTo != null) sc.rotY = turnTo;
            renderOne(sc, 2, 0);
          }
          sfx("click");
        };
        sc.onResize = function () {
          camera.position.z =
            sc.aspect < 1.25 ? Math.max(8.2, 10.2 / sc.aspect) : 8.2;
        };
        return function (t, dt) {
          inertia(sc, dt);
          if (sc.dragging) turnTo = null;
          if (turnTo != null && dt > 0) {
            sc.rotY += (turnTo - sc.rotY) * (1 - Math.pow(0.9, dt * 60));
            sc.rotX += (0 - sc.rotX) * 0.08;
          } else if (!sc.dragging && dt > 0 && !picked) sc.rotY += dt * 0.07;
          g.rotation.y = sc.rotY;
          g.rotation.x = 0.12 + sc.rotX;
          g.position.x = sc.aspect > 1.3 ? 0.9 : 0;
          var h = fine && !self._reduce ? hitNode() : null;
          var focus = picked || h;
          if (focus !== last) {
            last = focus;
            self.setState({
              eco: focus
                ? {
                    name: focus.label,
                    kind: focus.kind,
                    desc: focus.desc,
                  }
                : null,
            });
            if (h) sfx("hover");
          }
          NODES.forEach(function (n) {
            var on = !focus || n === focus || focus.nb.indexOf(n.id) > -1;
            n.spr.getWorldPosition(wp);
            var depth = clamp01((wp.z + R) / (2 * R));
            n.spr.material.opacity = on
              ? 0.45 + depth * 0.55
              : focus
                ? 0.05 + depth * 0.06
                : 0.08 + depth * 0.1;
            var sz =
              (n.kind === "Featured project" ? 0.85 : 0.68) *
              (focus && on && n !== focus ? 1.18 : n === focus ? 1.3 : 1);
            n.spr.scale.set(1.5 * sz, 0.375 * sz, 1);
            n.mat.color
              .copy(n.base)
              .multiplyScalar(on ? (n === focus ? 1.8 : 1.1) : 0.12);
          });
          EDGES.forEach(function (e, i) {
            var hot = focus && (e[0] === focus.id || e[1] === focus.id);
            var w = focus ? (hot ? 0.9 : 0.05) : 0.22;
            for (var q = 0; q < 2; q++) {
              lc[i * 6 + q * 3] = 0.18 * w;
              lc[i * 6 + q * 3 + 1] = 0.9 * w;
              lc[i * 6 + q * 3 + 2] = 0.96 * w;
            }
          });
          eg.attributes.color.needsUpdate = true;
          sigs.forEach(function (sg, i) {
            if (dt > 0) sg.t += sg.v * dt;
            if (sg.t > 1) {
              sg.t = 0;
              sg.e =
                focus && focus.nb.length && Math.random() < 0.7
                  ? EDGES.findIndex(function (e) {
                      return e[0] === focus.id || e[1] === focus.id;
                    })
                  : Math.floor(Math.random() * EDGES.length);
              if (sg.e < 0) sg.e = 0;
            }
            var e = EDGES[sg.e],
              a = byId[e[0]].pos,
              b = byId[e[1]].pos;
            sp[i * 3] = a.x + (b.x - a.x) * sg.t;
            sp[i * 3 + 1] = a.y + (b.y - a.y) * sg.t;
            sp[i * 3 + 2] = a.z + (b.z - a.z) * sg.t;
          });
          sgeo.attributes.position.needsUpdate = true;
          sc.canvas.style.cursor = h ? "pointer" : "grab";
        };
      },
    ),
  );

  /* =================== FX: shader transitions (fluid dissolve with a particle edge) =================== */
  var FX_FS = [
    "uniform float uProg; uniform vec2 uOrigin; uniform float uAspect; uniform float uTime; varying vec2 vUv;",
    "float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }",
    "float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }",
    "float fbm(vec2 p){ float v=0.0, a=0.5; for(int i=0;i<4;i++){ v+=a*noise(p); p*=2.03; a*=0.5; } return v; }",
    "void main(){",
    " vec2 d=vUv-uOrigin; d.x*=uAspect; float dist=length(d);",
    " float n=fbm(vUv*vec2(uAspect,1.0)*3.0+uTime*0.15);",
    " float edge=uProg*2.2-dist-n*0.35;",
    " float cover=smoothstep(0.0,0.015,edge);",
    " float rim=smoothstep(0.05,0.0,abs(edge-0.01));",
    " float grain=step(0.82,hash(floor(vUv*vec2(uAspect,1.0)*160.0)+floor(uTime*20.0)))*smoothstep(0.16,0.0,abs(edge+0.06));",
    " vec3 col=vec3(0.0235,0.0235,0.031);",
    " vec3 cy=vec3(0.18,0.9,0.96);",
    " col=mix(col,cy,rim*0.55);",
    " float a=max(cover,max(rim*0.8,grain*0.9));",
    " col=mix(col,cy,grain*(1.0-cover));",
    " gl_FragColor=vec4(col*a,a);",
    "}",
  ].join("\n");
  var fx = { prog: 0, origin: new T.Vector2(0.5, 0.5), running: false };
  var fxSc = make(
    els.fx,
    { alpha: true, plain: true, ortho: true, manual: true },
    function (sc) {
      var mat = new T.ShaderMaterial({
        uniforms: {
          uProg: { value: 0 },
          uOrigin: { value: fx.origin },
          uAspect: { value: 1 },
          uTime: { value: 0 },
        },
        vertexShader:
          "varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.0,1.0); }",
        fragmentShader: FX_FS,
        transparent: true,
        depthTest: false,
        premultipliedAlpha: true,
      });
      sc.scene.add(new T.Mesh(new T.PlaneGeometry(2, 2), mat));
      sc.onResize = function () {
        mat.uniforms.uAspect.value = sc.aspect;
      };
      return function (t) {
        mat.uniforms.uProg.value = fx.prog;
        mat.uniforms.uTime.value = t;
      };
    },
  );
  var fxDraw = function () {
    if (!fxSc) return;
    fxSc.canvas.style.visibility = fx.prog > 0.001 ? "visible" : "hidden";
    renderOne(fxSc, clockT, 0);
  };
  var setOrigin = function (x, y) {
    var r = fxSc
      ? fxSc.canvas.getBoundingClientRect()
      : {
          left: 0,
          top: 0,
          width: window.innerWidth || 1,
          height: window.innerHeight || 1,
        };
    fx.origin.set(
      clamp01((x - r.left) / (r.width || 1)),
      clamp01(1 - (y - r.top) / (r.height || 1)),
    );
  };
  this._transition = function (x, y, mid, opts) {
    if (self._reduce || !gsap || !fxSc) {
      mid();
      return;
    }
    if (fx.running) {
      mid();
      return;
    }
    fx.running = true;
    sfx((opts && opts.sound) || "whoosh");
    requestAnimationFrame(function () {
      setOrigin(x, y);
    });
    var gs = gsap,
      o = { p: 0 };
    self._cleanups.push(() => gs.killTweensOf(o));
    gs.to(o, {
      p: 1,
      duration: 0.6,
      ease: "power3.in",
      onUpdate: function () {
        fx.prog = o.p;
        fxDraw();
      },
      onComplete: function () {
        mid();
        gs.to(o, {
          p: 0,
          duration: 0.85,
          delay: 0.08,
          ease: "power3.out",
          onUpdate: function () {
            fx.prog = o.p;
            fxDraw();
          },
          onComplete: function () {
            fx.running = false;
            fx.prog = 0;
            fxDraw();
          },
        });
      },
    });
  };
  this._fxReveal = function (delay) {
    if (self._reduce || !gsap || !fxSc) return;
    setOrigin((window.innerWidth || 1) / 2, (window.innerHeight || 1) * 0.42);
    var o = { p: 0.9 };
    fx.prog = 0.9;
    fxDraw();
    self._cleanups.push(() => gsap.killTweensOf(o));
    gsap.to(o, {
      p: 0,
      duration: 1.3,
      delay: delay || 0,
      ease: "power3.inOut",
      onUpdate: function () {
        fx.prog = o.p;
        fxDraw();
      },
      onComplete: function () {
        fx.prog = 0;
        fxDraw();
      },
    });
  };

  /* =================== SOUND (synthesised, muted by default) =================== */
  var au = { ctx: null, on: false, last: 0 };
  var ensureAudio = function () {
    if (au.ctx) return true;
    var C = window.AudioContext || window["webkitAudioContext"];
    if (!C) return false;
    var ctx = new C(),
      master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
    var lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 420;
    lp.Q.value = 0.7;
    lp.connect(master);
    [
      [55, "triangle", 0.028],
      [82.41, "triangle", 0.02],
      [164.8, "sine", 0.008],
    ].forEach(function (d, i) {
      var o = ctx.createOscillator();
      o.type = d[1];
      o.frequency.value = d[0];
      o.detune.value = (i - 1) * 7;
      var g = ctx.createGain();
      g.gain.value = d[2];
      o.connect(g);
      g.connect(lp);
      o.start();
    });
    var buf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate),
      dd = buf.getChannelData(0);
    for (var i = 0; i < dd.length; i++) dd[i] = Math.random() * 2 - 1;
    var ns = ctx.createBufferSource();
    ns.buffer = buf;
    ns.loop = true;
    var nf = ctx.createBiquadFilter();
    nf.type = "bandpass";
    nf.frequency.value = 600;
    nf.Q.value = 0.5;
    var ngn = ctx.createGain();
    ngn.gain.value = 0.006;
    ns.connect(nf);
    nf.connect(ngn);
    ngn.connect(lp);
    ns.start();
    var lfo = ctx.createOscillator();
    lfo.frequency.value = 0.06;
    var lg = ctx.createGain();
    lg.gain.value = 180;
    lfo.connect(lg);
    lg.connect(lp.frequency);
    lfo.start();
    var fxg = ctx.createGain();
    fxg.gain.value = 0;
    fxg.connect(ctx.destination);
    au.ctx = ctx;
    au.master = master;
    au.fx = fxg;
    au.noise = buf;
    return true;
  };
  var sfx = function (kind) {
    if (!au.on || !au.ctx) return;
    var ctx = au.ctx,
      now = ctx.currentTime;
    if (kind === "hover" && now - au.last < 0.06) return;
    au.last = now;
    var pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    if (pan) {
      pan.pan.value = Math.max(-0.8, Math.min(0.8, mouse.x * 0.8));
      pan.connect(au.fx);
    }
    var out = pan || au.fx;
    if (kind === "whoosh" || kind === "send") {
      var s = ctx.createBufferSource();
      s.buffer = au.noise;
      var f = ctx.createBiquadFilter();
      f.type = "bandpass";
      f.Q.value = 1.2;
      f.frequency.setValueAtTime(260, now);
      f.frequency.exponentialRampToValueAtTime(
        kind === "send" ? 3200 : 2200,
        now + 0.55,
      );
      var gn = ctx.createGain();
      gn.gain.setValueAtTime(0.0001, now);
      gn.gain.exponentialRampToValueAtTime(0.14, now + 0.25);
      gn.gain.exponentialRampToValueAtTime(0.0001, now + 0.8);
      s.connect(f);
      f.connect(gn);
      gn.connect(out);
      s.start(now);
      s.stop(now + 0.85);
      return;
    }
    var spec = {
      hover: [1320, 0.035, 0.025],
      click: [660, 0.08, 0.06],
      tick: [980, 0.04, 0.03],
      open: [520, 0.14, 0.05],
      pulse: [180, 0.5, 0.12],
    }[kind] || [800, 0.05, 0.03];
    var o = ctx.createOscillator();
    o.type = "sine";
    o.frequency.setValueAtTime(spec[0], now);
    o.frequency.exponentialRampToValueAtTime(
      spec[0] * (kind === "pulse" ? 0.5 : 0.75),
      now + spec[1],
    );
    var g2 = ctx.createGain();
    g2.gain.setValueAtTime(0.0001, now);
    g2.gain.exponentialRampToValueAtTime(spec[2], now + 0.008);
    g2.gain.exponentialRampToValueAtTime(0.0001, now + spec[1]);
    o.connect(g2);
    g2.connect(out);
    o.start(now);
    o.stop(now + spec[1] + 0.02);
  };
  this._sfx = sfx;
  this._toggleSound = function () {
    var on = !self._st().sound;
    if (on && !ensureAudio()) {
      self._toastMsg("Sound isn’t supported in this browser");
      return;
    }
    au.on = on;
    self.setState({ sound: on });
    if (au.ctx) {
      if (on) au.ctx.resume();
      var now = au.ctx.currentTime;
      au.master.gain.setTargetAtTime(on ? 0.55 : 0, now, 0.6);
      au.fx.gain.setTargetAtTime(on ? 1 : 0, now, 0.05);
    }
    if (on)
      setTimeout(function () {
        sfx("open");
      }, 60);
  };
  this._cleanups.push(function () {
    if (au.ctx) au.ctx.close();
  });

  /* =================== interactions: cursor, kinetic type, timeline =================== */
  var ring = doc.querySelector("[data-cursor]"),
    dot = doc.querySelector("[data-cursor-dot]");
  var cur = { x: -100, y: -100, label: "" };
  var labelFor = function (el) {
    if (!el) return "";
    var hit = el.closest
      ? el.closest("[data-cursor-label], a, button, input, select, textarea")
      : null;
    if (!hit) return "";
    var l = hit.getAttribute("data-cursor-label");
    if (l != null) return l;
    if (hit.tagName === "A" && hit.getAttribute("target") === "_blank")
      return "Open";
    return "";
  };
  var onOver = function (e) {
    if (!fine) return;
    var l = labelFor(e.target);
    var interactive = !!(
      e.target.closest &&
      e.target.closest(
        "a, button, input, select, textarea, [data-cursor-label]",
      )
    );
    cur.hot = interactive;
    if (l !== cur.label) {
      cur.label = l;
      self.setState({ cursorLabel: l });
    }
    if (interactive) sfx("hover");
  };
  doc.addEventListener("pointerover", onOver);
  this._cleanups.push(function () {
    doc.removeEventListener("pointerover", onOver);
  });
  var moveCursor = function (dt) {
    if (!fine || !ring || !dot || !mouse.seen) return;
    var k = dt > 0 ? 1 - Math.pow(0.8, dt * 60) : 1;
    cur.x += (mouse.cx - cur.x) * k;
    cur.y += (mouse.cy - cur.y) * k;
    var sc2 = cur.label ? 2.2 : cur.hot ? 1.5 : 1;
    cur.s =
      (cur.s || 1) +
      (sc2 - (cur.s || 1)) * (dt > 0 ? 1 - Math.pow(0.82, dt * 60) : 1);
    ring.style.opacity = "1";
    dot.style.opacity = cur.label || cur.hot ? "0" : "1";
    var sz = 38 * cur.s;
    ring.style.width = sz.toFixed(1) + "px";
    ring.style.height = sz.toFixed(1) + "px";
    ring.style.margin =
      (-sz / 2).toFixed(1) + "px 0 0 " + (-sz / 2).toFixed(1) + "px";
    ring.style.transform =
      "translate3d(" + cur.x.toFixed(1) + "px," + cur.y.toFixed(1) + "px,0)";
    dot.style.transform =
      "translate3d(" + mouse.cx + "px," + mouse.cy + "px,0)";
  };
  // kinetic hero name: variable weight swells toward the cursor
  var letters = Array.prototype.slice
    .call(doc.querySelectorAll("[data-kin] .kl"))
    .map(function (el) {
      return { el: el, w: 700, y: 0 };
    });
  var kinOn = false;
  const kineticTimer = setTimeout(function () {
    kinOn = true;
  }, 4500);
  self._cleanups.push(() => {
    clearTimeout(kineticTimer);
    gsap.killTweensOf(letters.map((l) => l.el));
    gsap.killTweensOf(doc.querySelectorAll("[data-hero-rise]"));
  });
  var kinetic = function (dt) {
    if (!kinOn || !fine || self._reduce || !letters.length) return;
    var k = dt > 0 ? 1 - Math.pow(0.85, dt * 60) : 1;
    letters.forEach(function (L) {
      var r = L.el.getBoundingClientRect();
      var cx = r.left + r.width / 2,
        cy = r.top + r.height / 2;
      var d = Math.hypot(mouse.cx - cx, (mouse.cy - cy) * 1.4);
      var f = mouse.seen ? Math.exp(-Math.pow(d / 190, 2)) : 0;
      var tw = 560 + f * 240,
        ty = -f * 0.06;
      L.w += (tw - L.w) * k;
      L.y += (ty - L.y) * k;
      L.el.style.fontVariationSettings = "'wght' " + L.w.toFixed(0);
      L.el.style.transform = "translateY(" + L.y.toFixed(3) + "em)";
    });
  };
  this._heroIntro = function () {
    if (self._reduce || !gsap || !letters.length) {
      kinOn = true;
      return;
    }
    gsap.from(
      letters.map(function (l) {
        return l.el;
      }),
      {
        yPercent: 115,
        duration: 1.2,
        stagger: 0.035,
        ease: "expo.out",
        clearProps: "transform",
        onComplete: function () {
          kinOn = true;
        },
      },
    );
    gsap.from(doc.querySelectorAll("[data-hero-rise]"), {
      y: 40,
      opacity: 0,
      duration: 1,
      stagger: 0.08,
      delay: 0.25,
      ease: "expo.out",
      clearProps: "transform,opacity",
    });
  };
  // career timeline: drag to scroll with momentum (touch scrolls natively)
  var track = doc.querySelector("[data-tl-track]");
  if (track) {
    var tl = { down: false, x: 0, sl: 0, v: 0, lastX: 0 };
    var tdn = function (e) {
      if (e.pointerType !== "mouse") return;
      tl.down = true;
      tl.x = e.clientX;
      tl.sl = track.scrollLeft;
      tl.lastX = e.clientX;
      tl.v = 0;
      track.style.scrollSnapType = "none";
    };
    var tmv = function (e) {
      if (!tl.down) return;
      track.scrollLeft = tl.sl - (e.clientX - tl.x);
      tl.v = e.clientX - tl.lastX;
      tl.lastX = e.clientX;
    };
    var tup = function () {
      if (!tl.down) return;
      tl.down = false;
      var v = tl.v;
      var glide = function () {
        if (Math.abs(v) < 0.5) {
          track.style.scrollSnapType = "";
          return;
        }
        track.scrollLeft -= v;
        v *= 0.92;
        requestAnimationFrame(glide);
      };
      if (!self._reduce) glide();
      else track.style.scrollSnapType = "";
    };
    track.addEventListener("pointerdown", tdn);
    window.addEventListener("pointermove", tmv);
    window.addEventListener("pointerup", tup);
    self._cleanups.push(function () {
      track.removeEventListener("pointerdown", tdn);
      window.removeEventListener("pointermove", tmv);
      window.removeEventListener("pointerup", tup);
    });
  }

  /* =================== smooth scrolling (Lenis) + ScrollTrigger scenes =================== */
  var stCtx = null;
  var setupScroll = function (sm) {
    if (self._lenis) {
      self._lenis.destroy();
      self._lenis = null;
    }
    if (stCtx) {
      stCtx.revert();
      stCtx = null;
    }
    if (!sm || self._reduce) return;
    if (fine && Lenis) {
      self._lenis = new Lenis({
        lerp: 0.085,
        smoothWheel: true,
        anchors: { offset: -60 },
        prevent: function (node) {
          return !!(node.closest && node.closest("[data-lenis-prevent]"));
        },
      });
      if (ScrollTrigger) self._lenis.on("scroll", ScrollTrigger.update);
    }
    if (gsap && ScrollTrigger) {
      stCtx = gsap.context(function () {
        var hi = doc.querySelector("[data-hero-inner]");
        if (hi)
          gsap.to(hi, {
            yPercent: -14,
            opacity: 0.25,
            ease: "none",
            scrollTrigger: {
              trigger: "#home",
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        var line = doc.querySelector("[data-tl-line]");
        if (line)
          gsap.fromTo(
            line,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: line,
                start: "top 85%",
                end: "top 35%",
                scrub: true,
              },
            },
          );
        Array.prototype.slice
          .call(doc.querySelectorAll("[data-parallax]"))
          .forEach(function (el) {
            gsap.fromTo(
              el,
              { yPercent: 8 },
              {
                yPercent: -8,
                ease: "none",
                scrollTrigger: {
                  trigger: el,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              },
            );
          });
      }, doc.body);
      setTimeout(function () {
        ScrollTrigger.refresh();
      }, 120);
    }
  };
  this._onMode = function (sm) {
    setTimeout(function () {
      setupScroll(sm);
    }, 60);
  };
  setupScroll(this._scrollMode);
  this._cleanups.push(function () {
    if (self._lenis) self._lenis.destroy();
    if (stCtx) stCtx.revert();
  });

  /* =================== scroll + UI sync =================== */
  var hdr = doc.querySelector("header");
  var navH = function () {
    return hdr ? hdr.offsetHeight : 76;
  };
  var pinEl = doc.querySelector("[data-pin]");
  var panelEl = doc.querySelector("[data-pin-panel]");
  var secIds = ["home", "about", "skills", "projects", "contact"];
  var secEls = secIds.map(function (s) {
    return doc.getElementById(s);
  });
  var lastUI = { idx: -1, f: "", nav: "" },
    lastSet = 0;
  var readScroll = function () {
    if (!pinEl || !panelEl) return 0;
    var r = pinEl.getBoundingClientRect();
    var span = Math.max(1, r.height - panelEl.offsetHeight);
    return clamp01((navH() - r.top) / span);
  };
  var syncUI = function (p, now) {
    var idx = p < 0.13 ? 0 : p < 0.45 ? 1 : p < 0.69 ? 2 : p < 0.93 ? 3 : 4;
    var fills = [
      seg(p, 0.13, 0.45),
      seg(p, 0.45, 0.69),
      seg(p, 0.69, 0.93),
    ].map(function (f) {
      return Math.round(f * 50) / 50;
    });
    var navK = "home";
    if (self._scrollMode) {
      var line = (window.innerHeight || 800) * 0.4;
      for (var i = 0; i < secEls.length; i++) {
        if (secEls[i] && secEls[i].getBoundingClientRect().top <= line)
          navK = secIds[i];
      }
    }
    var fk = fills.join(",");
    if (
      idx !== lastUI.idx ||
      navK !== lastUI.nav ||
      (fk !== lastUI.f && now - lastSet > 60)
    ) {
      lastUI = { idx: idx, f: fk, nav: navK };
      lastSet = now;
      self.setState({ idx: idx, fills: fills, nav: navK });
    }
  };
  var reducedRender;
  self._jump = function (v) {
    if (self._scrollMode && pinEl && panelEl) {
      var r = pinEl.getBoundingClientRect();
      var span = Math.max(1, r.height - panelEl.offsetHeight);
      window.scrollTo({
        top: (window.scrollY || 0) + r.top - navH() + v * span,
        behavior: self._reduce ? "auto" : "smooth",
      });
    } else {
      story.target = v;
      if (self._reduce) reducedRender();
    }
  };

  var t0 = performance.now(),
    last = t0,
    fpsAcc = 0,
    fpsN = 0,
    fpsT = t0;
  var frame = function (now) {
    if (!self._alive || self._reduce) return;
    self._raf = requestAnimationFrame(frame);
    var t = (now - t0) / 1000,
      dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    clockT = t;
    if (self._lenis) self._lenis.raf(now);
    if (self._scrollMode) story.target = readScroll();
    story.p += (story.target - story.p) * (1 - Math.pow(0.86, dt * 60));
    if (Math.abs(story.target - story.p) < 0.0005) story.p = story.target;
    syncUI(story.p, now);
    moveCursor(dt);
    kinetic(dt);
    var hidden =
      doc.hidden ||
      self._st().cs ||
      self._st().menuOpen ||
      self._st().termOpen ||
      self._st().aiOpen;
    for (var i = 0; i < scenes.length; i++) {
      var sc = scenes[i];
      if (sc === fxSc) continue;
      if (
        sc.visible &&
        !hidden &&
        (!self._st().mapFull || sc.canvas === els.eco)
      )
        renderOne(sc, t, dt);
    }
    // adaptive quality: lower the pixel ratio if frames run slow, raise it back if there is headroom
    if (dt > 0) {
      fpsAcc += dt;
      fpsN++;
    }
    if (now - fpsT > 2500 && fpsN > 10) {
      Q.fps = fpsN / fpsAcc;
      fpsAcc = 0;
      fpsN = 0;
      fpsT = now;
      var maxDpr = Math.min(
        window.devicePixelRatio || 1,
        [1, 1.5, 1.75][Q.tier],
      );
      var nd =
        Q.fps < 42
          ? Math.max(Math.min(1, window.devicePixelRatio || 1), Q.dpr - 0.25)
          : Q.fps > 57
            ? Math.min(maxDpr, Q.dpr + 0.25)
            : Q.dpr;
      if (nd !== Q.dpr) {
        Q.dpr = nd;
        scenes.forEach(function (s2) {
          s2.resize();
        });
      }
    }
  };
  reducedRender = function () {
    if (self._scrollMode) story.target = readScroll();
    story.p = story.target;
    syncUI(story.p, performance.now());
    scenes.forEach(function (sc) {
      if (
        sc !== fxSc &&
        sc.visible &&
        !self.state.cs &&
        !self.state.menuOpen &&
        !self.state.termOpen &&
        !self.state.aiOpen
      )
        renderOne(sc, 2.0, 0);
    });
  };
  var onScroll = function () {
    if (self._reduce) reducedRender();
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  this._cleanups.push(function () {
    window.removeEventListener("scroll", onScroll);
  });
  var start = function () {
    cancelAnimationFrame(self._raf);
    if (self._reduce) {
      reducedRender();
      return;
    }
    last = performance.now();
    self._raf = requestAnimationFrame(frame);
  };
  if (mq) {
    var onRM = function (e) {
      self._reduce = e.matches;
      setupScroll(self._scrollMode);
      start();
    };
    if (mq.addEventListener) {
      mq.addEventListener("change", onRM);
      self._cleanups.push(function () {
        mq.removeEventListener("change", onRM);
      });
    }
  }
  start();
}

export default function Experience({ owner }) {
  useEffect(() => {
    const init = requestAnimationFrame(() => {
      if (!owner._alive) return;
      owner._gsap = gsap;
      try {
        startExperience.call(owner, owner._els());
      } finally {
        owner._ready = true;
      }
    });
    return () => cancelAnimationFrame(init);
  }, [owner]);
  return null;
}
