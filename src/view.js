// Phần vẽ 3D của game. Sửa ở đây rồi chạy `npm run build` trong thư mục src để tạo lại ../view.js.
// File này được khôi phục từ bản đã nén nên nhiều biến cục bộ còn tên một chữ cái;
// tên hàm và biến chính đã được đặt lại cho dễ đọc.
import {
  DataTexture,
  DynamicDrawUsage,
  Frustum,
  LineSegments,
  LinearFilter,
  PCFShadowMap,
  RedFormat,
  ACESFilmicToneMapping,
  BackSide,
  Bone,
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  CapsuleGeometry,
  CatmullRomCurve3,
  CircleGeometry,
  Color,
  ConeGeometry,
  CylinderGeometry,
  DirectionalLight,
  DodecahedronGeometry,
  DoubleSide,
  Euler,
  ExtrudeGeometry,
  Float32BufferAttribute,
  Fog,
  Group,
  HemisphereLight,
  IcosahedronGeometry,
  InstancedMesh,
  LatheGeometry,
  LineBasicMaterial,
  MathUtils,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshLambertMaterial,
  MeshStandardMaterial,
  OctahedronGeometry,
  PerspectiveCamera,
  PlaneGeometry,
  PointLight,
  Quaternion,
  RepeatWrapping,
  RingGeometry,
  SRGBColorSpace,
  Scene,
  ShaderMaterial,
  Shape,
  ShapeGeometry,
  Skeleton,
  SkinnedMesh,
  SphereGeometry,
  TorusGeometry,
  TubeGeometry,
  Uint16BufferAttribute,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three';
import { AutoQuality, bake, makeStaticMaterial, weld } from './perf.js';

var game = window.__game;
if (game)
  try {
    initView();
  } catch (i) {
    console.error(i);
  }
function initView() {
  let probe = document.createElement('canvas');
  if (!(probe.getContext('webgl2') || probe.getContext('webgl'))) return;
  let {
      WORLD: WORLD,
      ZONES: ZONES,
      SPOTS: SPOTS,
      SLOTS: SLOTS,
      COUNTERS: COUNTERS,
      STATIONS: STATIONS,
      PADS: PADS,
      PALMS: PALMS,
      ITEMS: ITEMS,
      has: has,
      fmt: fmt,
      price: price,
    } = game,
    theme = game.theme || 0,
    ISLE = game.ISLE || {},
    isNight = theme === 2,
    shopIds = Object.keys(COUNTERS).filter((u) => COUNTERS[u].qx != null),
    tableIds = Object.keys(COUNTERS).filter((u) => COUNTERS[u].table),
    isSmall = Math.min(innerWidth, innerHeight) < 600,
    renderer = new WebGLRenderer({ antialias: !0, powerPreference: 'high-performance' });
  (renderer.setSize(innerWidth, innerHeight),
    (renderer.shadowMap.enabled = !0),
    (renderer.shadowMap.type = PCFShadowMap),
    (renderer.toneMapping = ACESFilmicToneMapping),
    (renderer.toneMappingExposure = 0.95),
    (renderer.outputColorSpace = SRGBColorSpace),
    (renderer.domElement.id = 'gl'),
    document.body.prepend(renderer.domElement));
  let scene = new Scene();
  ((scene.background = new Color(2786992)), (scene.fog = new Fog(2786992, 30, 60)));
  let camera = new PerspectiveCamera(38, innerWidth / innerHeight, 0.5, 140),
    hemi = new HemisphereLight(14677247, 8357560, 0.95);
  scene.add(hemi);
  let sun = new DirectionalLight(16773336, 2.3);
  (theme === 1 &&
    (scene.background.set(8365722),
    scene.fog.color.set(8365722),
    hemi.color.set(15660768),
    hemi.groundColor.set(7305810),
    sun.color.set(16773320),
    (sun.intensity = 2.1)),
    isNight &&
      (scene.background.set(793139),
      scene.fog.color.set(793139),
      (scene.fog.near = 22),
      (scene.fog.far = 48),
      hemi.color.set(10335487),
      hemi.groundColor.set(2761792),
      (hemi.intensity = 0.55),
      sun.color.set(12111103),
      (sun.intensity = 0.85),
      (renderer.toneMappingExposure = 1.05)),
    (sun.castShadow = !0));
  let shadowSize = isSmall ? 1024 : 2048;
  (sun.shadow.mapSize.set(shadowSize, shadowSize),
    Object.assign(sun.shadow.camera, { left: -15, right: 15, top: 15, bottom: -15, near: 1, far: 60 }),
    (sun.shadow.bias = -6e-4),
    (sun.shadow.normalBias = 0.03),
    (sun.shadow.radius = 3),
    scene.add(sun, sun.target));
  // --- khung nhìn, số cũ của trình duyệt được giữ lại để không phải hỏi mỗi khung hình ---
  let viewW = innerWidth,
    viewH = innerHeight,
    frustum = new Frustum(),
    frustumM = new Matrix4(),
    seenP = new Vector3();
  // vật ở (x, y, z) bán kính r có nằm trong màn hình không
  function seen(x, y, z, r) {
    seenP.set(x, y, z);
    for (const p of frustum.planes) if (p.distanceToPoint(seenP) < -r) return false;
    return true;
  }
  // số cạnh của các khối tròn, nhân với detail: vật nhỏ trên màn hình không cần nhiều tam giác
  let detail = 1;
  const seg = (n, min) => Math.max(min, Math.round(n * detail));
  const torus = (r, t, a, b, arc) => new TorusGeometry(r, t, seg(a, 3), seg(b, 6), arc);
  const matStatic = makeStaticMaterial();
  let plainCache = {},
    plainMat = (u, R = {}) => {
      let T = u + JSON.stringify(R);
      return plainCache[T] || (plainCache[T] = new MeshStandardMaterial(Object.assign({ color: u, roughness: 0.8 }, R)));
    };
  function mesh(u, R, T = 0, E = 0, b = 0, v = !0, L = !0) {
    let N = new Mesh(u, R);
    return (N.position.set(T, E, b), (N.castShadow = v), (N.receiveShadow = L), N);
  }
  function canvasTex(u, R, T, E) {
    let b = document.createElement('canvas');
    ((b.width = u), (b.height = R));
    let v = b.getContext('2d');
    T(v, u, R);
    let L = new CanvasTexture(b);
    return (
      (L.colorSpace = SRGBColorSpace),
      (L.anisotropy = 4),
      E && ((L.wrapS = L.wrapT = RepeatWrapping), L.repeat.set(E[0], E[1])),
      (L.userData = { c: b, g: v, draw: T }),
      L
    );
  }
  let FONT = '"Baloo 2", "Be Vietnam Pro", system-ui, sans-serif';
  function roundRect(u, R, T, E, b, v) {
    (u.beginPath(),
      u.moveTo(R + v, T),
      u.arcTo(R + E, T, R + E, T + b, v),
      u.arcTo(R + E, T + b, R, T + b, v),
      u.arcTo(R, T + b, R, T, v),
      u.arcTo(R, T, R + E, T, v),
      u.closePath());
  }
  function mergeColored(u) {
    let R = [],
      T = [],
      E = [];
    for (let [v, L, N] of u) {
      let U = v.index ? v.toNonIndexed() : v;
      U.computeVertexNormals && !U.attributes.normal && U.computeVertexNormals();
      let B = U.attributes.position,
        J = U.attributes.normal,
        tt = new Color();
      for (let et = 0; et < B.count; et++)
        (R.push(B.getX(et), B.getY(et), B.getZ(et)),
          T.push(J.getX(et), J.getY(et), J.getZ(et)),
          N ? tt.set(N(B.getX(et), B.getY(et), B.getZ(et))) : tt.set(L),
          E.push(tt.r, tt.g, tt.b));
    }
    let b = new BufferGeometry();
    return (
      b.setAttribute('position', new Float32BufferAttribute(R, 3)),
      b.setAttribute('normal', new Float32BufferAttribute(T, 3)),
      b.setAttribute('color', new Float32BufferAttribute(E, 3)),
      b
    );
  }
  let xform = (u, R) => {
      let T = new Matrix4();
      return (R(T), u.applyMatrix4(T), u);
    },
    blob = (u, R, T, E, b = 0, v = 0, L = 0, N = 14, U = 10) => {
      let B = new SphereGeometry(u, seg(N, 5), seg(U, 3));
      return (B.scale(R, T, E), B.translate(b, v, L), B);
    },
    mixColor = (u, R, T) => new Color(u).lerp(new Color(R), Math.max(0, Math.min(1, T)));
  function loft(u, R, T, E, b, v, L = !0) {
    ((T = seg(T, 6)), (E = seg(E, 6)));
    let N = [],
      U = [];
    for (let J = 0; J <= T; J++) {
      let tt = J / T,
        et = u + (R - u) * tt,
        _t = b(tt),
        lt = v(tt);
      for (let k = 0; k < E; k++) {
        let X = (k / E) * Math.PI * 2,
          ct = Math.sin(X);
        N.push(et, lt * Math.sign(ct) * Math.pow(Math.abs(ct), 0.85), _t * Math.cos(X));
      }
    }
    for (let J = 0; J < T; J++)
      for (let tt = 0; tt < E; tt++) {
        let et = J * E + tt,
          _t = J * E + ((tt + 1) % E),
          lt = et + E,
          k = _t + E;
        U.push(et, lt, _t, _t, lt, k);
      }
    if (L) {
      let J = N.length / 3;
      N.push(u - 0.002, 0, 0);
      for (let tt = 0; tt < E; tt++) U.push(J, tt, (tt + 1) % E);
    }
    let B = new BufferGeometry();
    return (B.setAttribute('position', new Float32BufferAttribute(N, 3)), B.setIndex(U), B.computeVertexNormals(), B);
  }
  let plate = (u, R) => {
      let T = new Shape();
      u.forEach(([b, v], L) => (L ? T.lineTo(b, v) : T.moveTo(b, v)));
      let E = new ExtrudeGeometry(T, { depth: R, bevelEnabled: !1 });
      return (E.translate(0, 0, -R / 2), E.rotateX(Math.PI / 2), E);
    },
    hash3 = (u, R, T) => {
      let E = Math.sin(u * 127.1 + R * 311.7 + T * 74.7) * 43758.5453;
      return E - Math.floor(E);
    };
  function fishGeo(u, R, T, E, b, v = 'ca') {
    let L = u / 0.46,
      N = u / 2,
      U = 0.088 * L,
      B = 0.036 * L,
      J = v === 'ngu',
      tt = (pe) =>
        pe < 0.62
          ? U * (0.15 + 0.85 * Math.pow(Math.sin(((pe / 0.62) * Math.PI) / 2), 1.25))
          : U * Math.pow(Math.max(0, 1 - Math.pow((pe - 0.62) / 0.38, 1.7)), 0.7),
      et = (pe) =>
        pe < 0.6
          ? B * (0.3 + 0.7 * Math.sin(((pe / 0.6) * Math.PI) / 2))
          : B * Math.pow(Math.max(0, 1 - Math.pow((pe - 0.6) / 0.4, 2)), 0.6),
      _t = -N * 0.86,
      lt = N,
      k = loft(_t, lt, 20, 12, tt, et),
      X = new Color(R),
      ct = new Color(T),
      vt = new Color(E),
      Vt = new Color(R).multiplyScalar(0.55),
      Wt = new Color(),
      Pt = (pe, Ve, fn) => {
        let Sn = (pe - _t) / (lt - _t),
          ds = Math.max(1e-4, tt(Math.min(1, Math.max(0, Sn)))),
          pn = fn / ds;
        return (
          Wt.copy(vt).lerp(ct, Math.min(1, Math.max(0, (pn + 0.35) / 0.55))),
          pn > 0.2 && Wt.lerp(X, Math.min(1, (pn - 0.2) / 0.45)),
          !J && pn > 0.3 && Math.sin((pe / L) * 62 + Math.sin(pn * 5 + (pe / L) * 20) * 2.2) > 0.45 && Wt.lerp(Vt, 0.75),
          J && Math.abs(pn - 0.18) < 0.09 && Sn > 0.2 && Sn < 0.8 && Wt.lerp(new Color('#9fb3c8'), 0.6),
          Math.abs(pn - 0.12) < 0.05 && Sn > 0.12 && Sn < 0.78 && Wt.multiplyScalar(0.8),
          Math.abs(Sn - 0.8 + pn * pn * 0.03) < 0.014 && pn < 0.75 && Wt.multiplyScalar(0.62),
          Sn > 0.965 && pn < 0.1 && Wt.lerp(Vt, 0.6),
          Sn > 0.78 && pn < -0.2 && Wt.lerp(new Color('#ffffff'), 0.25),
          Wt
        );
      },
      $t = new Color(b),
      ge = $t.clone().lerp(new Color(E), 0.55),
      ut = (pe, Ve, fn) => Wt.copy($t).lerp(ge, Math.min(1, Math.max(0, (Math.abs(fn) - U * 0.8) / (U * 0.7)))),
      kt = 0.006 * L,
      Q = (pe, Ve) => [pe * L, Ve * L],
      Et = [[k, 0, Pt]];
    Et.push([
      plate(
        J
          ? [Q(-0.18, 0.009), Q(-0.255, 0.115), Q(-0.225, 0), Q(-0.255, -0.115), Q(-0.18, -0.009)]
          : [Q(-0.175, 0.012), Q(-0.26, 0.1), Q(-0.245, 0.04), Q(-0.225, 0), Q(-0.245, -0.04), Q(-0.26, -0.1), Q(-0.175, -0.012)],
        kt,
      ),
      0,
      (pe, Ve, fn) => Wt.copy($t).lerp(ge, Math.min(1, Math.max(0, (-pe / L - 0.19) / 0.07))),
    ]);
    let Kt = U / L;
    if (
      (Et.push([
        plate(
          J
            ? [Q(0.07, Kt * 0.92), Q(0.035, Kt * 1.5), Q(0.005, Kt * 1.32), Q(-0.03, Kt * 0.86)]
            : [
                Q(0.07, Kt * 0.93),
                Q(0.055, Kt * 1.55),
                Q(0.035, Kt * 1.35),
                Q(0.02, Kt * 1.6),
                Q(0, Kt * 1.32),
                Q(-0.015, Kt * 1.45),
                Q(-0.04, Kt * 0.8),
              ],
          kt,
        ),
        0,
        ut,
      ]),
      Et.push([plate([Q(-0.07, Kt * 0.62), Q(-0.095, Kt * 1.15), Q(-0.12, Kt * 0.45)], kt), 0, ut]),
      Et.push([plate([Q(-0.06, -Kt * 0.62), Q(-0.09, -Kt * 1.12), Q(-0.12, -Kt * 0.42)], kt), 0, ut]),
      Et.push([plate([Q(0.07, -Kt * 0.85), Q(0.035, -Kt * 1.3), Q(0.02, -Kt * 0.75)], kt), 0, ut]),
      J)
    )
      for (let pe = 0; pe < 5; pe++) {
        let Ve = -0.11 - pe * 0.014,
          fn = tt(Math.max(0, (Ve * L - _t) / (lt - _t))) / L;
        (Et.push([plate([Q(Ve + 0.006, fn * 0.9), Q(Ve - 0.004, fn + 0.022), Q(Ve - 0.008, fn * 0.9)], kt), '#f2c84a']),
          Et.push([plate([Q(Ve + 0.006, -fn * 0.9), Q(Ve - 0.004, -fn - 0.022), Q(Ve - 0.008, -fn * 0.9)], kt), '#f2c84a']));
      }
    for (let pe of [1, -1]) {
      let Ve = plate([Q(0.125, -0.004), Q(0.065, 0.016), Q(0.055, 0.004), Q(0.08, -0.01)], kt);
      (Ve.rotateZ(pe * 0.08),
        Ve.translate(0, pe * B * 0.8, -U * 0.15),
        Et.push([Ve, 0, (fn, Sn, ds) => Wt.copy($t).lerp(ge, Math.min(1, Math.max(0, (0.125 * L - fn) / (0.07 * L))))]));
    }
    let _e = _t + (lt - _t) * 0.87,
      Pe = tt(0.87) * 0.28,
      nn = et(0.87);
    for (let pe of [1, -1])
      (Et.push([blob(0.021 * L, 1, 0.45, 1, _e, pe * nn * 0.82, Pe, 9, 5), J ? '#d9e2ea' : '#f1d27a']),
        Et.push([blob(0.0135 * L, 1, 0.45, 1, _e + 0.001, pe * (nn * 0.82 + 0.006 * L), Pe, 8, 5), '#0c0c10']),
        Et.push([blob(0.004 * L, 1, 0.5, 1, _e + 0.004 * L, pe * (nn * 0.82 + 0.011 * L), Pe + 0.004 * L, 5, 3), '#ffffff']));
    return mergeColored(Et);
  }
  function squidGeo(u, R, T = !0) {
    let E = new Color(u),
      b = new Color(R),
      v = new Color(),
      L = (_t) => 0.072 * Math.pow(Math.min(1, _t / 0.9), 0.62) * (_t > 0.9 ? 1 - (_t - 0.9) * 0.6 : 1),
      B = loft(
        -0.31,
        0.04,
        24,
        12,
        (_t) => L(_t),
        (_t) => L(_t) * 0.6,
        !1,
      ),
      J = (_t, lt, k, X) =>
        T &&
        (Math.sin(_t * 95 + 1.7 * Math.sin(k * 61)) + Math.sin(k * 83 + 1.3 * Math.sin(_t * 57)) + Math.sin((_t + k) * 47 + lt * 30)) / 3 >
          0.55 - X,
      tt = (_t, lt, k, X) => {
        v.copy(X);
        let ct = lt > -0.005;
        return (J(_t, lt, k, ct ? 0.55 : 0.12) ? v.lerp(b, ct ? 0.6 : 0.3) : ct && v.lerp(b, 0.12), v);
      },
      et = [[B, 0, (_t, lt, k) => tt(_t, lt, k, E)]];
    (et.push([
      plate(
        [
          [-0.318, 0],
          [-0.235, 0.1],
          [-0.17, 0.035],
          [-0.14, 0],
          [-0.17, -0.035],
          [-0.235, -0.1],
        ],
        0.008,
      ),
      0,
      (_t, lt, k) => (v.copy(E).lerp(new Color('#ffffff'), (Math.abs(k) / 0.115) * 0.35), J(_t, lt + 0.01, k, 0.3) && v.lerp(b, 0.6), v),
    ]),
      et.push([blob(0.05, 1.05, 0.62, 0.95, 0.085, 0, 0, 12, 8), 0, (_t, lt, k) => tt(_t, lt, k, E)]),
      et.push([
        xform(new TorusGeometry(0.066, 0.01, 5, 14), (_t) => _t.makeRotationY(Math.PI / 2))
          .scale(1, 0.6, 1)
          .translate(0.045, 0, 0),
        E.clone().multiplyScalar(0.9),
      ]));
    for (let _t of [1, -1])
      (et.push([blob(0.027, 0.9, 0.85, 0.6, 0.09, 0.008, _t * 0.042, 9, 6), '#2a2f3a']),
        et.push([blob(0.016, 0.9, 0.85, 0.6, 0.094, 0.012, _t * 0.054, 7, 5), '#05070c']),
        et.push([blob(0.005, 1, 1, 0.6, 0.1, 0.02, _t * 0.059, 5, 3), '#ffffff']));
    for (let _t = 0; _t < 10; _t++) {
      let lt = _t >= 8,
        k = lt ? 0.27 : 0.14 + (_t % 4) * 0.012,
        X = lt ? (_t === 8 ? -0.12 : 0.12) : (_t / 7 - 0.5) * 0.62,
        ct = lt ? 0 : ((_t % 2) - 0.5) * 0.018,
        vt = (lt ? 0.05 : 0.03) * (_t % 2 ? 1 : -1),
        Vt = new CylinderGeometry(lt ? 0.004 : 0.003, lt ? 0.01 : 0.016, k, 5, lt ? 7 : 5),
        Wt = Vt.attributes.position;
      for (let Pt = 0; Pt < Wt.count; Pt++) {
        let $t = (Wt.getY(Pt) + k / 2) / k,
          ge = Wt.getX(Pt),
          ut = Wt.getZ(Pt),
          kt = $t * k,
          Q = vt * $t * $t,
          Et = Math.cos(X),
          Kt = Math.sin(X),
          _e = kt + ge * 0,
          Pe = Q + ut;
        Wt.setXYZ(Pt, 0.125 + _e * Et - Pe * Kt, ct + ge * 0.8 - $t * $t * 0.01, _e * Kt + Pe * Et);
      }
      if ((Vt.computeVertexNormals(), et.push([Vt, 0, (Pt, $t, ge) => tt(Pt, $t, ge, E)]), lt)) {
        let Pt = Math.cos(X),
          $t = Math.sin(X),
          ge = k,
          ut = vt;
        et.push([blob(0.016, 1.8, 0.5, 1, 0.125 + ge * Pt - ut * $t, -0.01, ge * $t + ut * Pt, 8, 5), 0, (kt, Q, Et) => tt(kt, Q, Et, E)]);
      }
    }
    return mergeColored(et);
  }
  function skewerGeo(u, R, T) {
    let E = R ? squidGeo('#e08a48', '#9c4a1e') : T ? fishGeo(...T) : fishGeo(0.46, '#7a3a14', '#c87a3a', '#e3a45c', '#6b3412'),
      b = E.attributes.color,
      v = E.attributes.position;
    for (let N = 0; N < v.count; N++) {
      let U = v.getX(N),
        B = v.getZ(N);
      Math.abs(((((U * 9 + B * 4) % 1) + 1) % 1) - 0.5) < 0.12 && v.getY(N) > 0 && b.setXYZ(N, 0.2, 0.08, 0.03);
    }
    let L = new CylinderGeometry(0.012, 0.012, 0.8, 5);
    return (L.rotateZ(Math.PI / 2), withStick(E, L));
  }
  function withStick(u, R) {
    let T = mergeColored([[R, '#e8cf9a']]),
      E = new BufferGeometry();
    for (let b of ['position', 'normal', 'color']) {
      let v = u.attributes[b].array,
        L = T.attributes[b].array,
        N = new Float32Array(v.length + L.length);
      (N.set(v), N.set(L, v.length), E.setAttribute(b, new BufferAttribute(N, 3)));
    }
    return E;
  }
  function canGeo() {
    let u = new CylinderGeometry(0.1, 0.1, 0.13, 16);
    return (
      u.rotateZ(Math.PI / 2),
      mergeColored([[u, 0, (R, T, E) => (Math.abs(R) > 0.05 ? '#c9d1d8' : Math.abs(R) < 0.025 && T > 0.05 ? '#ffffff' : '#d23c3c')]])
    );
  }
  function shrimpGeo(u, R, T, E = {}) {
    let b = u / 0.3,
      v = [],
      L = new Color(R),
      N = new Color(T),
      U = new Color(),
      B = 8,
      J = 0.036 * b,
      tt = (X) => {
        let ct = (E.straight ? 0.35 : 1.25) * (1 - X);
        return [0.13 * b - X * 0.27 * b, 0, -Math.sin(ct) * 0.05 * b * (1 - X * 0.4) + X * 0.01 * b];
      };
    for (let X = 0; X < B; X++) {
      let ct = X / (B - 1),
        [vt, , Vt] = tt(ct),
        Wt = J * (X < 3 ? 1 - X * 0.04 : 1 - (X - 2) * 0.1),
        Pt = blob(Wt, 1.15, 0.85, 1, vt, 0, Vt, 9, 6);
      v.push([
        Pt,
        0,
        ($t, ge, ut) => (
          U.copy(L).lerp(N, Math.min(1, Math.max(0, ((ut - Vt) / Wt) * 0.6 + 0.45))),
          Math.abs(($t - vt) / Wt) > 0.82 && U.multiplyScalar(0.8),
          U
        ),
      ]);
    }
    let [et, , _t] = tt(1);
    for (let X of [-0.55, 0, 0.55]) {
      let ct = plate(
        [
          [0, 0],
          [-0.05 * b, 0.028 * b],
          [-0.06 * b, 0],
          [-0.05 * b, -0.028 * b],
        ],
        0.006 * b,
      );
      (ct.rotateY(X * 0.4), ct.rotateX(Math.PI / 2), ct.rotateZ(0), ct.translate(et, 0, _t), v.push([ct, 0, () => U.copy(N).lerp(L, 0.3)]));
    }
    let [lt, , k] = tt(0);
    v.push([
      xform(new ConeGeometry(0.012 * b, 0.07 * b, 5), (X) => X.makeRotationZ(-Math.PI / 2)).translate(lt + 0.05 * b, 0, k + 0.012 * b),
      N,
    ]);
    for (let X of [1, -1]) v.push([blob(0.009 * b, 1, 1, 1, lt + 0.025 * b, X * 0.022 * b, k + 0.012 * b, 6, 4), '#111111']);
    for (let X of [1, -1]) {
      let ct = new CylinderGeometry(0.0022 * b, 0.003 * b, 0.32 * b, 4, 6),
        vt = ct.attributes.position;
      for (let Vt = 0; Vt < vt.count; Vt++) {
        let Wt = (vt.getY(Vt) + 0.16 * b) / (0.32 * b);
        vt.setXYZ(
          Vt,
          lt + 0.03 * b + Wt * 0.2 * b + vt.getX(Vt),
          X * (0.02 * b + Wt * 0.09 * b) + vt.getZ(Vt),
          k + 0.02 * b - Wt * Wt * 0.04 * b,
        );
      }
      (ct.computeVertexNormals(), v.push([ct, N]));
    }
    for (let X = 0; X < 3; X++) {
      let [ct, , vt] = tt(0.14 + X * 0.14);
      for (let Vt of [1, -1])
        v.push([
          xform(new CylinderGeometry(0.003 * b, 0.003 * b, 0.04 * b, 4), (Wt) => Wt.makeRotationX(Vt * 0.6)).translate(
            ct,
            Vt * 0.022 * b,
            vt - 0.028 * b,
          ),
          L.clone().lerp(new Color('#ffffff'), 0.2),
        ]);
    }
    if (E.claws)
      for (let X of [1, -1])
        (v.push([
          xform(new CylinderGeometry(0.009 * b, 0.012 * b, 0.12 * b, 6), (ct) =>
            ct.makeRotationZ(-Math.PI / 2 + 0.2).premultiply(new Matrix4().makeRotationY(X * 0.45)),
          ).translate(lt + 0.07 * b, X * 0.06 * b, k),
          L,
        ]),
          v.push([
            blob(0.03 * b, 1.8, 0.7, 0.9, lt + 0.16 * b, X * 0.1 * b, k, 10, 6),
            0,
            (ct) => U.copy(L).lerp(N, Math.min(1, Math.max(0, (ct - lt - 0.14 * b) / (0.05 * b)))),
          ]));
    return mergeColored(v);
  }
  function crabGeo(u, R) {
    let T = new Color(u),
      E = new Color(R),
      b = new Color(),
      v = [];
    v.push([
      blob(0.1, 1.15, 0.42, 0.85, 0, 0, 0, 14, 8),
      0,
      (L, N, U) => (
        b.copy(E).lerp(T, Math.min(1, Math.max(0, N / 0.04 + 0.4))),
        N > 0.02 && Math.sin(L * 60) * Math.sin(U * 50) > 0.6 && b.multiplyScalar(0.85),
        b
      ),
    ]);
    for (let L of [1, -1]) {
      for (let N = 0; N < 4; N++) {
        let U = -0.05 + N * 0.03,
          B = (N - 1.5) * 0.28,
          J = new CylinderGeometry(0.008, 0.011, 0.13, 4, 3),
          tt = J.attributes.position;
        for (let et = 0; et < tt.count; et++) {
          let _t = (tt.getY(et) + 0.065) / 0.13,
            lt = -Math.sin(B) * _t * 0.13,
            k = L * (0.07 + Math.cos(B) * _t * 0.11);
          tt.setXYZ(et, U + lt + tt.getX(et), 0.01 + Math.sin(_t * Math.PI) * 0.03 - _t * 0.02, k + tt.getZ(et));
        }
        (J.computeVertexNormals(), v.push([J, E]));
      }
      (v.push([
        xform(new CylinderGeometry(0.012, 0.016, 0.09, 6), (N) =>
          N.makeRotationZ(-Math.PI / 2).premultiply(new Matrix4().makeRotationY(L * 0.7)),
        ).translate(0.1, 0.01, L * 0.06),
        E,
      ]),
        v.push([
          blob(0.034, 1.5, 0.7, 0.9, 0.155, 0.012, L * 0.1, 10, 7),
          0,
          (N) => b.copy(E).lerp(new Color('#2a1a10'), N > 0.18 ? 0.7 : 0),
        ]),
        v.push([blob(0.009, 1, 1, 1, 0.085, 0.04, L * 0.025, 6, 4), '#111111']));
    }
    return mergeColored(v);
  }
  function abaloneGeo(u, R, T) {
    let E = [],
      b = new Color(u),
      v = new Color(R),
      L = new Color(),
      N = blob(0.09, 1.25, 0.38, 0.95, 0, 0, 0, 18, 10);
    E.push([
      N,
      0,
      (U, B, J) => {
        let tt = Math.hypot(U / 1.25, J) / 0.09,
          et = Math.atan2(J, U);
        return (
          L.copy(v),
          Math.sin(tt * 22 + et * 2) > 0.5 && L.multiplyScalar(0.82),
          B < 0.006 && L.copy(b).lerp(new Color('#d8e8f0'), 0.5 + 0.5 * Math.sin(et * 3 + tt * 9)),
          L
        );
      },
    ]);
    for (let U = 0; U < 6; U++)
      E.push([blob(0.009, 1, 0.6, 1, -0.06 + U * 0.022, 0.028 - Math.abs(U - 2.5) * 0.002, 0.06 - U * 0.004, 6, 4), '#3a2e28']);
    if ((E.push([blob(0.07, 1.25, 0.32, 0.9, 0, 0.012, 0, 14, 8), T ? '#b8742e' : '#e8dccb']), T))
      for (let U = 0; U < 7; U++)
        E.push([blob(0.008, 1.5, 0.6, 1, Math.cos(U * 2.4) * 0.05, 0.04, Math.sin(U * 2.4) * 0.04, 5, 3), U % 2 ? '#4caf50' : '#f2c14e']);
    return mergeColored(E);
  }
  function hotpotGeo() {
    let u = [];
    (u.push([
      lathe(
        [
          [0.001, 0],
          [0.1, 0.004],
          [0.13, 0.03],
          [0.14, 0.08],
          [0.135, 0.1],
          [0.12, 0.1],
          [0.12, 0.08],
        ],
        18,
      ),
      '#5a3626',
    ]),
      u.push([xform(new CylinderGeometry(0.124, 0.124, 0.01, 18), (R) => R.makeTranslation(0, 0.085, 0)), '#c2412d']));
    for (let R = 0; R < 6; R++)
      u.push([blob(0.024, 1.4, 0.5, 1, Math.cos(R * 1.05) * 0.07, 0.095, Math.sin(R * 1.05) * 0.07, 6, 4), R % 3 ? '#f4e2d6' : '#e05a4a']);
    for (let R = 0; R < 5; R++)
      u.push([blob(0.018, 1.6, 0.3, 0.8, Math.cos(R * 1.3 + 0.5) * 0.04, 0.094, Math.sin(R * 1.3 + 0.5) * 0.045, 6, 3), '#3e9a49']);
    for (let R of [-1, 1])
      u.push([
        xform(new TorusGeometry(0.025, 0.008, 4, 8, Math.PI), (T) => T.makeRotationY(Math.PI / 2)).translate(R * 0.14, 0.08, 0),
        '#5a3626',
      ]);
    return mergeColored(u);
  }
  function iceBoxGeo() {
    return mergeColored([
      [
        new BoxGeometry(0.3, 0.16, 0.2),
        0,
        (u, R, T) =>
          R > 0.075 ? '#e8f6ff' : Math.abs(u) < 0.05 ? '#2b7fbf' : Math.sin(u * 60) * Math.sin(R * 80) > 0.5 ? '#bfe2f7' : '#9fcfee',
      ],
    ]);
  }
  detail = 0.62;
  let lathe = (u, R = 24) =>
      new LatheGeometry(
        u.map(([T, E]) => new Vector2(T, E)),
        seg(R, 8),
      ),
    EXTRA_GEO = {
      tom: () => shrimpGeo(0.28, '#cdb6a6', '#8a9a98'),
      tomhap: () => shrimpGeo(0.28, '#ff8a5a', '#e0482a'),
      tomhum: () => shrimpGeo(0.42, '#3b4f78', '#1e2c48', { straight: !0, claws: !0 }),
      tomdong: iceBoxGeo,
      cua: () => crabGeo('#6b7a52', '#3e4a30'),
      cuahap: () => crabGeo('#ff7a3c', '#d9441e'),
      camu: () => fishGeo(0.5, '#5a3e2a', '#9a7656', '#e6d6bc', '#6b4a32'),
      cahong: () => fishGeo(0.52, '#a8203a', '#e0485a', '#f8d4d4', '#c83a4a'),
      camunuong: () => skewerGeo(0, !1, [0.5, '#6a3010', '#b8682e', '#d9984e', '#5a2a0e']),
      baongu: () => abaloneGeo('#c9d8e0', '#7a6a58'),
      baongunuong: () => abaloneGeo('#c9d8e0', '#7a5a40', !0),
      lauca: hotpotGeo,
    },
    EXTRA_H = {
      tom: 0.06,
      tomhap: 0.06,
      tomhum: 0.08,
      tomdong: 0.16,
      cua: 0.07,
      cuahap: 0.07,
      camu: 0.08,
      cahong: 0.08,
      camunuong: 0.08,
      baongu: 0.06,
      baongunuong: 0.07,
      lauca: 0.12,
    },
    WET_FISH = new Set(['ca', 'ngu', 'camu', 'cahong']),
    ITEM_GEO = {};
  {
    let u = {
      ca: () => fishGeo(0.46, '#2a5f7a', '#8fbccb', '#eef4f5', '#6f97a4'),
      ngu: () => fishGeo(0.6, '#14244a', '#4f6f96', '#e4eaf0', '#3a4f6e', 'ngu'),
      muc: () => squidGeo('#f3dcd6', '#b8574e'),
      canuong: () => skewerGeo(0, !1),
      mucnuong: () => skewerGeo(0, !0),
      hop: canGeo,
    };
    for (let R in u) ITEMS[R] && (ITEM_GEO[R] = u[R]());
  }
  let ITEM_H = { ca: 0.075, ngu: 0.095, muc: 0.08, canuong: 0.08, mucnuong: 0.08, hop: 0.2 };
  for (let u of Object.keys(ITEM_GEO)) ITEMS[u] || delete ITEM_GEO[u];
  for (let u in ITEMS)
    ITEM_GEO[u] || ((ITEM_GEO[u] = EXTRA_GEO[u] ? EXTRA_GEO[u]() : new BoxGeometry(0.2, 0.08, 0.14)), (ITEM_H[u] = EXTRA_H[u] || 0.08));
  for (let u in ITEM_GEO) ITEM_GEO[u] = weld(ITEM_GEO[u]);
  detail = 1;
  let matCooked = new MeshStandardMaterial({ vertexColors: !0, roughness: 0.45, metalness: 0.05 }),
    matCan = new MeshStandardMaterial({ vertexColors: !0, roughness: 0.3, metalness: 0.5 }),
    withRim = (u, R) => (
      (u.onBeforeCompile = (E) => {
        E.fragmentShader = E.fragmentShader.replace(
          '#include <opaque_fragment>',
          `float rimF = pow(1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0), 2.5);
 outgoingLight += vec3(` +
            R +
            `) * rimF;
#include <opaque_fragment>`,
        );
      }),
      u
    ),
    matFish = withRim(new MeshStandardMaterial({ vertexColors: !0, roughness: 0.26, metalness: 0.12 }), '0.35, 0.45, 0.5'),
    matSoft = withRim(new MeshStandardMaterial({ vertexColors: !0, roughness: 0.3, metalness: 0 }), '0.3, 0.22, 0.25'),
    inst = {};
  // Mỗi loại vật nhỏ là một InstancedMesh. Bóng đổ của chúng không vẽ bằng hình thật mà bằng
  // một khối bầu dục đơn giản cùng kích thước, tất cả chung một lệnh vẽ.
  function addInst(name, m) {
    ((m.frustumCulled = !1), (m.count = 0), (m.visible = !1), m.instanceMatrix.setUsage(DynamicDrawUsage), scene.add(m));
    return (inst[name] = m);
  }
  const SHADOW_BOX = {};
  function shadowBoxOf(name, g) {
    g.computeBoundingBox();
    const { min: a, max: b } = g.boundingBox;
    SHADOW_BOX[name] = [(b.x - a.x) / 2, (b.y - a.y) / 2, (b.z - a.z) / 2, (a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2];
  }
  const shadowInst = new InstancedMesh(new IcosahedronGeometry(1, 1), new MeshBasicMaterial({ colorWrite: !1, depthWrite: !1 }), 3e3);
  let shadowN = 0;
  ((shadowInst.castShadow = !0),
    (shadowInst.frustumCulled = !1),
    (shadowInst.count = 0),
    shadowInst.instanceMatrix.setUsage(DynamicDrawUsage),
    (shadowInst.onBeforeShadow = () => (shadowInst.count = shadowN)), // chỉ hiện khi vẽ bóng
    (shadowInst.onBeforeRender = () => (shadowInst.count = 0)),
    scene.add(shadowInst));
  for (let u in ITEM_GEO) {
    let R = new InstancedMesh(
      ITEM_GEO[u],
      u === 'hop' ? matCan : WET_FISH.has(u) ? matFish : u === 'muc' || u === 'tom' || u === 'tomhum' ? matSoft : matCooked,
      1e3,
    );
    ((R.receiveShadow = !0), addInst(u, R), shadowBoxOf(u, ITEM_GEO[u]));
  }
  let billGeo = mergeColored([
    [new BoxGeometry(0.32, 0.035, 0.17), 0, (u, R, T) => (Math.abs(u) < 0.06 && R > 0 ? '#bff0c8' : R > 0 ? '#3fb36e' : '#2b8a52')],
  ]);
  addInst('bill', new InstancedMesh(billGeo, new MeshStandardMaterial({ vertexColors: !0, roughness: 0.6 }), 1200)).receiveShadow = !0;
  shadowBoxOf('bill', billGeo);
  let sparkGeo = new OctahedronGeometry(0.07);
  addInst('spark', new InstancedMesh(sparkGeo, new MeshBasicMaterial({ color: 16777215 }), 400)).setColorAt(0, new Color());
  let tmpM = new Matrix4(),
    tmpQ = new Quaternion(),
    tmpE = new Euler(),
    tmpS = new Vector3(1, 1, 1),
    tmpV = new Vector3(),
    tmpC = new Color(),
    instN = {};
  // đặt một vật vào khung hình này; trả về false nếu ở ngoài màn hình hoặc hết chỗ
  function put(u, R, T, E, b = 0, v = 0, L = 0, N = 1) {
    let U = inst[u];
    if (!U || !seen(R, T, E, 0.6 + Math.max(0, T) * 0.5)) return !1;
    let B = instN[u] || 0;
    if (B >= U.instanceMatrix.count) return !1;
    instN[u] = B + 1;
    let e = tmpM.elements;
    if (v === 0 && L === 0) {
      let c = Math.cos(b) * N,
        s = Math.sin(b) * N;
      ((e[0] = c), (e[1] = 0), (e[2] = -s), (e[3] = 0));
      ((e[4] = 0), (e[5] = N), (e[6] = 0), (e[7] = 0));
      ((e[8] = s), (e[9] = 0), (e[10] = c), (e[11] = 0));
      ((e[12] = R), (e[13] = T), (e[14] = E), (e[15] = 1));
    } else tmpM.compose(tmpV.set(R, T, E), tmpQ.setFromEuler(tmpE.set(v, b, L)), tmpS.set(N, N, N));
    tmpM.toArray(U.instanceMatrix.array, B * 16);
    let d = SHADOW_BOX[u];
    if (d && shadowN < 3e3) {
      let a = shadowInst.instanceMatrix.array,
        o = shadowN++ * 16;
      for (let i = 0; i < 3; i++) {
        ((a[o + i] = e[i] * d[0]), (a[o + 4 + i] = e[4 + i] * d[1]), (a[o + 8 + i] = e[8 + i] * d[2]));
        a[o + 12 + i] = e[12 + i] + e[i] * d[3] + e[4 + i] * d[4] + e[8 + i] * d[5];
      }
      ((a[o + 3] = a[o + 7] = a[o + 11] = 0), (a[o + 15] = 1));
    }
    return !0;
  }
  addInst(
    'puff',
    new InstancedMesh(
      weld(new IcosahedronGeometry(0.08, 1)),
      new MeshLambertMaterial({ color: 16777215, transparent: !0, opacity: 0.8, depthWrite: !1 }),
      500,
    ),
  ).setColorAt(0, new Color());
  function putPuff(u, R, T, E, b) {
    put('puff', u, R, T, 0, 0, 0, E) && inst.puff.setColorAt(instN.puff - 1, tmpC.set(b));
  }
  function putSpark(u, R, T, E, b) {
    put('spark', u, R, T, 0.5, 0.3, 0, E) && inst.spark.setColorAt(instN.spark - 1, tmpC.set(b));
  }
  let grassTex = canvasTex(512, 512, (u, R, T) => {
    ((u.fillStyle = '#7fbf58'), u.fillRect(0, 0, R, T));
    for (let b = 0; b < 40; b++) {
      let v = Math.random() * R,
        L = Math.random() * T,
        N = 30 + Math.random() * 70,
        U = u.createRadialGradient(v, L, 0, v, L, N),
        B = Math.random() < 0.5 ? '96,160,64' : '160,210,110';
      (U.addColorStop(0, `rgba(${B},0.4)`), U.addColorStop(1, `rgba(${B},0)`));
      for (let J of [-R, 0, R]) for (let tt of [-T, 0, T]) ((u.fillStyle = U), u.fillRect(v - N + J, L - N + tt, N * 2, N * 2));
    }
    let E = ['#6aa846', '#8fcf62', '#a7dc7c', '#5d9a3e', '#9bd36e', '#78b850'];
    u.lineCap = 'round';
    for (let b = 0; b < 14e3; b++) {
      let v = Math.random() * R,
        L = Math.random() * T,
        N = 3 + Math.random() * 6,
        U = -Math.PI / 2 + (Math.random() - 0.5) * 0.9;
      ((u.strokeStyle = E[Math.floor(Math.random() * E.length)]),
        (u.lineWidth = 1 + Math.random()),
        u.beginPath(),
        u.moveTo(v, L),
        u.lineTo(v + Math.cos(U) * N, L + Math.sin(U) * N),
        u.stroke());
    }
    for (let b = 0; b < 60; b++)
      ((u.fillStyle = Math.random() < 0.6 ? '#fffbe8' : '#ffe36b'),
        u.beginPath(),
        u.arc(Math.random() * R, Math.random() * T, 1.6, 0, 7),
        u.fill());
  });
  grassTex.wrapS = grassTex.wrapT = RepeatWrapping;
  let SAND_N = 512,
    sandH = new Float32Array(SAND_N * SAND_N),
    sandTex = canvasTex(SAND_N, SAND_N, (u, R, T) => {
      let E = (() => {
        let B = 98765;
        return () => ((B = (B * 16807) % 2147483647), B / 2147483647);
      })();
      ((u.fillStyle = '#e8c98e'), u.fillRect(0, 0, R, T));
      for (let B = 0; B < 70; B++) {
        let J = E() * R,
          tt = E() * T,
          et = 30 + E() * 90,
          _t = u.createRadialGradient(J, tt, 0, J, tt, et),
          lt = E() < 0.5 ? '214,180,120' : '246,222,170';
        (_t.addColorStop(0, `rgba(${lt},0.35)`), _t.addColorStop(1, `rgba(${lt},0)`));
        for (let k of [-R, 0, R])
          for (let X of [-T, 0, T])
            (u.save(), u.translate(k, X), (u.fillStyle = _t), u.fillRect(J - et, tt - et, et * 2, et * 2), u.restore());
      }
      for (let B = 0; B < T; B++)
        for (let J = 0; J < R; J++) {
          let tt = (J / R) * Math.PI * 2,
            et = (B / T) * Math.PI * 2;
          sandH[B * R + J] =
            0.5 + 0.22 * Math.sin(et * 14 + Math.sin(tt * 3) * 1.6 + Math.sin(tt * 2 + et) * 0.8) + 0.08 * Math.sin(tt * 9 + et * 5);
        }
      let b = u.getImageData(0, 0, R, T),
        v = b.data;
      for (let B = 0; B < R * T; B++) {
        let J = (sandH[B] - 0.5) * 26;
        ((v[B * 4] += J), (v[B * 4 + 1] += J * 0.9), (v[B * 4 + 2] += J * 0.7));
      }
      u.putImageData(b, 0, 0);
      let L = ['#d9b475', '#f6dfab', '#c49a5c', '#fff2d2', '#b98d55', '#e2c48a'];
      for (let B = 0; B < 9e3; B++)
        ((u.fillStyle = L[Math.floor(E() * L.length)]),
          (u.globalAlpha = 0.35 + E() * 0.5),
          u.fillRect(E() * R, E() * T, 1 + E() * 1.6, 1 + E() * 1.6));
      u.globalAlpha = 1;
      let N = (B, J, tt, et) => {
          for (let _t = -tt; _t <= tt; _t++)
            for (let lt = -tt; lt <= tt; lt++) {
              let k = 1 - (lt * lt + _t * _t) / (tt * tt);
              if (k <= 0) continue;
              let X = (((Math.round(B) + lt) % R) + R) % R,
                ct = (((Math.round(J) + _t) % T) + T) % T;
              sandH[ct * R + X] = Math.max(sandH[ct * R + X], 0.6 + et * Math.sqrt(k));
            }
        },
        U = ['#9c8f80', '#b5a895', '#7d7265', '#c9bba4', '#8a8178'];
      for (let B = 0; B < 34; B++) {
        let J = E() * R,
          tt = E() * T,
          et = 2 + E() * 4,
          _t = E() * 3;
        (u.save(),
          u.translate(J, tt),
          u.rotate(_t),
          (u.fillStyle = 'rgba(90,60,30,0.28)'),
          u.beginPath(),
          u.ellipse(1.5, 1.8, et * 1.25, et * 0.95, 0, 0, 7),
          u.fill(),
          (u.fillStyle = U[Math.floor(E() * U.length)]),
          u.beginPath(),
          u.ellipse(0, 0, et * 1.25, et * 0.9, 0, 0, 7),
          u.fill(),
          (u.fillStyle = 'rgba(255,255,255,0.35)'),
          u.beginPath(),
          u.ellipse(-et * 0.35, -et * 0.3, et * 0.45, et * 0.3, 0, 0, 7),
          u.fill(),
          u.restore(),
          N(J, tt, Math.ceil(et * 1.2), 0.4));
      }
      for (let B = 0; B < 30; B++) {
        let J = E() * R,
          tt = E() * T,
          et = 2 + E() * 3;
        ((u.fillStyle = E() < 0.5 ? '#fff6ea' : '#f4d6c6'),
          u.beginPath(),
          u.moveTo(J, tt),
          u.arc(J, tt, et * 1.4, E() * 3, E() * 3 + 1.6),
          u.closePath(),
          u.fill(),
          N(J, tt, Math.ceil(et), 0.2));
      }
    });
  sandTex.wrapS = sandTex.wrapT = RepeatWrapping;
  let sandBump = (() => {
      let u = SAND_N,
        R = document.createElement('canvas');
      R.width = R.height = u;
      let T = R.getContext('2d'),
        E = T.createImageData(u, u);
      for (let v = 0; v < u * u; v++) {
        let L = Math.max(0, Math.min(255, sandH[v] * 255));
        ((E.data[v * 4] = E.data[v * 4 + 1] = E.data[v * 4 + 2] = L), (E.data[v * 4 + 3] = 255));
      }
      T.putImageData(E, 0, 0);
      let b = new CanvasTexture(R);
      return ((b.wrapS = b.wrapT = RepeatWrapping), (b.anisotropy = 4), b);
    })(),
    // nhiễu ngẫu nhiên làm sẵn thành ảnh, rẻ hơn nhiều so với tính sin cho từng điểm ảnh
    noiseTex = (() => {
      let a = new Uint8Array(256 * 256),
        q = 24680;
      for (let i = 0; i < a.length; i++) ((q = (q * 16807) % 2147483647), (a[i] = q >> 8));
      let x = new DataTexture(a, 256, 256, RedFormat);
      return ((x.wrapS = x.wrapT = RepeatWrapping), (x.magFilter = x.minFilter = LinearFilter), (x.needsUpdate = !0), x);
    })(),
    groundU = { uWet: { value: WORLD.shore }, uNoise: { value: noiseTex } };
  function groundMat(u, R, T, E, b = 1.2) {
    let v = new MeshStandardMaterial({ map: u, bumpMap: R || null, bumpScale: b, roughness: 1 });
    return (
      (v.onBeforeCompile = (L) => {
        ((L.uniforms.uWet = groundU.uWet),
          (L.uniforms.uNoise = groundU.uNoise),
          (L.vertexShader =
            `varying vec3 vGW;
` +
            L.vertexShader.replace(
              '#include <uv_vertex>',
              `#include <uv_vertex>
        vec3 gw = (modelMatrix * vec4(position, 1.0)).xyz; vGW = gw;
        #ifdef USE_MAP
        vMapUv = gw.xz * ${T.toFixed(4)};
        #endif
        #ifdef USE_BUMPMAP
        vBumpMapUv = gw.xz * ${T.toFixed(4)};
        #endif`,
            )),
          (L.fragmentShader =
            `varying vec3 vGW;
uniform float uWet;
uniform sampler2D uNoise;
float gN(vec2 p){ vec2 i=floor(p), f=fract(p); return texture2D(uNoise, (i + f*f*(3.0-2.0*f) + 0.5) / 256.0).r; }
` +
            L.fragmentShader
              .replace(
                '#include <map_fragment>',
                `#include <map_fragment>
        float gv = gN(vGW.xz * 0.35) * 0.6 + gN(vGW.xz * 1.1) * 0.4;
        diffuseColor.rgb *= 0.9 + 0.17 * gv;
        ${E ? 'float wetK = smoothstep(uWet + 1.4, uWet - 0.05, vGW.z + (gN(vGW.xz * 2.0) - 0.5) * 0.4); diffuseColor.rgb *= mix(1.0, 0.7, wetK);' : ''}`,
              )
              .replace(
                '#include <roughnessmap_fragment>',
                `#include <roughnessmap_fragment>
        ${E ? 'roughnessFactor = mix(roughnessFactor, 0.35, wetK);' : ''}`,
              )));
      }),
      v
    );
  }
  let sandMat = groundMat(sandTex, sandBump, 0.25, !0, 1.4),
    // cỏ chỉ trải từ mép nước trở vào, phần dưới biển không ai thấy
    grassTop = WORLD.shore - 0.6,
    grass = mesh(
      new PlaneGeometry(90, 55 - grassTop),
      groundMat(grassTex, null, 0.33, !1),
      WORLD.w / 2,
      -0.02,
      (55 + grassTop) / 2,
      !1,
      !0,
    );
  (theme === 1 && grass.material.color.set(11055738), (grass.rotation.x = -Math.PI / 2), scene.add(grass));
  let beachStrip = mesh(new PlaneGeometry(90, 0.9), sandMat, WORLD.w / 2, -0.005, WORLD.shore + 0.15, !1, !0);
  ((beachStrip.rotation.x = -Math.PI / 2), scene.add(beachStrip));
  // nền vẽ sau cùng để chỗ đã có vật che thì khỏi tô
  ((beachStrip.renderOrder = 5), (grass.renderOrder = 6));
  let waterU = {
      uT: { value: 0 },
      uShore: { value: WORLD.shore - 0.25 },
      uSun: { value: new Vector3(-0.4, 0.8, 0.45).normalize() },
      uCam: { value: new Vector3() },
      uTint: { value: new Vector3(...(theme === 1 ? [0.2, 0.33, 0.24] : [0.02, 0.06, 0.14])) },
      uMix: { value: theme === 1 ? 0.42 : isNight ? 0.62 : 0 },
    },
    water = new Mesh(
      new PlaneGeometry(90, 40, 1, 1),
      new ShaderMaterial({
        uniforms: waterU,
        transparent: !0,
        vertexShader:
          'varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
        fragmentShader: `
      uniform float uT; uniform float uShore; uniform vec3 uSun; uniform vec3 uCam; uniform vec3 uTint; uniform float uMix; varying vec3 vW;
      void main(){
        vec2 p = vW.xz;
        float d = uShore - p.y;               // khoảng cách ra biển
        // độ dốc mặt sóng tính thẳng bằng đạo hàm
        float w1 = 0.65*cos(p.x*1.3+uT*1.1), w2 = cos(p.y*1.9-uT*1.4+p.x*0.4), w3 = 0.465*cos((p.x+p.y)*3.1+uT*2.2), w4 = cos((p.x*2.7-p.y*1.7)-uT*1.7);
        vec2 g = vec2(w1 + 0.14*w2 + w3 + 0.324*w4, 0.665*w2 + w3 - 0.204*w4) * 0.168;
        vec3 n = normalize(vec3(-g.x, 1.0, -g.y));
        vec3 deep = vec3(0.01,0.20,0.42), mid = vec3(0.02,0.45,0.66), shallow = vec3(0.20,0.78,0.80);
        vec3 col = mix(shallow, mid, smoothstep(0.0, 2.5, d));
        col = mix(col, deep, smoothstep(2.5, 14.0, d));
        vec3 v = normalize(uCam - vW);
        float fres = pow(1.0 - max(dot(n, v), 0.0), 3.0);
        col = mix(col, vec3(0.6,0.85,1.0), fres*0.35);
        vec3 hv = normalize(uSun + v);
        float spec = pow(max(dot(n, hv), 0.0), 120.0);
        col += vec3(1.0,0.97,0.9) * spec * 0.9;
        col *= 0.92 + 0.08*dot(n, uSun);
        // bọt sóng ở bờ
        float wave = sin(p.x*0.9 + uT*1.2)*0.12 + sin(p.x*2.3 - uT*0.7)*0.06;
        float foamLine = smoothstep(0.42, 0.0, abs(d - 0.25 - wave - (sin(uT*0.9)*0.5+0.5)*0.35));
        float foamEdge = smoothstep(0.35, 0.0, d - wave*0.5);
        col = mix(col, vec3(1.0), clamp(foamLine*0.85 + foamEdge, 0.0, 1.0));
        // vân sáng dưới đáy nước nông
        float sh = 1.0 - smoothstep(0.2, 4.0, d);
        vec2 q = p*1.7;
        float c1 = sin(q.x*2.1+uT*1.3+sin(q.y*1.7+uT*0.8)*1.6)*sin(q.y*2.4-uT*1.1+sin(q.x*1.3-uT*0.6)*1.6);
        col += vec3(0.75,1.0,0.95)*pow(abs(c1),4.0)*0.2*sh*(1.0-foamEdge);
        // gợn sáng lấp lánh xa bờ, mềm theo sóng
        float glint = pow(max(dot(reflect(-uSun, n), v), 0.0), 36.0);
        col += vec3(1.0,0.95,0.82)*glint*0.3*smoothstep(1.5,7.0,d);
        // vệt bọt mờ trôi ngoài xa
        float fp = sin(p.x*0.7+uT*0.3+sin(p.y*0.9)*2.0)*sin(p.y*1.1-uT*0.25);
        col = mix(col, vec3(0.85,0.95,1.0), smoothstep(0.82,0.98,fp)*0.18*smoothstep(2.0,5.0,d));

        col = mix(col, uTint + col * 0.25, uMix);
        float a = smoothstep(-0.05, 0.12, d);
        gl_FragColor = vec4(col, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
      }),
    );
  ((water.rotation.x = -Math.PI / 2), water.position.set(WORLD.w / 2, 0.02, WORLD.shore - 20.3), scene.add(water));
  let SKIN = 15843965,
    capsule = (u, R) => new CapsuleGeometry(u, R, 4, 10),
    hex = (u) => '#' + new Color(u).getHexString();
  let matPerson = new MeshStandardMaterial({ vertexColors: !0, roughness: 0.62 });
  matPerson.onBeforeCompile = (u) => {
    u.fragmentShader = u.fragmentShader.replace(
      '#include <opaque_fragment>',
      `float rimF = pow(1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0), 3.0);
 outgoingLight += vec3(1.0, 0.93, 0.8) * rimF * 0.32;
#include <opaque_fragment>`,
    );
  };
  let BONES = ['hip', 'spine', 'head', 'face', 'shL', 'elL', 'shR', 'elR', 'thL', 'knL', 'thR', 'knR'],
    BONE_PARENT = {
      hip: null,
      spine: 'hip',
      head: 'spine',
      face: 'head',
      shL: 'spine',
      elL: 'shL',
      shR: 'spine',
      elR: 'shR',
      thL: 'hip',
      knL: 'thL',
      thR: 'hip',
      knR: 'thR',
    },
    BONE_AT = {
      hip: [0, 0.4, 0],
      spine: [0, 0.46, 0],
      head: [0, 0.78, 0],
      face: [0, 0.945, 0.16],
      shL: [-0.2, 0.68, 0],
      elL: [-0.2, 0.545, 0],
      shR: [0.2, 0.68, 0],
      elR: [0.2, 0.545, 0],
      thL: [-0.08, 0.38, 0],
      knL: [-0.08, 0.225, 0],
      thR: [0.08, 0.38, 0],
      knR: [0.08, 0.225, 0],
    };
  function personGeo(u, R, T) {
    detail = T.hero ? 0.85 : 0.68;
    let E = [],
      b = (ut, kt, Q) => E.push([ut, kt, Q]),
      v = (ut, kt, Q) => E.push([ut, kt, Q, null, !0]),
      L = !!T.fisher,
      N = new Color(u),
      U = new Color(R),
      B = new Color(L ? 13011544 : SKIN),
      J = new Color(T.hair || 3811100),
      tt = N.clone().multiplyScalar(0.78),
      et = U.clone().lerp(new Color(16777215), 0.25),
      _t = B.clone().multiplyScalar(0.9),
      lt = (ut, kt, Q, Et = 14) => new CylinderGeometry(ut, kt, Q, seg(Et, 5)),
      k = (ut, kt, Q, Et, Kt) => {
        let _e = new CapsuleGeometry(ut, kt, seg(3, 2), seg(10, 6));
        return (_e.translate(Q, Et, Kt), _e);
      },
      X = (ut, kt, Q, Et, Kt, _e, Pe, nn = 10, pe = 7) => blob(ut, kt, Q, Et, Kt, _e, Pe, nn, pe);
    if ((v(X(0.148, 1, 0.62, 0.86, 0, 0.405, 0, 14, 8), U, 'hip'), T.hero)) {
      let ut = new Color();
      (E.push([
        lathe(
          [
            [0.001, 0.37],
            [0.15, 0.375],
            [0.168, 0.42],
            [0.163, 0.52],
            [0.155, 0.6],
            [0.14, 0.67],
            [0.1, 0.73],
            [0.05, 0.755],
            [0.001, 0.76],
          ],
          28,
        ),
        null,
        'spine',
        (kt, Q, Et) => {
          let Kt = Math.atan2(kt, Et);
          return (
            ut.copy(N).multiplyScalar(0.8 + 0.22 * Math.min(1, Math.max(0, (Q - 0.38) / 0.3))),
            Q < 0.5 && Math.sin(Kt * 7 + Q * 20) > 0.75 && ut.multiplyScalar(0.9),
            Math.abs(Kt) > 2.2 && ut.multiplyScalar(0.93),
            ut
          );
        },
        !0,
      ]),
        b(new BoxGeometry(0.008, 0.33, 0.006).translate(0, 0.565, 0.163), tt.clone().multiplyScalar(0.85), 'spine'));
      for (let kt of [-1, 1])
        (b(new BoxGeometry(0.068, 0.06, 0.012).translate(kt * 0.078, 0.452, 0.162), tt, 'spine'),
          b(new BoxGeometry(0.072, 0.012, 0.016).translate(kt * 0.078, 0.483, 0.163), tt.clone().multiplyScalar(0.85), 'spine'));
      b(lt(0.064, 0.07, 0.035, 14).translate(0, 0.76, 0.005), tt, 'spine');
    } else
      v(
        lathe(
          [
            [0.001, 0.37],
            [0.15, 0.375],
            [0.168, 0.42],
            [0.163, 0.52],
            [0.155, 0.6],
            [0.14, 0.67],
            [0.1, 0.73],
            [0.05, 0.755],
            [0.001, 0.76],
          ],
          16,
        ),
        N,
        'spine',
      );
    b(xform(torus(0.06, 0.018, 6, 16), (ut) => ut.makeRotationX(Math.PI / 2)).translate(0, 0.748, 0.005), tt, 'spine');
    for (let ut of [0.66, 0.57, 0.48]) b(X(0.013, 1, 1, 0.6, 0, ut, ut > 0.6 ? 0.148 : 0.162, 8, 6), tt, 'spine');
    if ((b(xform(torus(0.165, 0.012, 4, 18), (ut) => ut.makeRotationX(Math.PI / 2)).translate(0, 0.385, 0), tt, 'spine'), L)) {
      let ut = new Color('#1d2a3a'),
        kt = new Color('#ece6d8'),
        Q = (Pe, nn, pe) => ((Math.floor((Math.atan2(pe, Pe) + 4) * 6) + Math.floor(nn * 70)) % 2 ? ut : kt);
      (E.push([
        xform(torus(0.068, 0.026, 8, 32), (Pe) => Pe.makeRotationX(Math.PI / 2)).translate(0, 0.752, 0.008),
        null,
        'spine',
        Q,
        !1,
        !0,
      ]),
        E.push([
          xform(new BoxGeometry(0.06, 0.15, 0.016, 5, 12, 1), (Pe) =>
            Pe.compose(new Vector3(-0.045, 0.675, 0.158), new Quaternion().setFromEuler(new Euler(-0.18, 0, 0.12)), new Vector3(1, 1, 1)),
          ),
          null,
          'spine',
          (Pe, nn) => ((Math.floor(Pe * 80 + 10) + Math.floor(nn * 80)) % 2 ? ut : kt),
          !1,
          !0,
        ]),
        b(xform(torus(0.163, 0.011, 4, 20), (Pe) => Pe.makeRotationX(Math.PI / 2)).translate(0, 0.41, 0), new Color('#9a7a48'), 'spine'));
      let Et = new Color('#e2c27a'),
        Kt = new Color('#9c7434'),
        _e = lathe(
          [
            [0.001, 0],
            [0.055, 0.004],
            [0.075, 0.04],
            [0.07, 0.095],
            [0.05, 0.125],
            [0.062, 0.15],
            [0.058, 0.158],
          ],
          16,
        );
      (_e.translate(-0.225, 0.2, 0.03),
        E.push([
          _e,
          null,
          'hip',
          (Pe, nn, pe) => ((Math.floor(nn * 70) + Math.floor((Math.atan2(pe - 0.03, Pe + 0.225) + 4) * 5)) % 2 ? Et : Kt),
          !1,
          !0,
        ]),
        b(lt(0.006, 0.006, 0.12, 4).rotateZ(-0.6).translate(-0.19, 0.41, 0.03), new Color('#6b4a2a'), 'hip'));
    }
    if (T.apron) {
      let ut = new CylinderGeometry(0.172, 0.178, 0.25, 18, 1, !0, -0.9, 1.8);
      (ut.translate(0, 0.5, 0),
        b(ut, new Color(T.apron), 'spine'),
        b(lt(0.006, 0.006, 0.2, 5).rotateZ(0.5).translate(-0.05, 0.69, 0.11), new Color(T.apron), 'spine'),
        b(lt(0.006, 0.006, 0.2, 5).rotateZ(-0.5).translate(0.05, 0.69, 0.11), new Color(T.apron), 'spine'));
    }
    (b(lt(0.045, 0.05, 0.08, 10).translate(0, 0.78, 0), _t, 'head'), v(X(0.185, 1, 0.95, 0.95, 0, 0.95, 0, 20, 14), B, 'head'));
    for (let ut of [-1, 1]) b(X(0.038, 0.6, 1, 0.8, ut * 0.178, 0.935, -0.005, 8, 6), B, 'head');
    let ct = new SphereGeometry(0.193, 14, 10, Math.PI - 0.15, Math.PI + 0.3, 0, 2);
    (ct.scale(1, 0.96, 0.96), ct.translate(0, 0.952, -0.004), b(ct, J, 'head'));
    let vt = new SphereGeometry(0.194, 18, 5, 0, Math.PI * 2, 0, 0.98);
    (vt.scale(1, 0.96, 0.97), vt.translate(0, 0.953, 0), b(vt, J, 'head'));
    for (let [ut, kt] of [
      [-0.07, 0.5],
      [0, 0],
      [0.07, -0.5],
    ])
      b(X(0.06, 1.1, 0.45, 0.5, ut, 1.07, 0.135, 8, 6).rotateZ(0), J, 'head');
    if (L) {
      (b(X(0.024, 0.9, 1.15, 1, 0, 0.913, 0.176, 8, 6), _t, 'head'),
        b(X(0.072, 1.3, 0.75, 0.6, 0, 0.858, 0.112, 10, 7), B.clone().lerp(J, 0.3), 'head'));
      for (let ut of [-1, 1])
        b(X(0.026, 1.5, 0.55, 0.65, ut * 0.028, 0.881, 0.168, 8, 6), J.clone().lerp(new Color(16777215), 0.15), 'head');
      b(X(0.02, 1.3, 0.3, 0.4, 0, 0.861, 0.165, 8, 5), new Color(5909024), 'head');
      for (let ut of [-1, 1])
        (b(X(0.023, 1.25, 0.72, 0.45, ut * 0.064, 0.948, 0.161, 10, 7), new Color(15986406), 'face'),
          b(X(0.014, 1, 1, 0.5, ut * 0.062, 0.947, 0.171, 8, 6), new Color(2825234), 'face'),
          b(X(0.0045, 1, 1, 0.6, ut * 0.062 + 0.005, 0.953, 0.177, 5, 4), new Color(16777215), 'face'),
          b(
            k(0.01, 0.04, 0, 0, 0)
              .rotateZ(Math.PI / 2 - ut * 0.12)
              .translate(ut * 0.066, 0.984, 0.164),
            J,
            'head',
          ),
          b(X(0.02, 1.2, 0.5, 0.5, ut * 0.064, 0.93, 0.163, 8, 5), _t, 'head'));
    } else {
      (b(X(0.017, 1, 0.85, 1, 0, 0.918, 0.18, 8, 6), _t, 'head'),
        b(
          xform(torus(0.026, 0.0075, 6, 12, Math.PI), (ut) => ut.makeRotationZ(Math.PI)).translate(0, 0.888, 0.168),
          new Color(8006178),
          'head',
        ));
      for (let ut of [-1, 1])
        (b(X(0.03, 1.3, 0.7, 0.35, ut * 0.108, 0.902, 0.142, 8, 6), new Color(15899272), 'head'),
          b(
            k(0.006, 0.026, 0, 0, 0)
              .rotateZ(Math.PI / 2 + ut * 0.15)
              .translate(ut * 0.066, 0.995, 0.164),
            J.clone().lerp(B, 0.25),
            'head',
          ),
          b(X(0.031, 0.82, 1.15, 0.6, ut * 0.066, 0.942, 0.163, 10, 8), new Color(1905680), 'face'),
          b(X(0.0095, 1, 1, 0.6, ut * 0.066 + 0.011, 0.957, 0.18, 6, 5), new Color(16777215), 'face'));
    }
    let Vt = new Color(T.hat || 15983014);
    if (T.hero) {
      let kt = new ConeGeometry(0.345, 0.215, 64, 16, !0);
      kt.translate(0, 1.1575, 0);
      let Q = Vt.clone(),
        Et = Vt.clone().lerp(new Color('#c9a866'), 0.45),
        Kt = new Color(),
        _e = (pe, Ve, fn) => {
          let Sn = Math.atan2(fn, pe),
            ds = (1.265 - Ve) / 0.215,
            pn = Math.floor(ds * 16),
            _n = Math.floor(((Sn + Math.PI) / (Math.PI * 2)) * 64);
          return (
            Kt.copy(pn % 2 ? Et : Q).lerp(Q, 0.35),
            _n % 4 === 0 && Kt.multiplyScalar(0.8),
            Kt.multiplyScalar(0.94 + hash3(_n, pn, 1) * 0.12),
            ds < 0.12 && Kt.multiplyScalar(0.92),
            Kt
          );
        };
      (E.push([kt, null, 'head', _e, !0, !0]),
        b(X(0.014, 1, 1, 1, 0, 1.262, 0, 8, 6), Et.clone().multiplyScalar(0.85), 'head'),
        b(
          xform(torus(0.345, 0.015, 6, 48), (pe) => pe.makeRotationX(Math.PI / 2)).translate(0, 1.05, 0),
          Et.clone().multiplyScalar(0.8),
          'head',
        ),
        b(
          xform(torus(0.29, 0.006, 4, 40), (pe) => pe.makeRotationX(Math.PI / 2)).translate(0, 1.082, 0),
          Et.clone().multiplyScalar(0.78),
          'head',
        ));
      for (let pe = 0; pe < 28; pe++) {
        let Ve = (pe / 28) * Math.PI * 2;
        b(X(0.006, 1, 1.6, 1, Math.cos(Ve) * 0.346, 1.062, Math.sin(Ve) * 0.346, 5, 4), new Color('#7a5a30'), 'head');
      }
      let Pe = new Color(T.strap || 4891608),
        nn = new TubeGeometry(
          new CatmullRomCurve3([
            new Vector3(-0.19, 1.05, 0),
            new Vector3(-0.19, 0.95, 0.05),
            new Vector3(-0.11, 0.86, 0.12),
            new Vector3(0, 0.835, 0.15),
            new Vector3(0.11, 0.86, 0.12),
            new Vector3(0.19, 0.95, 0.05),
            new Vector3(0.19, 1.05, 0),
          ]),
          20,
          0.009,
          5,
          !1,
        );
      b(nn, Pe, 'head');
      for (let pe of [-1, 1]) b(X(0.016, 1, 1, 0.6, pe * 0.19, 1.05, 0, 6, 5), Pe.clone().multiplyScalar(0.8), 'head');
    } else {
      let ut = new ConeGeometry(0.34, 0.21, 28, 3, !0);
      ut.translate(0, 1.155, 0);
      let kt = (Q, Et, Kt) => {
        let _e = Math.atan2(Kt, Q),
          Pe = Math.floor((1.26 - Et) * 42) % 2,
          nn = Math.abs(Math.sin(_e * 12)) > 0.93;
        return Vt.clone().multiplyScalar(nn ? 0.84 : Pe ? 0.94 : 1.04);
      };
      (E.push([ut, null, 'head', kt, !0]),
        b(
          xform(torus(0.34, 0.009, 4, 28), (Q) => Q.makeRotationX(Math.PI / 2)).translate(0, 1.05, 0),
          Vt.clone().multiplyScalar(0.86),
          'head',
        ));
    }
    for (let [ut, kt, Q] of [
      [-1, 'shL', 'elL'],
      [1, 'shR', 'elR'],
    ])
      (v(X(0.066, 1, 1, 1, ut * 0.2, 0.675, 0, 10, 7), N, kt),
        v(k(0.058, 0.08, ut * 0.2, 0.61, 0), N, kt),
        v(k(0.045, 0.06, ut * 0.2, 0.47, 0), B, Q),
        v(X(0.052, 1, 1.05, 0.9, ut * 0.2, 0.39, 0.005, 10, 7), B, Q),
        L
          ? (b(
              xform(torus(0.056, 0.02, 5, 12), (Et) => Et.makeRotationX(Math.PI / 2)).translate(ut * 0.2, 0.552, 0),
              N.clone().lerp(new Color(16777215), 0.12),
              Q,
            ),
            b(
              k(0.017, 0.03, 0, 0, 0)
                .rotateX(0.9)
                .rotateZ(ut * 0.5)
                .translate(ut * 0.172, 0.405, 0.036),
              B,
              Q,
            ))
          : T.hero
            ? (b(
                xform(torus(0.056, 0.018, 6, 14), (Et) => Et.makeRotationX(Math.PI / 2)).translate(ut * 0.2, 0.548, 0),
                N.clone().lerp(new Color(16777215), 0.1),
                Q,
              ),
              b(
                k(0.016, 0.028, 0, 0, 0)
                  .rotateX(0.9)
                  .rotateZ(ut * 0.5)
                  .translate(ut * 0.172, 0.405, 0.036),
                B,
                Q,
              ))
            : b(xform(torus(0.055, 0.012, 4, 10), (Et) => Et.makeRotationX(Math.PI / 2)).translate(ut * 0.2, 0.545, 0), tt, Q));
    for (let [ut, kt, Q] of [
      [-1, 'thL', 'knL'],
      [1, 'thR', 'knR'],
    ])
      if ((v(k(0.07, 0.09, ut * 0.08, 0.3, 0), U, kt), L))
        (b(xform(torus(0.064, 0.022, 5, 12), (Et) => Et.makeRotationX(Math.PI / 2)).translate(ut * 0.08, 0.205, 0), et, Q),
          b(k(0.045, 0.08, ut * 0.08, 0.13, 0), B, Q),
          b(X(0.048, 1, 0.5, 1.6, ut * 0.08, 0.034, 0.035, 10, 6), B, Q),
          b(
            lt(0.056, 0.056, 0.016, 12)
              .scale(1, 1, 1.65)
              .translate(ut * 0.08, 0.008, 0.035),
            new Color('#4a3020'),
            Q,
          ),
          b(
            xform(torus(0.04, 0.008, 4, 10, Math.PI), (Et) => Et.makeRotationY(Math.PI / 2)).translate(ut * 0.08, 0.02, 0.06),
            new Color('#2f6fb6'),
            Q,
          ));
      else if (T.hero) {
        (v(k(0.06, 0.06, ut * 0.08, 0.15, 0), U, Q),
          b(xform(torus(0.06, 0.017, 5, 12), (Et) => Et.makeRotationX(Math.PI / 2)).translate(ut * 0.08, 0.1, 0), et, Q),
          b(k(0.04, 0.03, ut * 0.08, 0.07, 0), B, Q),
          b(X(0.05, 1, 0.48, 1.65, ut * 0.08, 0.032, 0.035, 12, 7), B, Q));
        for (let Et of [0.1, 0.112]);
        (b(
          lt(0.058, 0.058, 0.02, 14)
            .scale(1, 1, 1.7)
            .translate(ut * 0.08, 0.009, 0.035),
          new Color('#3b2a20'),
          Q,
        ),
          b(
            lt(0.056, 0.056, 0.006, 14)
              .scale(1, 1, 1.68)
              .translate(ut * 0.08, 0.021, 0.035),
            new Color('#e9dcc4'),
            Q,
          ),
          b(
            xform(torus(0.046, 0.009, 4, 12, Math.PI), (Et) => Et.makeRotationY(Math.PI / 2)).translate(ut * 0.08, 0.025, 0.05),
            new Color('#f2c14e'),
            Q,
          ),
          b(X(0.008, 1, 1, 1, ut * 0.08, 0.05, 0.095, 5, 4), new Color('#f2c14e'), Q));
      } else
        (v(k(0.06, 0.06, ut * 0.08, 0.15, 0), U, Q),
          b(xform(torus(0.058, 0.014, 4, 10), (Et) => Et.makeRotationX(Math.PI / 2)).translate(ut * 0.08, 0.1, 0), et, Q),
          v(X(0.064, 1, 0.58, 1.45, ut * 0.08, 0.05, 0.03, 12, 7), new Color(T.shoe || 3877408), Q),
          b(
            lt(0.062, 0.062, 0.018, 14)
              .scale(1, 1, 1.42)
              .translate(ut * 0.08, 0.012, 0.03),
            new Color(15326404),
            Q,
          ));
    let Wt = BONE_AT,
      Pt = 0.155;
    if (L) {
      let ut = (Q) => (Q < 0.4 ? Q * 1.28 : Q < 0.78 ? 0.512 + (Q - 0.4) * 1.12 : 0.9376 + (Q - 0.78) * 0.86),
        kt = (Q) => (Q < 0.4 ? 1.28 : Q < 0.78 ? 1.12 : 0.86);
      for (let Q of E) {
        let Et = Q[2] === 'head' || Q[2] === 'face',
          Kt = Et ? 0.86 : 1,
          _e = Q[0].index ? Q[0].toNonIndexed() : Q[0].clone();
        _e.attributes.normal || _e.computeVertexNormals();
        let Pe = _e.attributes.position,
          nn = _e.attributes.normal,
          pe = new Vector3();
        for (let Ve = 0; Ve < Pe.count; Ve++) {
          let fn = Pe.getY(Ve),
            Sn = kt(fn);
          (Pe.setXYZ(Ve, Pe.getX(Ve) * Kt, ut(fn), Pe.getZ(Ve) * Kt),
            pe.set(nn.getX(Ve) / Kt, nn.getY(Ve) / Sn, nn.getZ(Ve) / Kt).normalize(),
            nn.setXYZ(Ve, pe.x, pe.y, pe.z));
        }
        Q[0] = _e;
      }
      Wt = {};
      for (let Q in BONE_AT) {
        let [Et, Kt, _e] = BONE_AT[Q],
          Pe = Q === 'face' ? 0.86 : 1;
        Wt[Q] = [Et * Pe, ut(Kt), _e * Pe];
      }
      Pt = ut(0.545) - ut(0.39);
    }
    let $t = (ut) => {
        let kt = [],
          Q = [],
          Et = [],
          Kt = [],
          _e = [],
          Pe = new Color();
        for (let [pe, Ve, fn, Sn, , ds] of ut) {
          let pn = pe.index ? pe.toNonIndexed() : pe;
          pn.attributes.normal || pn.computeVertexNormals();
          let _n = pn.attributes.position,
            Bc = pn.attributes.normal,
            rp = BONES.indexOf(fn);
          for (let Xn = 0; Xn < _n.count; Xn++) {
            if ((kt.push(_n.getX(Xn), _n.getY(Xn), _n.getZ(Xn)), Q.push(Bc.getX(Xn), Bc.getY(Xn), Bc.getZ(Xn)), Sn && ds)) {
              let Di = Xn - (Xn % 3);
              Pe.copy(
                Sn(
                  (_n.getX(Di) + _n.getX(Di + 1) + _n.getX(Di + 2)) / 3,
                  (_n.getY(Di) + _n.getY(Di + 1) + _n.getY(Di + 2)) / 3,
                  (_n.getZ(Di) + _n.getZ(Di + 1) + _n.getZ(Di + 2)) / 3,
                ),
              );
            } else Sn ? Pe.copy(Sn(_n.getX(Xn), _n.getY(Xn), _n.getZ(Xn))) : Pe.copy(Ve);
            (Et.push(Pe.r, Pe.g, Pe.b), Kt.push(rp, 0, 0, 0), _e.push(1, 0, 0, 0));
          }
        }
        let nn = new BufferGeometry();
        return (
          nn.setAttribute('position', new Float32BufferAttribute(kt, 3)),
          nn.setAttribute('normal', new Float32BufferAttribute(Q, 3)),
          nn.setAttribute('color', new Float32BufferAttribute(Et, 3)),
          nn.setAttribute('skinIndex', new Uint16BufferAttribute(Kt, 4)),
          nn.setAttribute('skinWeight', new Float32BufferAttribute(_e, 4)),
          nn
        );
      },
      ge = weld($t(E));
    detail = 1;
    return ((ge.userData.boneAt = Wt), (ge.userData.handY = Pt), T.outline && (ge.userData.ol = $t(E.filter((ut) => ut[4]))), ge);
  }
  let blobTex = canvasTex(128, 128, (u) => {
      let R = u.createRadialGradient(64, 64, 4, 64, 64, 62);
      (R.addColorStop(0, 'rgba(0,0,0,1)'),
        R.addColorStop(0.45, 'rgba(0,0,0,0.6)'),
        R.addColorStop(1, 'rgba(0,0,0,0)'),
        (u.fillStyle = R),
        u.fillRect(0, 0, 128, 128));
    }),
    blobGeo = new PlaneGeometry(0.85, 0.85);
  blobGeo.rotateX(-Math.PI / 2);
  let matBlob = new MeshBasicMaterial({
      map: blobTex,
      transparent: !0,
      opacity: 0.38,
      depthWrite: !1,
      color: 1714736,
      polygonOffset: !0,
      polygonOffsetFactor: -2,
    }),
    matContact = new MeshBasicMaterial({
      map: blobTex,
      transparent: !0,
      opacity: 0.32,
      depthWrite: !1,
      color: 1714736,
      polygonOffset: !0,
      polygonOffsetFactor: -2,
    });
  // hình người giống hệt nhau thì dùng chung một bản, khỏi dựng lại mỗi lần có khách mới
  const personCache = new Map();
  function personGeoCached(u, R, T) {
    const key = JSON.stringify([u, R, T]);
    let g = personCache.get(key);
    if (!g) {
      g = personGeo(u, R, T);
      const ol = g.userData.ol;
      if (ol) {
        // viền tối quanh nhân vật chính: phồng ra theo pháp tuyến
        const p = ol.attributes.position,
          n = ol.attributes.normal;
        for (let i = 0; i < p.count; i++)
          p.setXYZ(i, p.getX(i) + n.getX(i) * 0.018, p.getY(i) + n.getY(i) * 0.018, p.getZ(i) + n.getZ(i) * 0.018);
        g.userData.ol = weld(ol);
      }
      personCache.set(key, g);
    }
    return g;
  }
  function makePerson(u, R = 3490650, T = {}) {
    let E = new Group(),
      b = new Group();
    E.add(b);
    let v = personGeoCached(u, R, T),
      L = new SkinnedMesh(v, matPerson);
    ((L.castShadow = !0), (L.receiveShadow = !0), (L.frustumCulled = !1));
    let N = {};
    for (let J of BONES) ((N[J] = new Bone()), (N[J].name = J));
    for (let J of BONES) {
      let tt = v.userData.boneAt,
        et = BONE_PARENT[J],
        _t = tt[J],
        lt = et ? tt[et] : [0, 0, 0];
      (N[J].position.set(_t[0] - lt[0], _t[1] - lt[1], _t[2] - lt[2]), et ? N[et].add(N[J]) : L.add(N[J]));
    }
    L.updateMatrixWorld(!0);
    let U = new Skeleton(BONES.map((J) => N[J]));
    if ((L.bind(U), b.add(L), T.outline)) {
      let J = v.userData.ol,
        _t = new SkinnedMesh(J, new MeshBasicMaterial({ color: 3807760, side: BackSide }));
      ((_t.frustumCulled = !1), b.add(_t), _t.bind(U, L.bindMatrix));
    }
    return (
      (E.userData = {
        handY: v.userData.handY,
        body: b,
        b: N,
        phase: Math.random() * 6,
        lx: 0,
        lz: 0,
        face: 0,
        spd: 0,
        t: Math.random() * 5,
        blink: 2 + Math.random() * 3,
        look: 0,
        lookT: 2 + Math.random() * 4,
        cheer: 0,
      }),
      scene.add(E),
      E
    );
  }
  // bóng tròn dưới chân mọi người, chung một lệnh vẽ
  addInst('foot', new InstancedMesh(blobGeo, matBlob, 64)).renderOrder = 1;
  let lerp = (u, R, T) => u + (R - u) * T;
  function posePerson(u, R, T, E, b, v, L = {}) {
    let N = u.userData;
    // ở ngoài màn hình: chỉ cập nhật chỗ đứng, không tính dáng đi và không vẽ
    if (!(u.visible = seen(R, 0.8, T, 1.5))) {
      let dx = R - N.lx,
        dz = T - N.lz;
      (v != null ? (N.face = v) : dx * dx + dz * dz > 1e-6 && (N.face = Math.atan2(dx, dz)), (u.rotation.y = N.face));
      ((N.lx = R), (N.lz = T), (N.t += E), (N.cheer = Math.max(0, N.cheer - E)), u.position.set(R, 0.12, T));
      return !1;
    }
    let U = N.b,
      B = R - N.lx,
      J = T - N.lz,
      tt = Math.hypot(B, J) / Math.max(E, 0.001);
    ((N.lx = R), (N.lz = T), u.position.set(R, 0.12, T));
    {
      let Q = Math.max(0, N.body.position.y),
        Et = 1 - Math.min(0.4, Q * 1.5);
      put('foot', R, T < WORLD.shore ? 0.23 : 0.132, T, 0, 0, 0, Et);
    }
    let et = tt < 40 ? tt : 0,
      _t = N.spd;
    ((N.spd = lerp(N.spd, et, Math.min(1, E * 10))), et > 0.2 && (N.face = Math.atan2(B, J)), v != null && (N.face = v));
    let lt = N.face - u.rotation.y;
    lt = Math.atan2(Math.sin(lt), Math.cos(lt));
    let k = lt * Math.min(1, E * 11);
    ((u.rotation.y += k),
      (N.turn = lerp(N.turn || 0, Math.max(-1, Math.min(1, (k / Math.max(E, 0.001)) * 0.12)), Math.min(1, E * 8))),
      (N.acc = lerp(N.acc || 0, Math.max(-1, Math.min(1, ((N.spd - _t) / Math.max(E, 0.001)) * 0.08)), Math.min(1, E * 6))));
    let X = Math.min(1, N.spd / 2.2),
      ct = X > 0.12 && !L.sit,
      vt = Math.min(1, Math.max(0, (N.spd - 2.6) / 1.8));
    ((N.t += E), ct && (N.phase += E * Math.min(19, (Math.PI * 2 * N.spd) / (0.95 + 0.11 * N.spd))));
    let Vt = Math.sin(N.phase),
      Wt = Math.cos(N.phase),
      Pt = Math.sin(N.t * 2.2),
      $t = L.load || 0;
    ((N.blink -= E),
      N.blink < -0.12 && (N.blink = 1.8 + Math.random() * 3.5),
      (U.face.scale.y = N.blink < 0 ? 0.12 : 1),
      (N.lookT -= E),
      N.lookT < 0 && ((N.lookT = 1.5 + Math.random() * 3.5), (N.look = ct || L.fish != null || L.sit ? 0 : (Math.random() - 0.5) * 1.1)),
      ct && (N.look = 0),
      (U.head.rotation.y = lerp(U.head.rotation.y, N.look - Vt * 0.1 * X + N.turn * 0.45, Math.min(1, E * 6))));
    let ge = Math.min(0.85, 0.45 + 0.1 * N.spd) * X,
      ut = (b ? 0.12 : 0.05) + vt * 0.1;
    ((U.thL.rotation.x = Vt * ge - vt * 0.1),
      (U.thR.rotation.x = -Vt * ge - vt * 0.1),
      (U.knL.rotation.x = ut + Math.max(0, -Wt) * (1 + vt * 0.6) * X + Math.max(0, Vt) * 0.15 * X),
      (U.knR.rotation.x = ut + Math.max(0, Wt) * (1 + vt * 0.6) * X + Math.max(0, -Vt) * 0.15 * X),
      (U.hip.rotation.y = Vt * 0.12 * X),
      (U.hip.rotation.z = ct ? Wt * 0.04 * X : Math.sin(N.t * 0.7) * 0.02),
      (U.spine.rotation.y = -Vt * (0.2 + vt * 0.1) * X),
      (U.spine.rotation.x = (0.08 + vt * 0.14) * X + N.acc * 0.15 + (b ? -0.04 - Math.min(0.1, $t * 0.004) : 0) + (ct ? 0 : Pt * 0.018)),
      (U.spine.rotation.z = -N.turn * 0.18 * X),
      U.spine.scale.set(1 + (ct ? 0 : Pt * 0.012), 1, 1 + (ct ? 0 : Pt * 0.012)));
    let kt = ct ? (Math.abs(Wt) * (1 - vt) * 0.035 + Math.abs(Vt) * vt * 0.07) * X - (b ? 0.01 : 0) : 0;
    if (
      ((N.body.position.x = ct ? Vt * 0.016 * X * (1 - vt) : Math.sin(N.t * 0.7) * 0.008),
      (N.body.rotation.z = -N.turn * 0.12 * X),
      (U.head.rotation.x = ct ? -Math.abs(Vt) * 0.04 * X - vt * 0.08 : Pt * 0.025),
      (U.head.rotation.z = Wt * 0.035 * X + N.turn * 0.08),
      L.fish != null)
    ) {
      let Q = L.fish > 0.86 ? Math.sin(((L.fish - 0.86) / 0.14) * Math.PI) : 0,
        Et = Math.sin(N.t * 3) * 0.05;
      (U.shL.rotation.set(-0.95 - Q * 0.6 + Et, 0, -0.45),
        U.shR.rotation.set(-0.85 - Q * 0.6 + Et, 0, 0.12),
        U.elL.rotation.set(-0.7, 0, 0),
        U.elR.rotation.set(-0.75 - Q * 0.3, 0, 0),
        (U.spine.rotation.x = 0.06 - Q * 0.12),
        (U.head.rotation.x = 0.12));
    } else if (b) {
      let Q = Wt * 0.05 * X,
        Et = Math.abs(Vt) * 0.06 * X;
      (U.shL.rotation.set(-1.05 + Q - Et, 0, 0.2),
        U.shR.rotation.set(-1.05 - Q - Et, 0, -0.2),
        U.elL.rotation.set(-0.6 + Et, 0, 0),
        U.elR.rotation.set(-0.6 + Et, 0, 0));
    } else {
      let Q = ct ? Math.sin(N.phase - 0.25) * (0.7 + vt * 0.35) * X : Math.sin(N.t * 1.3) * 0.04;
      (U.shL.rotation.set(-Q, 0, -0.09 - (ct ? 0 : 0.03)), U.shR.rotation.set(Q, 0, 0.09 + (ct ? 0 : 0.03)));
      let Et = ct ? Math.sin(N.phase - 0.7) * 0.25 * X : 0;
      (U.elL.rotation.set(-0.22 - vt * 0.95 - Math.max(0, Q) * 0.55 - Math.max(0, -Et), 0, 0),
        U.elR.rotation.set(-0.22 - vt * 0.95 - Math.max(0, -Q) * 0.55 - Math.max(0, Et), 0, 0));
    }
    if (L.sit)
      if (
        ((U.thL.rotation.x = U.thR.rotation.x = -1.45),
        (U.knL.rotation.x = U.knR.rotation.x = 1.45),
        U.hip.rotation.set(0, 0, 0),
        U.spine.rotation.set(0.12 + Pt * 0.015, 0, 0),
        (kt = -0.05),
        (N.body.position.x = 0),
        U.shL.rotation.set(-0.75, 0, 0.1),
        U.elL.rotation.set(-0.7, 0, 0),
        L.eat)
      ) {
        let Q = Math.sin(N.t * 7);
        (U.shR.rotation.set(-1.25 + Q * 0.25, 0, -0.15),
          U.elR.rotation.set(-1.6 - Q * 0.2, 0, 0),
          (U.head.rotation.x = 0.1 + Math.max(0, Q) * 0.08));
      } else (U.shR.rotation.set(-0.75, 0, -0.1), U.elR.rotation.set(-0.7, 0, 0), (U.head.rotation.x = Math.sin(N.t * 0.9) * 0.05));
    if (L.wave) {
      let Q = Math.sin(N.t * 14) * 0.35;
      (U.shR.rotation.set(-2.6, 0, 0.35 + Q), U.elR.rotation.set(-0.4, 0, 0));
    }
    if (N.cheer > 0) {
      N.cheer -= E;
      let Q = Math.sin(Math.min(1, (0.6 - Math.max(0, N.cheer)) / 0.6) * Math.PI);
      L.sit ||
        ((kt += Q * 0.16),
        !b &&
          L.fish == null &&
          (U.shL.rotation.set(-2.7 * Math.min(1, Q * 2), 0, -0.35),
          U.shR.rotation.set(-2.7 * Math.min(1, Q * 2), 0, 0.35),
          (U.elL.rotation.x = U.elR.rotation.x = -0.3)),
        (U.knL.rotation.x += Q * 0.5),
        (U.knR.rotation.x += Q * 0.5),
        (U.thL.rotation.x -= Q * 0.3),
        (U.thR.rotation.x -= Q * 0.3));
    }
    return ((N.body.position.y = kt), ct);
  }
  function handPos(u, R) {
    let T = u.userData.b;
    return (u.updateMatrixWorld(!0), T.elR.localToWorld(R.set(0, -u.userData.handY, 0.01)));
  }
  function drawCarried(u, R, T = 0) {
    let E = u.userData,
      b = u.rotation.y,
      v = Math.sin(b),
      L = Math.cos(b),
      N = 0.6 + E.body.position.y,
      U = 20,
      B = Math.ceil(R.length / U),
      J = N,
      tt = N;
    for (let et = 0; et < R.length; et++) {
      let _t = Math.floor(et / U),
        lt = et % U;
      lt === 0 && (J = N);
      let k = B > 1 ? (_t - (B - 1) / 2) * 0.34 : 0,
        X = B > 2 ? 0.32 + (_t % 2) * 0.12 : 0.32,
        ct = R[et],
        vt = ITEM_H[ct],
        Vt = Math.sin(E.phase * 0.5 + et * 0.3) * 0.004 * lt + k;
      (put(
        ct,
        u.position.x + v * X + Math.cos(b) * Vt,
        u.position.y + J + vt / 2,
        u.position.z + L * X - Math.sin(b) * Vt,
        b + (et % 2 ? Math.PI + 0.06 : -0.06),
      ),
        (J += vt * 0.92),
        J > tt && (tt = J));
    }
    return tt;
  }
  let rodGeo = new CylinderGeometry(0.012, 0.02, 1.3, 6);
  rodGeo.translate(0, 0.65, 0);
  // cần, phao và dây câu của mọi người gộp thành ba lệnh vẽ
  addInst('rod', new InstancedMesh(rodGeo, plainMat(5978654), 16)).castShadow = !0;
  addInst('bob', new InstancedMesh(weld(blob(0.06, 1, 1, 1, 0, 0, 0, 10, 7)), plainMat(16730666, { roughness: 0.4 }), 16)).castShadow = !0;
  let ropeN = 0,
    ropes = new LineSegments(
      new BufferGeometry().setAttribute('position', new BufferAttribute(new Float32Array(16 * 6), 3).setUsage(DynamicDrawUsage)),
      new LineBasicMaterial({ color: 16777215, transparent: !0, opacity: 0.8 }),
    );
  ((ropes.frustumCulled = !1), scene.add(ropes));
  let tmpHand = new Vector3(),
    tmpTip = new Vector3(),
    rodTurn = new Euler(0, 0, 0, 'YXZ');
  // người R cầm cần, phao thả ở (T, E)
  function poseRod(R, T, E, b, v) {
    if (!R.visible || ropeN >= 16) return;
    let N = handPos(R, tmpHand),
      n = instN.rod || 0,
      B = 0.03 + Math.sin(v * 5) * 0.02 - (b > 0.85 ? 0.06 : 0);
    (tmpM.compose(N, tmpQ.setFromEuler(rodTurn.set(0.9, R.rotation.y, 0)), tmpS.set(1, 1, 1)),
      tmpM.toArray(inst.rod.instanceMatrix.array, n * 16));
    instN.rod = n + 1;
    tmpTip.set(0, 1.3, 0).applyMatrix4(tmpM);
    ropes.geometry.attributes.position.array.set([tmpTip.x, tmpTip.y, tmpTip.z, T, B, E], ropeN++ * 6);
    put('bob', T, B, E);
  }
  let built = new Group();
  scene.add(built);
  let plankTex = canvasTex(
      128,
      256,
      (u, R, T) => {
        for (let E = 0; E < T; E += 16) {
          ((u.fillStyle = (E / 16) % 2 ? '#b37b45' : '#a8703c'),
            u.fillRect(0, E, R, 15),
            (u.fillStyle = '#6b4520'),
            u.fillRect(0, E + 15, R, 1));
          for (let b = 0; b < 6; b++)
            ((u.fillStyle = '#8f5f30'), u.fillRect(Math.random() * R, E + 2 + Math.random() * 10, 10 + Math.random() * 20, 1));
        }
      },
      [1, 1],
    ),
    woodTex = canvasTex(64, 64, (u, R, T) => {
      ((u.fillStyle = '#b07a44'), u.fillRect(0, 0, R, T));
      for (let E = 0; E < 18; E++)
        ((u.strokeStyle = E % 2 ? '#9a6634' : '#c08a52'),
          u.beginPath(),
          u.moveTo(0, E * 4 + Math.random() * 2),
          u.lineTo(R, E * 4 + Math.random() * 2),
          u.stroke());
    }),
    matWood = new MeshStandardMaterial({ map: woodTex, roughness: 0.85 }),
    matPost = plainMat(8213030);
  function stripeTex(u, R) {
    return canvasTex(256, 64, (T, E, b) => {
      for (let v = 0; v < 8; v++) ((T.fillStyle = v % 2 ? R : u), T.fillRect(v * 32, 0, 32, b));
      ((T.fillStyle = '#00000022'), T.fillRect(0, b - 10, E, 10));
    });
  }
  function signMesh(u, R, T, E = {}) {
    let v = Math.round((512 * T) / R),
      L = canvasTex(512, v, (U, B, J) => {
        (U.clearRect(0, 0, B, J),
          E.bg &&
            ((U.fillStyle = E.bg),
            roundRect(U, 4, 4, B - 8, J - 8, J * 0.25),
            U.fill(),
            E.border && ((U.strokeStyle = E.border), (U.lineWidth = 8), U.stroke())),
          (U.fillStyle = E.color || '#fff'),
          (U.font = `800 ${Math.round(J * (E.size || 0.55))}px ${FONT}`),
          (U.textAlign = 'center'),
          (U.textBaseline = 'middle'),
          E.stroke && ((U.strokeStyle = E.stroke), (U.lineWidth = J * 0.08), (U.lineJoin = 'round'), U.strokeText(u, B / 2, J * 0.54)),
          U.fillText(u, B / 2, J * 0.54));
      });
    let M = new MeshBasicMaterial({ map: L, transparent: !0, depthWrite: !1, toneMapped: !1 });
    return (buildTex.push(L, M), new Mesh(new PlaneGeometry(R, T), M));
  }
  let buildTex = [];
  function frondGeo(u, R, T, E) {
    let b = [],
      v = [],
      L = [],
      U = (lt) => new Vector3(lt * u, -Math.pow(lt, 1.7) * R * u, Math.sin(lt * 2) * T * 0.1),
      B = (lt, k) => (b.push(lt.x, lt.y, lt.z), L.push(k.r, k.g, k.b), b.length / 3 - 1),
      J = new Color(E() < 0.15 ? '#9a8a3a' : '#2f8a44'),
      tt = new Color(E() < 0.15 ? '#c9b25a' : '#86cf5c'),
      et = new Color('#9a8a4a');
    for (let lt = 0; lt < 16; lt++) {
      let k = U(lt / 16),
        X = U((lt + 1) / 16),
        ct = 0.018 * (1 - (lt / 16) * 0.7),
        vt = B(new Vector3(k.x, k.y + 0.01, k.z - ct), et),
        Vt = B(new Vector3(k.x, k.y + 0.01, k.z + ct), et),
        Wt = B(new Vector3(X.x, X.y + 0.01, X.z - ct * 0.9), et),
        Pt = B(new Vector3(X.x, X.y + 0.01, X.z + ct * 0.9), et);
      v.push(vt, Wt, Vt, Vt, Wt, Pt);
    }
    for (let lt = 2; lt < 16; lt++) {
      let k = lt / 16,
        X = U(k),
        ct = U(Math.min(1, k + 0.06))
          .sub(X)
          .normalize(),
        vt = 0.42 * Math.sin(Math.PI * Math.min(1, k * 1.15)) + 0.08,
        Vt = 0.035;
      for (let Wt of [-1, 1]) {
        let Pt = new Vector3(-ct.y * 0.2, -0.35 - k * 0.25, Wt).normalize(),
          $t = X.clone()
            .addScaledVector(Pt, vt)
            .addScaledVector(ct, vt * 0.45),
          ge = X.clone().lerp($t, 0.5).addScaledVector(ct, Vt),
          ut = J.clone().lerp(tt, E() * 0.4),
          kt = tt.clone().lerp(J, E() * 0.3),
          Q = B(X, ut),
          Et = B(ge, kt),
          Kt = B($t, kt),
          _e = B(X.clone().addScaledVector(ct, Vt * 1.5), ut);
        v.push(Q, Et, Kt, Q, Kt, _e);
      }
    }
    let _t = new BufferGeometry();
    return (
      _t.setAttribute('position', new Float32BufferAttribute(b, 3)),
      _t.setAttribute('color', new Float32BufferAttribute(L, 3)),
      _t.setIndex(v),
      _t.computeVertexNormals(),
      _t.toNonIndexed()
    );
  }
  let swayU = { uT: { value: 0 } },
    matLeaf = new MeshStandardMaterial({ vertexColors: !0, roughness: 0.75, side: DoubleSide });
  matLeaf.onBeforeCompile = (u) => {
    ((u.uniforms.uT = swayU.uT),
      (u.vertexShader =
        `uniform float uT; attribute float aSway; attribute vec3 aRoot;
` +
        u.vertexShader.replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
 float sw = aSway; transformed.x += sin(uT * 1.6 + position.x * 1.5 + position.z) * 0.05 * sw; transformed.z += sin(uT * 1.3 + position.z * 1.7) * 0.04 * sw; transformed.y += sin(uT * 2.1 + position.x * 3.0) * 0.02 * sw;
 float lean = sin(uT * 0.8 + aRoot.z) * 0.015; transformed.xy += vec2(-position.y, position.x - aRoot.x) * lean;`,
        )));
  };
  let BARK = [new Color('#7a5532'), new Color('#a47a4c'), new Color('#5e4128'), new Color('#8c7a66')];
  function palmTree(u, R, T = 1) {
    let E = Math.random,
      b = new Vector3((E() - 0.5) * 0.9, 0, (E() - 0.5) * 0.6),
      v = 2.3 + E() * 0.5,
      L = new CatmullRomCurve3([
        new Vector3(0, 0, 0),
        new Vector3(b.x * 0.25, v * 0.35, b.z * 0.25),
        new Vector3(b.x * 0.8, v * 0.72, b.z * 0.8),
        new Vector3(b.x * 1.4, v, b.z * 1.4),
      ]),
      N = 36,
      U = 9,
      B = new TubeGeometry(L, N, 0.11, U, !1);
    {
      let Pt = B.attributes.position,
        $t = new Vector3();
      for (let ge = 0; ge <= N; ge++) {
        let ut = ge / N;
        L.getPointAt(ut, $t);
        let kt = (ut * 22) % 1,
          Q = (1.35 - ut * 0.5) * (ut < 0.06 ? 1 + (0.06 - ut) * 6 : 1) * (kt < 0.25 ? 1.12 : 1);
        for (let Et = 0; Et <= U; Et++) {
          let Kt = ge * (U + 1) + Et;
          Pt.setXYZ(Kt, $t.x + (Pt.getX(Kt) - $t.x) * Q, Pt.getY(Kt) + (Pt.getY(Kt) - $t.y) * (Q - 1), $t.z + (Pt.getZ(Kt) - $t.z) * Q);
        }
      }
      B.computeVertexNormals();
    }
    let J = [
        [
          B,
          0,
          (Pt, $t, ge) => {
            let ut = $t / v,
              Q = (ut * 22) % 1 < 0.25 ? BARK[0] : BARK[1].clone().lerp(BARK[3], Math.abs(Math.sin(Math.atan2(ge, Pt) * 5 + ut * 9)) * 0.4);
            return ut < 0.08 ? Q.clone().lerp(BARK[2], 0.4) : Q;
          },
          0,
        ],
      ],
      tt = L.getPoint(1),
      et = 12;
    for (let Pt = 0; Pt < et; Pt++) {
      let $t = Pt % 2,
        ge = (Pt / et) * Math.PI * 2 + E() * 0.35,
        ut = ($t ? 1.6 : 1.35) + E() * 0.3,
        kt = $t ? 0.55 + E() * 0.2 : 0.3 + E() * 0.15,
        Q = $t ? -0.05 : 0.35 + E() * 0.15,
        Et = frondGeo(ut, kt, E() - 0.5, E);
      (Et.applyMatrix4(new Matrix4().compose(tt, new Quaternion().setFromEuler(new Euler(0, ge, Q, 'YXZ')), new Vector3(1, 1, 1))),
        J.push([Et, 0, null, 1]));
    }
    let _t = 3 + Math.floor(E() * 4);
    for (let Pt = 0; Pt < _t; Pt++) {
      let $t = (Pt / _t) * Math.PI * 2 + E(),
        ge = 0.13;
      J.push([
        blob(0.1, 1, 1.12, 1, tt.x + Math.cos($t) * ge, tt.y - 0.16 - E() * 0.06, tt.z + Math.sin($t) * ge, 10, 7),
        E() < 0.6 ? '#5f8a2e' : '#7a5228',
        null,
        0.2,
      ]);
    }
    let lt = [],
      k = [],
      X = [],
      ct = [],
      vt = new Color();
    for (let [Pt, $t, ge, ut] of J) {
      let kt = Pt.index ? Pt.toNonIndexed() : Pt;
      kt.attributes.normal || kt.computeVertexNormals();
      let Q = kt.attributes.position,
        Et = kt.attributes.normal,
        Kt = kt.attributes.color;
      for (let _e = 0; _e < Q.count; _e++)
        (lt.push(Q.getX(_e), Q.getY(_e), Q.getZ(_e)),
          k.push(Et.getX(_e), Et.getY(_e), Et.getZ(_e)),
          Kt && !ge && !$t
            ? vt.setRGB(Kt.getX(_e), Kt.getY(_e), Kt.getZ(_e))
            : ge
              ? vt.copy(ge(Q.getX(_e), Q.getY(_e), Q.getZ(_e)))
              : vt.set($t),
          X.push(vt.r, vt.g, vt.b),
          ct.push(ut * Math.max(0, Math.hypot(Q.getX(_e) - tt.x, Q.getZ(_e) - tt.z) - 0.1)));
    }
    let Vt = new BufferGeometry();
    (Vt.setAttribute('position', new Float32BufferAttribute(lt, 3)),
      Vt.setAttribute('normal', new Float32BufferAttribute(k, 3)),
      Vt.setAttribute('color', new Float32BufferAttribute(X, 3)),
      Vt.setAttribute('aSway', new Float32BufferAttribute(ct, 1)));
    let Wt = mesh(Vt, matLeaf);
    return (Wt.position.set(u, 0, R), Wt.scale.setScalar(T), (Wt.rotation.y = E() * 6), (Wt.userData.sway = E() * 6), Wt);
  }
  function mangroveTree(u, R, T = 1) {
    let E = Math.random,
      b = [],
      v = 1.5 + E() * 0.5,
      L = (E() - 0.5) * 0.25,
      N = new Color('#5a4632'),
      U = new Color('#7a6248'),
      B = (Wt, Pt) => new TubeGeometry(new CatmullRomCurve3(Wt), 10, Pt, 6, !1);
    b.push([
      B([new Vector3(0, 0.45, 0), new Vector3(L * 0.4, v * 0.6, 0), new Vector3(L, v, L * 0.3)], 0.085),
      0,
      (Wt, Pt) => N.clone().lerp(U, Math.sin(Pt * 30) * 0.5 + 0.5),
      0,
    ]);
    let J = 6 + Math.floor(E() * 3);
    for (let Wt = 0; Wt < J; Wt++) {
      let Pt = (Wt / J) * Math.PI * 2 + E() * 0.5,
        $t = 0.55 + E() * 0.35,
        ge = 0.5 + E() * 0.35;
      b.push([
        B(
          [
            new Vector3(Math.cos(Pt) * 0.05, ge, Math.sin(Pt) * 0.05),
            new Vector3(Math.cos(Pt) * $t * 0.45, ge + 0.12, Math.sin(Pt) * $t * 0.45),
            new Vector3(Math.cos(Pt) * $t * 0.85, ge * 0.45, Math.sin(Pt) * $t * 0.85),
            new Vector3(Math.cos(Pt) * $t, -0.05, Math.sin(Pt) * $t),
          ],
          0.028 + E() * 0.012,
        ),
        0,
        () => N.clone().lerp(U, E() * 0.5),
        0,
      ]);
    }
    for (let Wt = 0; Wt < 3; Wt++) {
      let Pt = E() * 6.3;
      b.push([
        B(
          [
            new Vector3(L * 0.8, v * 0.8, 0),
            new Vector3(L + Math.cos(Pt) * 0.4, v + 0.15, Math.sin(Pt) * 0.4),
            new Vector3(L + Math.cos(Pt) * 0.7, v + 0.1, Math.sin(Pt) * 0.7),
          ],
          0.035,
        ),
        N,
        null,
        0.2,
      ]);
    }
    let tt = 9 + Math.floor(E() * 4),
      et = ['#2f6a34', '#3c7d3c', '#4b8c45', '#2a5a30', '#56994c'];
    for (let Wt = 0; Wt < tt; Wt++) {
      let Pt = E() * 6.3,
        $t = Wt < 2 ? 0 : 0.35 + E() * 0.55,
        ge = 0.38 + E() * 0.22,
        ut = new IcosahedronGeometry(ge, 1),
        kt = ut.attributes.position;
      for (let Et = 0; Et < kt.count; Et++) {
        let Kt = 1 + (hash3(kt.getX(Et) * 9 + Wt, kt.getY(Et) * 9, kt.getZ(Et) * 9) - 0.5) * 0.35;
        kt.setXYZ(Et, kt.getX(Et) * Kt, kt.getY(Et) * Kt * 0.7, kt.getZ(Et) * Kt);
      }
      ut.translate(L + Math.cos(Pt) * $t, v + 0.15 + E() * 0.35 - $t * 0.2, Math.sin(Pt) * $t);
      let Q = new Color(et[Math.floor(E() * et.length)]);
      b.push([ut, 0, (Et, Kt) => Q.clone().multiplyScalar(0.75 + Math.min(0.45, Math.max(0, (Kt - v) * 0.5))), 0.5]);
    }
    let _t = [],
      lt = [],
      k = [],
      X = [],
      ct = new Color();
    for (let [Wt, Pt, $t, ge] of b) {
      let ut = Wt.index ? Wt.toNonIndexed() : Wt;
      ut.computeVertexNormals();
      let kt = ut.attributes.position,
        Q = ut.attributes.normal;
      for (let Et = 0; Et < kt.count; Et++)
        (_t.push(kt.getX(Et), kt.getY(Et), kt.getZ(Et)),
          lt.push(Q.getX(Et), Q.getY(Et), Q.getZ(Et)),
          $t ? ct.copy($t(kt.getX(Et), kt.getY(Et), kt.getZ(Et))) : ct.set(Pt),
          k.push(ct.r, ct.g, ct.b),
          X.push(ge * Math.max(0, kt.getY(Et) - v * 0.8)));
    }
    let vt = new BufferGeometry();
    (vt.setAttribute('position', new Float32BufferAttribute(_t, 3)),
      vt.setAttribute('normal', new Float32BufferAttribute(lt, 3)),
      vt.setAttribute('color', new Float32BufferAttribute(k, 3)),
      vt.setAttribute('aSway', new Float32BufferAttribute(X, 1)));
    let Vt = mesh(vt, matLeaf);
    return (Vt.position.set(u, 0, R), Vt.scale.setScalar(T), (Vt.rotation.y = E() * 6), (Vt.userData.sway = E() * 6), Vt);
  }
  function nipaBush(u, R, T = 1) {
    let E = Math.random,
      b = [];
    for (let tt = 0; tt < 7; tt++) {
      let et = frondGeo(1.2 + E() * 0.5, 0.25 + E() * 0.15, E() - 0.5, E);
      (et.applyMatrix4(
        new Matrix4().compose(
          new Vector3(0, 0.05, 0),
          new Quaternion().setFromEuler(new Euler(0, (tt / 7) * 6.28 + E() * 0.4, 0.9 + E() * 0.3, 'YXZ')),
          new Vector3(1, 1, 1),
        ),
      ),
        b.push(et));
    }
    let v = [],
      L = [],
      N = [],
      U = [];
    for (let tt of b) {
      let et = tt.attributes.position,
        _t = tt.attributes.normal,
        lt = tt.attributes.color;
      for (let k = 0; k < et.count; k++)
        (v.push(et.getX(k), et.getY(k), et.getZ(k)),
          L.push(_t.getX(k), _t.getY(k), _t.getZ(k)),
          N.push(lt.getX(k), lt.getY(k), lt.getZ(k)),
          U.push(Math.max(0, et.getY(k)) * 0.6));
    }
    let B = new BufferGeometry();
    (B.setAttribute('position', new Float32BufferAttribute(v, 3)),
      B.setAttribute('normal', new Float32BufferAttribute(L, 3)),
      B.setAttribute('color', new Float32BufferAttribute(N, 3)),
      B.setAttribute('aSway', new Float32BufferAttribute(U, 1)));
    let J = mesh(B, matLeaf);
    return (J.position.set(u, 0, R), J.scale.setScalar(T), (J.userData.sway = E() * 6), J);
  }
  let trees = new Group();
  scene.add(trees);
  let makeTree = theme === 1 ? mangroveTree : palmTree;
  for (let [u, R] of PALMS) trees.add(makeTree(u, R, 0.85 + Math.random() * 0.4));
  for (let [u, R] of [
    [-2, 7],
    [-2.5, 15],
    [-1.8, 22],
    [24, 8],
    [24.5, 15],
    [23.6, 23],
    [-3, 3.5],
    [25, 3.5],
    [6, 25.5],
    [16, 25.8],
    [11, 27],
  ])
    trees.add(makeTree(u, R, 1 + Math.random() * 0.35));
  if (theme === 1)
    for (let [u, R] of [
      [-4, 4.6],
      [-1.5, 4.8],
      [22.5, 4.7],
      [25.5, 4.9],
      [27, 6],
      [-5.5, 6.2],
    ])
      trees.add(nipaBush(u, R, 0.9 + Math.random() * 0.3));
  {
    // Gộp cây theo từng ô đất: mỗi ô một lệnh vẽ, ô ngoài màn hình được bỏ qua.
    // aRoot giữ gốc cây và nhịp đung đưa để shader tự lắc.
    let cells = new Map();
    for (let k of trees.children) {
      k.updateMatrix();
      let g = k.geometry.applyMatrix4(k.matrix),
        n = g.attributes.position.count,
        a = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) ((a[i * 3] = k.position.x), (a[i * 3 + 1] = k.position.z), (a[i * 3 + 2] = k.userData.sway));
      g.setAttribute('aRoot', new BufferAttribute(a, 3));
      let id = Math.floor(k.position.x / 8) + ',' + Math.floor(k.position.z / 9);
      cells.has(id) ? cells.get(id).push(g) : cells.set(id, [g]);
    }
    trees.clear();
    for (let list of cells.values()) {
      let g = new BufferGeometry();
      for (let name in list[0].attributes) {
        let size = list[0].attributes[name].itemSize,
          a = new Float32Array(list.reduce((n, x) => n + x.attributes[name].array.length, 0)),
          at = 0;
        for (let x of list) (a.set(x.attributes[name].array, at), (at += x.attributes[name].array.length));
        g.setAttribute(name, new BufferAttribute(a, size));
      }
      trees.add(mesh(weld(g), matLeaf));
    }
  }
  let scenery = new Group();
  let rockGeo = new DodecahedronGeometry(0.3, 0);
  for (let [u, R, T] of [
    [0.2, 4.2, 1.2],
    [21.8, 4.3, 1.4],
    [-1, 4.1, 1.8],
    [23, 4, 1.1],
    [7, 1, 0.8],
    [16, 0.5, 1],
  ]) {
    let E = mesh(rockGeo, plainMat(10133667, { flatShading: !0 }), u, 0.05, R);
    (E.scale.set(T, T * 0.7, T), (E.rotation.y = u), scenery.add(E));
  }
  let bushGeo = new IcosahedronGeometry(0.35, 1),
    rnd = (() => {
      let u = 1234567;
      return () => ((u = (u * 16807) % 2147483647), u / 2147483647);
    })();
  {
    let u = [],
      R = rnd;
    for (let [E, b] of [
      [0.5, 16],
      [22, 17],
      [-0.6, 12],
      [22.4, 12.6],
      [3.5, 25],
      [19, 26],
      [12.5, 25.2],
      [-1.4, 18.5],
      [23.3, 20.5],
    ]) {
      let v = 5 + Math.floor(R() * 3),
        L = R() < 0.7;
      for (let N = 0; N < v; N++) {
        let U = R() * 6.3,
          B = N ? 0.18 + R() * 0.2 : 0,
          J = (N ? 0.24 : 0.32) + R() * 0.1,
          tt = new SphereGeometry(J, 12, 9),
          et = tt.attributes.position;
        for (let lt = 0; lt < et.count; lt++) {
          let k = 1 + (hash3(et.getX(lt) * 7, et.getY(lt) * 7, et.getZ(lt) * 7) - 0.5) * 0.25;
          et.setXYZ(lt, et.getX(lt) * k, et.getY(lt) * k * 0.85, et.getZ(lt) * k);
        }
        (tt.computeVertexNormals(), tt.translate(E + Math.cos(U) * B, J * 0.8 + (N ? 0 : 0.08), b + Math.sin(U) * B));
        let _t = pick(['#2f8a40', '#3e9a49', '#4aa955', '#367f3c']);
        u.push([tt, 0, (lt, k) => mixColor(_t, '#8fd06a', (k - 0.1) * 0.9)]);
      }
      if (L)
        for (let N = 0; N < 9; N++) {
          let U = R() * 6.3,
            B = 0.38 + R() * 0.12;
          u.push([
            blob(0.05, 1, 0.6, 1, E + Math.cos(U) * B, 0.3 + R() * 0.3, b + Math.sin(U) * B, 6, 4),
            pick(['#e8352a', '#ff6b8a', '#ffd23f']),
          ]);
        }
    }
    let T = mesh(mergeColored(u), new MeshStandardMaterial({ vertexColors: !0, roughness: 0.85 }));
    scenery.add(T);
  }
  {
    let u = [],
      R = new Shape();
    for (let v = 0; v < 10; v++) {
      let L = v % 2 ? 0.045 : 0.11,
        N = (v / 10) * Math.PI * 2;
      v ? R.lineTo(Math.cos(N) * L, Math.sin(N) * L) : R.moveTo(Math.cos(N) * L, Math.sin(N) * L);
    }
    let T = new ExtrudeGeometry(R, { depth: 0.025, bevelEnabled: !0, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 1 });
    T.rotateX(-Math.PI / 2);
    let E = [];
    for (let v = 0; v < 46; v++) {
      let L = rnd(),
        N = L < 0.25 ? -5 + rnd() * 5.6 : L < 0.5 ? 21.4 + rnd() * 5.6 : 1 + rnd() * 20,
        U = L < 0.5 ? 4.35 + rnd() * 0.7 : 4.27 + rnd() * 0.18;
      Object.values(SPOTS).some((B) => Math.abs(B.x - N) < 0.75) || E.push([N, U]);
    }
    E.forEach(([v, L], N) => {
      let U = rnd() * 6,
        B = 1.15 + rnd() * 0.6;
      if (N % 3 === 0)
        u.push([
          xform(T.clone(), (J) => J.compose(new Vector3(v, 0, L), new Quaternion().setFromEuler(new Euler(0, U, 0)), new Vector3(B, B, B))),
          pick(['#f07a4a', '#e85d75', '#f2a541']),
        ]);
      else {
        let J = blob(0.07, 1, 0.45, 1.15, 0, 0, 0, 10, 6),
          tt = pick(['#fff4e6', '#f7d9c4', '#f2c6c6', '#e8dcc8']);
        u.push([
          xform(J, (et) => et.compose(new Vector3(v, 0, L), new Quaternion().setFromEuler(new Euler(0, U, 0)), new Vector3(B, B, B))),
          0,
          (et, _t, lt) => (Math.abs(Math.sin(Math.atan2(lt - L, et - v) * 7)) > 0.85 ? '#c9a48a' : tt),
        ]);
      }
    });
    let b = mesh(mergeColored(u), new MeshStandardMaterial({ vertexColors: !0, roughness: 0.55 }), 0, 0, 0, !1, !0);
    scenery.add(b);
  }
  function pick(u) {
    return u[Math.floor(rnd() * u.length)];
  }
  {
    let u = [],
      R = Object.values(COUNTERS).filter((b) => b.qx),
      T = (b, v) => {
        for (let L in ZONES) {
          let N = ZONES[L];
          if (b > N.x - 0.4 && b < N.x + N.w + 0.4 && v > N.y - 0.4 && v < N.y + N.h + 0.4) return !1;
        }
        return PADS.some((L) => Math.hypot(L.x - b, L.y - v) < 1.3) ||
          R.some((L) => Math.abs(L.qx - b) < 0.9 && v > L.qy - 1) ||
          PALMS.some(([L, N]) => Math.hypot(L - b, N - v) < 0.5)
          ? !1
          : v > 5.2;
      },
      E = 0;
    for (let b = 0; b < 900 && E < 170; b++) {
      let v = -6 + rnd() * 34,
        L = 5 + rnd() * 27;
      if (!T(v, L)) continue;
      E++;
      let N = 0.8 + rnd() * 0.6;
      for (let U = 0; U < 4; U++) {
        let B = (U / 4) * Math.PI * 2 + rnd(),
          J = (0.16 + rnd() * 0.12) * N,
          tt = new ConeGeometry(0.035 * N, J, 3);
        u.push([
          xform(tt, (et) =>
            et.compose(
              new Vector3(v + Math.cos(B) * 0.05, J / 2 - 0.02, L + Math.sin(B) * 0.05),
              new Quaternion().setFromEuler(new Euler(Math.sin(B) * 0.35, 0, -Math.cos(B) * 0.35)),
              new Vector3(1, 1, 1),
            ),
          ),
          0,
          (et, _t) => (_t > 0.12 * N ? '#a8db6e' : '#5c9e3c'),
        ]);
      }
      if (rnd() < 0.3) {
        let U = pick(['#ffffff', '#ffe36b', '#ff9ec2', '#c9a7ff']);
        (u.push([blob(0.045, 1, 0.7, 1, v, 0.24 * N, L, 6, 4), U]), u.push([blob(0.02, 1, 1, 1, v, 0.255 * N, L, 5, 3), '#f2a541']));
      }
    }
    scenery.add(mesh(mergeColored(u), new MeshStandardMaterial({ vertexColors: !0, roughness: 0.9 }), 0, 0, 0, !1, !0));
  }
  let netTex = canvasTex(256, 128, (u, R, T) => {
      (u.clearRect(0, 0, R, T), (u.strokeStyle = '#3d5a5c'), (u.lineWidth = 2.2));
      for (let E = -T; E < R + T; E += 14)
        (u.beginPath(), u.moveTo(E, 0), u.lineTo(E + T, T), u.stroke(), u.beginPath(), u.moveTo(E + T, 0), u.lineTo(E, T), u.stroke());
      u.fillStyle = '#e8c14a';
      for (let E = 10; E < R; E += 36) (u.beginPath(), u.arc(E, T - 8, 6, 0, 7), u.fill());
    }),
    matNet = new MeshStandardMaterial({ map: netTex, transparent: !0, alphaTest: 0.3, side: DoubleSide, roughness: 1 });
  for (let [u, R, T] of [
    [-1.3, 5.7, 0.35],
    [23.3, 5.6, -0.4],
  ]) {
    let E = new Group();
    (E.position.set(u, 0, R), (E.rotation.y = T));
    for (let N of [-1, 1]) E.add(mesh(new CylinderGeometry(0.05, 0.06, 1.7, 6), plainMat(7031338), N, 0.85, 0));
    (E.add(mesh(new CylinderGeometry(0.04, 0.04, 2.3, 6), plainMat(7031338), 0, 1.65, 0)).children,
      (E.children[2].rotation.z = Math.PI / 2));
    let b = new PlaneGeometry(2, 1.3, 8, 4),
      v = b.attributes.position;
    for (let N = 0; N < v.count; N++) {
      let U = v.getX(N),
        B = v.getY(N);
      v.setZ(N, Math.sin(U * 3) * 0.05 + (0.65 - B) * 0.1);
    }
    b.computeVertexNormals();
    let L = mesh(b, matNet, 0, 1, 0.03);
    ((L.castShadow = !0), E.add(L), scenery.add(E));
  }
  scene.add(bake(scenery, matStatic));
  // n bản giống nhau của một nhóm vật, mỗi loại vật liệu một lệnh vẽ
  function prefab(group, n) {
    return bake(group, matStatic).children.map((m) => {
      let k = new InstancedMesh(m.geometry, m.material, n);
      ((k.receiveShadow = m.receiveShadow), (k.frustumCulled = !1), k.instanceMatrix.setUsage(DynamicDrawUsage), scene.add(k));
      return k;
    });
  }
  function place(parts, i, m) {
    for (let k of parts) (k.setMatrixAt(i, m), (k.instanceMatrix.needsUpdate = !0));
  }
  let baskets = [];
  {
    let u = canvasTex(
        128,
        64,
        (E, b, v) => {
          ((E.fillStyle = '#a07a4c'), E.fillRect(0, 0, b, v), (E.strokeStyle = '#c49a64'), (E.lineWidth = 3));
          for (let L = 0; L < b; L += 8) (E.beginPath(), E.moveTo(L, 0), E.lineTo(L + 8, v), E.stroke());
          for (let L = 0; L < v; L += 8) ((E.strokeStyle = '#7a5532'), E.beginPath(), E.moveTo(0, L), E.lineTo(b, L), E.stroke());
        },
        [4, 2],
      ),
      R = new SphereGeometry(0.62, 18, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2);
    R.scale(1, 0.55, 1);
    let T = new MeshStandardMaterial({ map: u, roughness: 0.9, side: DoubleSide });
    for (let [E, b, v] of [
      [10.8, 1.4, 1],
      [16.1, 0.9, 0.9],
      [-0.7, 2, 1.05],
      [23.6, 1.7, 0.95],
      [6.4, -1.6, 0.85],
    ]) {
      let L = new Group();
      (L.position.set(E, 0, b), L.scale.setScalar(v), L.add(mesh(R, T, 0, 0.12, 0)));
      let N = mesh(new TorusGeometry(0.62, 0.04, 6, 24), plainMat(7031338), 0, 0.12, 0);
      ((N.rotation.x = Math.PI / 2), L.add(N));
      let U = mesh(new CylinderGeometry(0.02, 0.02, 1.3, 5), plainMat(9071172), 0.25, 0.25, 0.1);
      ((U.rotation.z = 1.2),
        (U.rotation.y = 0.4),
        L.add(U),
        L.add(mesh(new CylinderGeometry(0.12, 0.15, 0.14, 10), plainMat(3108790), -0.2, 0.08, -0.15)),
        L.add(mesh(blob(0.2, 1.4, 0.45, 1, 0.15, 0.06, 0.18, 10, 6), plainMat(4024940, { roughness: 1 }))),
        (L.userData = { y0: -0.02, ph: rnd() * 6, ry: rnd() * 6 }),
        baskets.push(L));
    }
  }
  let basketParts = prefab(baskets[0], baskets.length);
  let gulls = [];
  {
    let u = new BoxGeometry(0.42, 0.015, 0.13);
    u.translate(0.21, 0, 0);
    let R = plainMat(16777215, { roughness: 0.7 }),
      T = plainMat(3818576);
    for (let E = 0; E < 3; E++) {
      let b = new Group();
      (b.add(mesh(blob(0.07, 1, 0.8, 2.2, 0, 0, 0, 8, 6), R, 0, 0, 0, !1, !1)),
        b.add(mesh(new ConeGeometry(0.02, 0.08, 4), plainMat(15902017), 0, 0, 0.18, !1, !1)).children,
        (b.children[1].rotation.x = Math.PI / 2));
      let v = new Group(),
        L = new Group();
      (v.add(mesh(u, R, 0, 0, 0, !1, !1)),
        v.add(mesh(new BoxGeometry(0.1, 0.016, 0.12), T, 0.42, 0, 0, !1, !1)),
        L.add(v.children[0].clone(), v.children[1].clone()),
        (L.scale.x = -1),
        b.add(v, L),
        (b.userData = {
          L: v,
          R: L,
          a: E * 2.1,
          w: (E % 2 ? -1 : 1) * (0.25 + E * 0.05),
          r: 6 + E * 2.5,
          cx: 11 + (E - 1) * 4,
          cz: -4 - E,
          h: 4 + E * 0.6,
          ph: E,
        }),
        gulls.push(b));
    }
  }
  let gullWing = prefab(gulls[0].userData.L, gulls.length * 2);
  gulls[0].remove(gulls[0].userData.L, gulls[0].userData.R);
  let gullBody = prefab(gulls[0], gulls.length),
    wingM = new Matrix4(),
    HALF_TURN = new Matrix4().makeRotationY(Math.PI);
  function fenceRuns() {
    let u = [];
    for (let R in ZONES) {
      let T = ZONES[R];
      if (!has(T.req)) continue;
      let E = [
        [T.x, T.y + T.h, T.x + T.w, T.y + T.h],
        [T.x, T.y + 0.3, T.x, T.y + T.h],
        [T.x + T.w, T.y + 0.3, T.x + T.w, T.y + T.h],
      ];
      for (let [b, v, L, N] of E) {
        let U = Math.round(Math.hypot(L - b, N - v) / 0.5),
          B = [];
        for (let J = 0; J <= U; J++) {
          let tt = b + ((L - b) * J) / U,
            et = v + ((N - v) * J) / U,
            _t = b === L ? (tt === T.x ? -0.2 : 0.2) : 0,
            lt = v === N ? 0.2 : 0,
            k = game.walkable(tt + _t, et + lt);
          (v === N && Object.values(COUNTERS).some((X) => X.qx && has(X.req) && Math.abs(tt - X.qx) < 0.6) && (k = !0),
            k ? (B.length > 1 && u.push(B), (B = [])) : B.push([tt, et]));
        }
        B.length > 1 && u.push(B);
      }
    }
    return u;
  }
  function contactShadow(u, R, T, E) {
    let b = new Mesh(blobGeo, matContact);
    return (b.scale.set(u / 0.85, 1, R / 0.85), b.position.set(T, 0.006, E), (b.renderOrder = 1), b);
  }
  let lanternGeo = (() => {
      let u = [],
        R = blob(0.15, 1, 1.25, 1, 0, -0.24, 0, 14, 10);
      return (
        u.push([R, 0, (T, E, b) => (Math.abs(Math.sin(Math.atan2(b, T) * 4)) > 0.93 ? '#a01818' : '#e8352a')]),
        u.push([xform(new CylinderGeometry(0.09, 0.11, 0.05, 12), (T) => T.makeTranslation(0, -0.06, 0)), '#f2c14e']),
        u.push([xform(new CylinderGeometry(0.11, 0.09, 0.05, 12), (T) => T.makeTranslation(0, -0.42, 0)), '#f2c14e']),
        u.push([xform(new CylinderGeometry(0.008, 0.008, 0.06, 4), (T) => T.makeTranslation(0, -0.01, 0)), '#3a2a1a']),
        u.push([
          xform(new ConeGeometry(0.035, 0.14, 6), (T) => T.makeTranslation(0, -0.51, 0).multiply(new Matrix4().makeRotationX(Math.PI))),
          '#e8352a',
        ]),
        mergeColored(u)
      );
    })(),
    matLantern = new MeshStandardMaterial({ vertexColors: !0, roughness: 0.6, emissive: 16730650, emissiveIntensity: 0.35 });
  function lantern(u, R, T) {
    let E = new Mesh(lanternGeo, matLantern);
    return (
      E.position.set(u, R, T),
      (E.castShadow = !0),
      (E.userData.lantern = Math.random() * 6),
      (E.userData.keep = E.userData.dyn = !0),
      E
    );
  }
  addInst('lantern', new InstancedMesh(weld(lanternGeo), matLantern, 48)).castShadow = !0;
  let lanterns = [],
    tunaBoats = [],
    matPlank = new MeshStandardMaterial({ map: plankTex, roughness: 0.85 });
  // ván cầu tàu: lặp vân gỗ ngay trong toạ độ ảnh để mọi cầu tàu dùng chung một vật liệu
  function plank(w, h, d, repeat, x, y, z) {
    let g = new BoxGeometry(w, h, d),
      a = g.attributes.uv;
    for (let i = 0; i < a.count; i++) a.setY(i, a.getY(i) * repeat);
    return mesh(g, matPlank, x, y, z);
  }
  function buildIsland() {
    (scene.remove(built),
      built.traverse((b) => {
        (b.geometry && !b.userData.keep && b.geometry.dispose(), b.isInstancedMesh && b.dispose());
      }));
    for (let b of buildTex.splice(0)) b.dispose();
    ((built = new Group()), (lanterns.length = tunaBoats.length = 0));
    let u = (...b) => built.add(...b);
    for (let b in ZONES) {
      let v = ZONES[b];
      if (has(v.req)) {
        let L = mesh(
          new BoxGeometry(v.w, 0.12, v.h + (b === 'south' ? 0 : 0.15)),
          v.mud ? matMud : sandMat,
          v.x + v.w / 2,
          0.06,
          v.y + v.h / 2 - (b === 'south' ? 0 : 0.075),
          !1,
          !0,
        );
        (u(L),
          v.mud &&
            ISLE.HOLES &&
            ISLE.HOLES.forEach(([N, U], B) => {
              if (B >= (has('trap1') ? 12 : 8)) return;
              let J = mesh(holeGeo, matHole, N, 0.123, U, !1, !1);
              ((J.rotation.y = B), u(J));
              let tt = mesh(holeRimGeo, matHoleRim, N, 0.12, U, !1, !0);
              ((tt.rotation.y = B * 1.3), u(tt));
            }));
      } else {
        let L = signMesh('', 1, 1),
          N = canvasTex(512, Math.round((512 * v.h) / v.w), (B, J, tt) => {
            (B.clearRect(0, 0, J, tt),
              B.setLineDash([26, 18]),
              (B.lineWidth = 10),
              (B.strokeStyle = '#ffffffb0'),
              roundRect(B, 12, 12, J - 24, tt - 24, 40),
              B.stroke(),
              B.setLineDash([]),
              (B.fillStyle = '#ffffffd8'));
            let et = Math.min(J, tt) * 0.13;
            ((B.font = `800 ${Math.round(et)}px ${FONT}`),
              (B.textAlign = 'center'),
              (B.textBaseline = 'middle'),
              B.fillText(v.name, J / 2, tt / 2 - et * 0.55),
              (B.font = `700 ${Math.round(et * 0.6)}px ${FONT}`),
              B.fillText('Chưa mở', J / 2, tt / 2 + et * 0.55));
          });
        buildTex.push(N);
        let U = new Mesh(new PlaneGeometry(v.w, v.h), new MeshBasicMaterial({ map: N, transparent: !0, depthWrite: !1 }));
        ((U.rotation.x = -Math.PI / 2), U.position.set(v.x + v.w / 2, 0.01, v.y + v.h / 2), u(U));
      }
    }
    for (let b of shopIds) {
      let v = COUNTERS[b];
      if (!has(v.req)) continue;
      let L = WORLD.h + 6 - v.qy,
        N = mesh(new PlaneGeometry(0.95, L), plainMat(14926986, { roughness: 1 }), v.qx, 0.005, v.qy + L / 2 - 0.4, !1, !0);
      ((N.rotation.x = -Math.PI / 2), u(N));
      for (let U in ZONES) {
        let B = ZONES[U];
        if (!has(B.req) || v.qx < B.x || v.qx > B.x + B.w || v.qy < B.y || v.qy > B.y + B.h) continue;
        let J = B.y + B.h - v.qy + 0.4,
          tt = mesh(new PlaneGeometry(0.95, J), N.material, v.qx, 0.125, v.qy - 0.4 + J / 2, !1, !0);
        ((tt.rotation.x = -Math.PI / 2), u(tt));
      }
    }
    if (COUNTERS.tr && has(COUNTERS.tr.req)) {
      let b = canvasTex(
        512,
        64,
        (L, N, U) => {
          ((L.fillStyle = '#7d878c'), L.fillRect(0, 0, N, U), (L.fillStyle = '#6f797e'));
          for (let B = 0; B < 300; B++) L.fillRect(Math.random() * N, Math.random() * U, 2, 2);
          L.fillStyle = '#fff';
          for (let B = 0; B < N; B += 64) L.fillRect(B, U / 2 - 3, 36, 6);
        },
        [8, 1],
      );
      buildTex.push(b);
      let v = mesh(
        new PlaneGeometry(90, 1.4),
        new MeshStandardMaterial({ map: b, roughness: 0.9 }),
        WORLD.w / 2,
        0.13,
        COUNTERS.tr.y + 0.05,
        !1,
        !0,
      );
      ((v.rotation.x = -Math.PI / 2), u(v));
    }
    let R = fenceRuns(),
      T = [];
    for (let b of R) for (let v of b) T.push(v);
    if (T.length) {
      let b = new CylinderGeometry(0.06, 0.07, 0.5, 7);
      b.translate(0, 0.25, 0);
      let v = new InstancedMesh(b, plainMat(12157514), T.length);
      ((v.castShadow = !0),
        (v.receiveShadow = !0),
        T.forEach(([B, J], tt) => {
          (tmpM.makeTranslation(B, 0.1, J), v.setMatrixAt(tt, tmpM));
        }),
        u(v));
      let L = [];
      for (let B of R) for (let J = 0; J < B.length - 1; J++) L.push([B[J], B[J + 1]]);
      let N = new BoxGeometry(1, 0.05, 0.05),
        U = new InstancedMesh(N, plainMat(13671006), L.length * 2);
      ((U.castShadow = !0),
        L.forEach(([B, J], tt) => {
          for (let et of [0.28, 0.46]) {
            let _t = J[0] - B[0],
              lt = J[1] - B[1],
              k = Math.hypot(_t, lt);
            (tmpQ.setFromAxisAngle(new Vector3(0, 1, 0), -Math.atan2(lt, _t)),
              tmpM.compose(new Vector3((B[0] + J[0]) / 2, et, (B[1] + J[1]) / 2), tmpQ, new Vector3(k, 1, 1)),
              U.setMatrixAt(tt * 2 + (et > 0.3 ? 1 : 0), tmpM));
          }
        }),
        u(U));
    }
    for (let b in SPOTS) {
      let v = SPOTS[b];
      if (!has(v.req)) continue;
      u(plank(1.2, 0.1, 2.5, 1.2, v.x, 0.17, 3.55));
      for (let N of [-0.55, 0.55])
        for (let U of [2.4, 3.5, 4.6]) u(mesh(new CylinderGeometry(0.07, 0.07, 0.8, 7), matPost, v.x + N, -0.15, U));
      for (let N of [-0.55, 0.55]) u(mesh(new CylinderGeometry(0.075, 0.075, 0.5, 7), matPost, v.x + N, 0.35, 2.35));
      if (v.item === 'ngu') {
        let N = new Group(),
          U = new Shape();
        (U.moveTo(-1.3, 0), U.lineTo(1, 0), U.quadraticCurveTo(1.6, 0.35, 1.35, 0.75), U.lineTo(-1.3, 0.75), U.closePath());
        let B = new ExtrudeGeometry(U, { depth: 0.9, bevelEnabled: !0, bevelSize: 0.06, bevelThickness: 0.06, bevelSegments: 2 });
        (B.translate(0, 0, -0.45),
          N.add(mesh(B, plainMat(14045007, { roughness: 0.5 }), 0, -0.25, 0)),
          N.add(mesh(new BoxGeometry(2.4, 0.06, 0.8), plainMat(15918792), -0.1, 0.5, 0)),
          N.add(mesh(new BoxGeometry(0.7, 0.5, 0.6), plainMat(16185078), -0.6, 0.78, 0)),
          N.add(mesh(new BoxGeometry(0.75, 0.06, 0.65), plainMat(3108790), -0.6, 1.05, 0)),
          N.add(mesh(new CylinderGeometry(0.03, 0.03, 1.4, 6), matPost, 0.3, 1.2, 0)),
          (N = bake(N, matStatic)),
          N.position.set(v.x + 1.9, 0, 1.9),
          (N.rotation.y = -0.15),
          (N.userData.dyn = !0),
          tunaBoats.push(N),
          u(N));
      }
    }
    for (let b in COUNTERS) {
      let v = COUNTERS[b];
      if (!has(v.req)) continue;
      if (v.truck) {
        let et = mesh(new BoxGeometry(1.2, 0.12, 1), matWood, SLOTS.tr.x, 0.18, SLOTS.tr.y);
        u(et);
        continue;
      }
      if (v.table) {
        u(diningTable(v.x, v.y));
        continue;
      }
      let L = new Group();
      (L.position.set(v.x, 0.12, v.y),
        L.add(mesh(new BoxGeometry(2.3, 0.62, 0.72), matWood, 0, 0.31, 0)),
        L.add(mesh(new BoxGeometry(2.42, 0.07, 0.84), plainMat(14198888), 0, 0.65, 0)));
      for (let et of [-1.12, 1.12]) L.add(mesh(new CylinderGeometry(0.045, 0.05, 1.95, 8), matPost, et, 1.3, -0.4));
      let N = stripeTex(v.stripe || (b === 'c1' ? '#ff5a3c' : '#2f9e5b'), '#fff6e6');
      buildTex.push(N);
      let U = new MeshStandardMaterial({ map: N, roughness: 0.8 }),
        B = mesh(new BoxGeometry(2.6, 0.05, 0.85), U, 0, 2.2, -0.62);
      buildTex.push(U);
      ((B.rotation.x = -0.32), L.add(B));
      let J = mesh(new BoxGeometry(2.6, 0.14, 0.02), U, 0, 2.27, -0.21);
      L.add(J);
      let tt = signMesh(v.name, 1.9, 0.38, { bg: '#7d5226', color: '#fff6dc', size: 0.62, border: '#5a3a18' });
      (tt.position.set(0, 2.62, -0.62), (tt.rotation.x = -0.35), L.add(tt));
      for (let et of [-1.15, 1.15]) L.add(lantern(et, 2.12, -0.24));
      (L.add(contactShadow(3.2, 1.6, 0, -0.05)), u(L));
    }
    for (let b in STATIONS) {
      let v = STATIONS[b];
      if (!has(v.req)) continue;
      let L = new Group();
      L.position.set(v.x, 0.12, v.y);
      let N = getStationFx(b),
        U = v.type || (b === 'canner' ? 'machine' : 'grill');
      if (U === 'grill') {
        (L.add(mesh(new BoxGeometry(1.7, 0.55, 0.85), plainMat(3815994, { roughness: 0.5, metalness: 0.4 }), 0, 0.28, 0)),
          N.glow.position.set(0, 0.57, 0),
          L.add(N.glow));
        for (let B = -3; B <= 3; B++)
          L.add(mesh(new BoxGeometry(0.02, 0.02, 0.75), plainMat(11184810, { metalness: 0.8, roughness: 0.3 }), B * 0.22, 0.6, 0));
        for (let B of [-0.75, 0.75]) L.add(mesh(new CylinderGeometry(0.03, 0.03, 0.3, 6), plainMat(2236962), B, 0, 0.35));
        L.add(contactShadow(2.4, 1.5, 0, 0));
      } else if (U === 'pot') {
        (L.add(mesh(new CylinderGeometry(0.62, 0.68, 0.42, 20), plainMat(8014382, { roughness: 0.9 }), 0, 0.21, 0)),
          N.glow.position.set(0, 0.2, 0.52),
          N.glow.scale.set(0.45, 4, 0.2),
          L.add(N.glow),
          L.add(
            mesh(
              new CylinderGeometry(0.55, 0.48, 0.5, 22, 1, !0),
              plainMat(10134440, { metalness: 0.7, roughness: 0.35, side: DoubleSide }),
              0,
              0.67,
              0,
            ),
          ),
          L.add(mesh(new CylinderGeometry(0.5, 0.5, 0.03, 22), plainMat(14212576, { metalness: 0.6, roughness: 0.3 }), 0, 0.82, 0)),
          L.add(mesh(blob(0.06, 1, 0.7, 1, 0, 0.86, 0, 10, 6), plainMat(2763306))));
        for (let B of [-1, 1]) {
          let J = mesh(new TorusGeometry(0.08, 0.018, 6, 10, Math.PI), plainMat(2763306), B * 0.57, 0.8, 0);
          ((J.rotation.y = Math.PI / 2), L.add(J));
        }
        L.add(contactShadow(2, 1.8, 0, 0));
      } else {
        (L.add(
          mesh(
            new BoxGeometry(1.5, 1.1, 0.9),
            plainMat(b === 'canner' && theme === 1 ? 7315140 : 5991288, { roughness: 0.45, metalness: 0.3 }),
            0,
            0.75,
            -0.2,
          ),
        ),
          L.add(mesh(new BoxGeometry(1.2, 0.35, 0.05), plainMat(10466243, { roughness: 0.2, metalness: 0.2 }), 0, 0.95, 0.27)),
          L.add(mesh(new BoxGeometry(2.5, 0.12, 0.5), plainMat(2763306, { roughness: 0.6 }), 0, 0.42, 0.25)),
          L.add(mesh(new BoxGeometry(2.5, 0.42, 0.06), plainMat(9080724), 0, 0.2, 0.25)),
          N.light.position.set(0.5, 1.15, 0.27),
          L.add(N.light));
        let B = signMesh(v.sign || 'Đóng hộp', 1.2, 0.3, {
          bg: theme === 1 ? '#8fd3ff' : '#ffb703',
          color: theme === 1 ? '#0d3550' : '#3a2a00',
          size: 0.7,
        });
        (B.position.set(0, 1.45, 0.06), L.add(B), L.add(contactShadow(3.2, 1.7, 0, 0)));
      }
      u(L);
    }
    if (SLOTS.ord && has(SLOTS.ord.req)) {
      let b = SLOTS.ord,
        v = new Group();
      v.position.set(b.x, 0.12, b.y - 0.55);
      for (let N of [-0.55, 0.55]) v.add(mesh(new CylinderGeometry(0.04, 0.05, 1.5, 7), matPost, N, 0.75, 0));
      let L = signMesh('ĐƠN HÀNG', 1.3, 0.75, { bg: '#2f4a3a', color: '#fff6dc', size: 0.32, border: '#7d5226' });
      (L.position.set(0, 1.15, 0.05),
        v.add(L),
        v.add(mesh(new BoxGeometry(1.35, 0.8, 0.05), matWood, 0, 1.15, 0)),
        u(v),
        u(mesh(new CylinderGeometry(0.5, 0.5, 0.05, 20), plainMat(14198888), b.x, 0.15, b.y, !1, !0)));
    }
    for (let b in ISLE.BOATS || {}) {
      if (!has(b)) continue;
      let v = ISLE.BOATS[b];
      u(plank(1.3, 0.1, 3.4, 1.6, v.x, 0.17, 3.1));
      for (let N of [-0.6, 0.6]) for (let U of [1.6, 2.8, 4]) u(mesh(new CylinderGeometry(0.07, 0.07, 0.8, 7), matPost, v.x + N, -0.15, U));
      if (isNight)
        for (let N of [1.6, 3.4])
          (u(mesh(new CylinderGeometry(0.04, 0.04, 1.2, 6), matPost, v.x + 0.6, 0.75, N)), u(lantern(v.x + 0.6, 1.45, N)));
    }
    for (let b in SLOTS) {
      let v = SLOTS[b];
      if (
        !(!has(v.req) || v.kind === 'counter' || v.kind === 'table' || v.kind === 'order') &&
        (u(mesh(new BoxGeometry(1.05, 0.08, 0.8), matWood, v.x, 0.16, v.y, !1, !0)), v.label)
      ) {
        let L = signMesh(v.label, 1.4, 0.26, { color: '#7a5a2a', size: 0.75 });
        ((L.rotation.x = -Math.PI / 2), L.position.set(v.x, 0.13, v.y + 0.62), u(L));
      }
    }
    for (let b of shopIds) {
      let v = SLOTS[b];
      if (!v || !has(v.req) || !v.label) continue;
      let L = signMesh(v.label, 1.6, 0.28, { color: '#7a5a2a', size: 0.75 });
      ((L.rotation.x = -Math.PI / 2), L.position.set(v.x, 0.13, v.y - 0.45), u(L));
    }
    if (SLOTS.ord && has(SLOTS.ord.req)) {
      let b = signMesh(SLOTS.ord.label, 1.6, 0.28, { color: '#7a5a2a', size: 0.75 });
      ((b.rotation.x = -Math.PI / 2), b.position.set(SLOTS.ord.x, 0.13, SLOTS.ord.y + 0.72), u(b));
    }
    if (isNight)
      for (let [b, v, L] of [
        [6.3, 5.3, 'base'],
        [15.7, 5.3, 'base'],
        [6.3, 14.6, 'base'],
        [16.3, 5.3, 'east'],
        [20.7, 5.3, 'east'],
        [20.7, 13, 'east'],
        [1.3, 5.3, 'west'],
        [6.3, 15.4, 'south'],
        [15.7, 15.4, 'south'],
      ])
        ZONES[L] && has(ZONES[L].req) && (u(mesh(new CylinderGeometry(0.045, 0.05, 1.6, 6), matPost, b, 0.9, v)), u(lantern(b, 1.75, v)));
    let E = new BoxGeometry(0.5, 0.5, 0.5);
    for (let [b, v, L] of [
      [6.6, 5.2, 'base'],
      [15.4, 14.4, 'base'],
      [20.5, 14.3, 'east'],
      [1.6, 14.3, 'west'],
      [15.3, 15.6, 'south'],
    ])
      ZONES[L] && !ZONES[L].mud && has(ZONES[L].req) && u(mesh(E, matWood, b, 0.37, v));
    for (let [b, v, L] of [
      [6.5, 14.4, 'base'],
      [20.6, 4.9, 'east'],
    ])
      ZONES[L] &&
        !ZONES[L].mud &&
        has(ZONES[L].req) &&
        u(mesh(new CylinderGeometry(0.22, 0.22, 0.55, 12), plainMat(3960474, { roughness: 0.5 }), b, 0.4, v));
    // gộp mọi thứ đứng yên thành vài lệnh vẽ, đèn lồng tách riêng vì còn đung đưa
    built = bake(built, matStatic);
    for (let b of built.children.filter((x) => x.userData.lantern != null)) {
      built.remove(b);
      lanterns.push({ x: b.position.x, y: b.position.y, z: b.position.z, ph: b.userData.lantern });
    }
    scene.add(built);
    syncPads();
  }
  let stationFx = {};
  function getStationFx(u) {
    if (stationFx[u]) return stationFx[u];
    let R = new Mesh(
      new BoxGeometry(1.5, 0.04, 0.7),
      new MeshStandardMaterial({ color: 3806472, emissive: 16734736, emissiveIntensity: 0.3, roughness: 0.9 }),
    );
    R.userData.keep = R.userData.dyn = !0;
    let T = new Mesh(
      new SphereGeometry(0.06, 10, 8),
      new MeshStandardMaterial({ color: 4460817, emissive: 16722474, emissiveIntensity: 0.5 }),
    );
    T.userData.keep = T.userData.dyn = !0;
    let E = [];
    for (let b = 0; b < 10; b++) E.push(b / 10);
    return (stationFx[u] = { glow: R, light: T, smoke: E });
  }
  function diningTable(u, R) {
    let T = new Group();
    (T.position.set(u, 0.12, R),
      T.add(mesh(new CylinderGeometry(0.62, 0.6, 0.06, 22), matWood, 0, 0.62, 0)),
      T.add(mesh(new TorusGeometry(0.61, 0.025, 6, 26), matPost, 0, 0.62, 0)).children,
      (T.children[1].rotation.x = Math.PI / 2),
      T.add(mesh(new CylinderGeometry(0.06, 0.09, 0.6, 8), matPost, 0, 0.3, 0)),
      T.add(mesh(new CylinderGeometry(0.3, 0.32, 0.04, 14), matPost, 0, 0.02, 0)));
    for (let [E, b] of [
      [0, 0.8],
      [0.72, 0.35],
      [-0.72, 0.35],
    ])
      (T.add(mesh(new CylinderGeometry(0.17, 0.15, 0.05, 12), plainMat(12597547), E, 0.34, b)),
        T.add(mesh(new CylinderGeometry(0.03, 0.04, 0.32, 6), matPost, E, 0.16, b)));
    return (
      isNight &&
        T.add(
          mesh(
            new CylinderGeometry(0.05, 0.06, 0.09, 10),
            plainMat(16773320, { emissive: 16756800, emissiveIntensity: 1.6 }),
            0.25,
            0.7,
            -0.2,
          ),
        ),
      T.add(contactShadow(1.9, 1.9, 0, 0.1)),
      T
    );
  }
  let mudTex = canvasTex(
    256,
    256,
    (u, R, T) => {
      ((u.fillStyle = '#6b5638'), u.fillRect(0, 0, R, T));
      for (let E = 0; E < 2500; E++)
        ((u.fillStyle = Math.random() < 0.5 ? '#5a4630' : '#7e6846'),
          (u.globalAlpha = 0.5),
          u.beginPath(),
          u.arc(Math.random() * R, Math.random() * T, 1 + Math.random() * 4, 0, 7),
          u.fill());
      u.globalAlpha = 1;
      for (let E = 0; E < 14; E++) {
        ((u.strokeStyle = '#4a3a26'), (u.lineWidth = 1.5), u.beginPath());
        let b = Math.random() * R,
          v = Math.random() * T;
        u.moveTo(b, v);
        for (let L = 0; L < 6; L++) ((b += (Math.random() - 0.5) * 30), (v += (Math.random() - 0.5) * 30), u.lineTo(b, v));
        u.stroke();
      }
    },
    [1, 1],
  );
  mudTex.wrapS = mudTex.wrapT = RepeatWrapping;
  let matMud = groundMat(mudTex, null, 0.4, !1);
  ((matMud.roughness = 0.45), matMud.color.set(13154464));
  let holeGeo = new CircleGeometry(0.16, 14);
  holeGeo.rotateX(-Math.PI / 2);
  let matHole = new MeshBasicMaterial({ color: 1840140 }),
    holeRimGeo = new TorusGeometry(0.19, 0.045, 5, 14);
  (holeRimGeo.rotateX(Math.PI / 2), holeRimGeo.scale(1, 0.6, 1));
  let matHoleRim = plainMat(5916208, { roughness: 1 }),
    mudWater = (() => {
      let u = Object.values(ZONES).find((T) => T.mud);
      if (!u) return null;
      let R = new Mesh(
        new PlaneGeometry(u.w, u.h),
        new MeshStandardMaterial({ color: 5208686, transparent: !0, opacity: 0, roughness: 0.15, metalness: 0.1, depthWrite: !1 }),
      );
      return (
        (R.rotation.x = -Math.PI / 2),
        R.position.set(u.x + u.w / 2, 0.13, u.y + u.h / 2),
        (R.renderOrder = 3),
        scene.add(R),
        (R.userData.z = u),
        R
      );
    })(),
    mudLevel = 1,
    nightLamps = [];
  if (isNight)
    for (let [u, R, T, E] of [
      [13.4, 9.6, 16747066, 9],
      [11, 13, 16760944, 7],
      [18.6, 10, 16756832, 9],
      [11, 19.5, 16760944, 7],
      [18.6, 16.5, 16751184, 7],
    ].slice(0, isSmall ? 4 : 5)) {
      let b = new PointLight(T, E, 7.5, 1.6);
      (b.position.set(u, 2.2, R), scene.add(b), nightLamps.push(b));
    }
  let padMeshes = {},
    padGeo = new PlaneGeometry(1.36, 1.36);
  function drawPadTex(u, R, T, E, b, v, L) {
    u.clearRect(0, 0, R, T);
    let N = game.padLocked(E);
    (N && (L = !1),
      L &&
        !N &&
        (u.save(),
        (u.shadowColor = 'rgba(255,227,107,0.9)'),
        (u.shadowBlur = 18),
        roundRect(u, 14, 14, R - 28, T - 28, 30),
        (u.strokeStyle = 'rgba(255,227,107,0.7)'),
        (u.lineWidth = 6),
        u.stroke(),
        u.restore()));
    {
      let tt = u.createLinearGradient(0, 10, 0, T - 10);
      (tt.addColorStop(0, N ? 'rgba(60,60,70,0.45)' : 'rgba(34,78,98,0.62)'),
        tt.addColorStop(1, N ? 'rgba(30,30,38,0.4)' : 'rgba(14,36,48,0.62)'),
        roundRect(u, 10, 10, R - 20, T - 20, 34),
        (u.fillStyle = tt),
        u.fill());
    }
    if (b > 0) {
      (u.save(), roundRect(u, 10, 10, R - 20, T - 20, 34), u.clip());
      let tt = ((T - 20) * b) / v,
        et = u.createLinearGradient(0, T - 10 - tt, 0, T - 10);
      (et.addColorStop(0, 'rgba(110,222,170,0.95)'),
        et.addColorStop(1, 'rgba(40,150,105,0.95)'),
        (u.fillStyle = et),
        u.fillRect(0, T - 10 - tt, R, tt),
        (u.fillStyle = 'rgba(255,255,255,0.35)'),
        u.fillRect(0, T - 10 - tt, R, 4),
        u.restore());
    }
    (u.setLineDash([22, 12]),
      (u.lineWidth = 8),
      (u.strokeStyle = N ? 'rgba(255,255,255,0.35)' : L ? '#ffffff' : 'rgba(255,255,255,0.6)'),
      roundRect(u, 14, 14, R - 28, T - 28, 30),
      u.stroke(),
      u.setLineDash([]),
      (u.textAlign = 'center'),
      (u.textBaseline = 'middle'),
      (u.fillStyle = '#fff'));
    let [U, B] = game.labelOf(E).split('|');
    if (
      ((u.font = `800 ${R * 0.15}px ${FONT}`),
      (u.shadowColor = 'rgba(0,0,0,0.35)'),
      (u.shadowOffsetY = 3),
      u.fillText(U, R / 2, T * 0.27),
      u.fillText(B || '', R / 2, T * 0.45),
      (u.shadowColor = 'transparent'),
      (u.shadowOffsetY = 0),
      game.padLocked(E))
    ) {
      ((u.font = `800 ${R * 0.12}px ${FONT}`),
        (u.fillStyle = '#ffe9a8'),
        u.fillText(`Mở thêm ${game.needMore(E)} ô`, R / 2, T * 0.66),
        u.fillText('để nâng tiếp', R / 2, T * 0.8));
      return;
    }
    ((u.font = `800 ${R * 0.2}px ${FONT}`),
      (u.fillStyle = L ? '#ffe36b' : '#ffffff'),
      (u.lineWidth = 8),
      (u.strokeStyle = 'rgba(0,0,0,0.25)'));
    let J = fmt(v - b);
    (u.strokeText(J, R / 2, T * 0.72), u.fillText(J, R / 2, T * 0.72));
  }
  function syncPads() {
    for (let u in padMeshes) {
      let R = padMeshes[u];
      game.padVisible(PADS.find((T) => T.id === u)) || (scene.remove(R.m), R.tex.dispose(), R.m.material.dispose(), delete padMeshes[u]);
    }
    for (let u of PADS)
      if (game.padVisible(u) && !padMeshes[u.id]) {
        let R = canvasTex(256, 256, () => {}),
          T = new Mesh(padGeo, new MeshBasicMaterial({ map: R, transparent: !0, depthWrite: !1, toneMapped: !1 }));
        ((T.rotation.x = -Math.PI / 2),
          T.position.set(u.x, 0.135, u.y),
          (T.renderOrder = 2),
          scene.add(T),
          (padMeshes[u.id] = { m: T, tex: R, key: '', born: performance.now() }));
      }
  }
  function updatePads(u) {
    let R = game.S;
    for (let T of PADS) {
      let E = padMeshes[T.id];
      if (!E) continue;
      let b = price(T),
        v = R.paid[T.id] || 0,
        L = R.money + v >= b,
        N = game.labelOf(T) + game.needMore(T) + fmt(b - v) + '|' + Math.round((v / b) * 60) + '|' + L + '|' + fontVer;
      N !== E.key && ((E.key = N), drawPadTex(E.tex.userData.g, 256, 256, T, v, b, L), (E.tex.needsUpdate = !0));
      let U = (performance.now() - E.born) / 1e3,
        B = U < 0.6 ? 1 - Math.cos((U / 0.6) * Math.PI * 2.5) * Math.exp(-U * 6) * (1 - U / 0.6) : 1,
        J = (L ? 1 + Math.sin(u * 5) * 0.04 : 1) * Math.max(0.05, Math.min(1.3, U < 0.15 ? (U / 0.15) * 1.2 : B));
      E.m.scale.set(J, J, 1);
    }
  }
  let truckTex;
  let putSmoke;
  let hero = makePerson(16734780, 2965084, { hat: 16773569, outline: !0, hero: !0, strap: 4891608 }),
    fisherViews = {},
    carrierViews = {},
    customerViews = new Map(),
    SHIRTS = [15228277, 15902017, 6000111, 9333718, 4175499, 14711359, 14045083, 4891576],
    customerPool = [],
    cashierViews = {},
    pickRandom = (u) => u[Math.floor(Math.random() * u.length)],
    truckView = (() => {
      let u = new Group();
      (u.add(mesh(new BoxGeometry(0.95, 0.85, 1), plainMat(3108790, { roughness: 0.4 }), -1.05, 0.65, 0)),
        u.add(mesh(new BoxGeometry(0.3, 0.35, 0.86), plainMat(12576498, { roughness: 0.1, metalness: 0.3 }), -1.45, 0.82, 0)));
      let R = canvasTex(256, 128, (E, b, v) => {
          ((E.fillStyle = '#f7f7f7'),
            E.fillRect(0, 0, b, v),
            (E.fillStyle = '#d23c3c'),
            E.fillRect(0, v * 0.62, b, v * 0.16),
            (E.font = `800 ${v * 0.36}px ${FONT}`),
            (E.textAlign = 'center'),
            (E.textBaseline = 'middle'),
            E.fillText(ISLE.truckLabel || 'CÁ HỘP', b / 2, v * 0.35));
        }),
        T = mesh(
          new BoxGeometry(2.1, 1.15, 1.05),
          [
            plainMat(15658734),
            plainMat(15658734),
            plainMat(16053492),
            plainMat(15658734),
            new MeshStandardMaterial({ map: R, roughness: 0.6 }),
            new MeshStandardMaterial({ map: R, roughness: 0.6 }),
          ],
          0.45,
          0.8,
          0,
        );
      u.add(T);
      for (let E of [-1.1, -0.1, 1])
        for (let b of [-0.5, 0.5]) {
          let v = mesh(new CylinderGeometry(0.2, 0.2, 0.14, 14), plainMat(2236962), E, 0.2, b);
          ((v.rotation.x = Math.PI / 2), u.add(v));
        }
      truckTex = R;
      u = bake(u, matStatic);
      return ((u.visible = !1), scene.add(u), u);
    })(),
    goalArrow = (() => {
      let u = new Shape();
      (u.moveTo(0, 0),
        u.lineTo(-0.42, 0.45),
        u.lineTo(-0.17, 0.45),
        u.lineTo(-0.17, 0.95),
        u.lineTo(0.17, 0.95),
        u.lineTo(0.17, 0.45),
        u.lineTo(0.42, 0.45),
        u.closePath());
      let R = new ExtrudeGeometry(u, { depth: 0.14, bevelEnabled: !0, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 2 });
      R.translate(0, 0, -0.07);
      let T = mesh(R, plainMat(16765503, { emissive: 9067008, emissiveIntensity: 0.45, roughness: 0.35 })),
        E = new Group();
      return (E.add(T), scene.add(E), E);
    })(),
    dirArrow = (() => {
      let u = new Shape();
      (u.moveTo(0, 0.5), u.lineTo(-0.3, 0), u.lineTo(0.3, 0), u.closePath());
      let R = new Mesh(new ShapeGeometry(u), new MeshBasicMaterial({ color: 16765503, transparent: !0, opacity: 0.9, depthWrite: !1 }));
      return ((R.rotation.x = -Math.PI / 2), scene.add(R), R);
    })(),
    spotRings = {},
    ringGeo = new RingGeometry(0.42, 0.52, 32),
    smokeTex = canvasTex(64, 64, (u) => {
      let R = u.createRadialGradient(32, 32, 2, 32, 32, 30);
      (R.addColorStop(0, 'rgba(255,255,255,0.9)'), R.addColorStop(1, 'rgba(255,255,255,0)'), (u.fillStyle = R), u.fillRect(0, 0, 64, 64));
    }),
    overlay = document.createElement('div');
  ((overlay.id = 'ov3d'), document.body.appendChild(overlay));
  // Nhãn chữ nổi. Mỗi loại nhãn có nhóm thẻ riêng, nên một nhãn biến mất không làm các nhãn khác
  // phải viết lại nội dung. ratio (0..1) là phần vòng tròn đã đầy, chỉ đổi biến CSS --p.
  const PIE = '<i></i>';
  let labelPools = {};
  {
    // khói bếp: tấm ảnh luôn quay mặt về máy quay, độ sáng và độ mờ nằm trong màu của từng bản
    let m = new MeshBasicMaterial({ map: smokeTex, transparent: !0, depthWrite: !1 });
    m.onBeforeCompile = (q) => {
      q.fragmentShader = q.fragmentShader.replace('#include <color_fragment>', 'diffuseColor.rgb *= vColor.r; diffuseColor.a *= vColor.g;');
    };
    addInst('smoke', new InstancedMesh(new PlaneGeometry(1, 1), m, 64)).setColorAt(0, new Color());
    putSmoke = (x, y, z, size, gray, alpha) => {
      let n = instN.smoke || 0;
      if (n >= 64 || !seen(x, y, z, 1)) return;
      instN.smoke = n + 1;
      (tmpM.compose(tmpV.set(x, y, z), camera.quaternion, tmpS.set(size, size, 1)), inst.smoke.setMatrixAt(n, tmpM));
      inst.smoke.setColorAt(n, tmpC.setRGB(gray, alpha, 0));
    };
  }
  function label(u, R, T, E, b, ratio) {
    if ((tmpV.set(T, E, b).project(camera), tmpV.z > 1 || tmpV.x < -1.2 || tmpV.x > 1.2 || tmpV.y < -1.2 || tmpV.y > 1.2)) return;
    let k = u.split(' ', 1)[0],
      g = labelPools[k] || (labelPools[k] = { n: 0, list: [] }),
      v = g.list[g.n++];
    if (!v) {
      v = { el: document.createElement('div'), cls: null, html: null, at: null, p: -1, pie: null, shown: !0 };
      (overlay.appendChild(v.el), g.list.push(v));
    }
    if (v.cls !== u) v.el.className = v.cls = u;
    if (v.html !== R) ((v.el.innerHTML = v.html = R), (v.p = -1), (v.pie = v.el.querySelector('i')));
    if (ratio != null) {
      let p = Math.round(ratio * 50) * 2;
      p !== v.p && (v.pie.style.setProperty('--p', p + '%'), (v.p = p));
    }
    v.shown || ((v.shown = !0), (v.el.style.display = ''));
    let at = `translate(${(((tmpV.x + 1) / 2) * viewW).toFixed(1)}px,${(((1 - tmpV.y) / 2) * viewH).toFixed(1)}px)`;
    at !== v.at && (v.el.style.transform = v.at = at);
  }
  let camAt = new Vector3(game.player.x, 0, game.player.y);
  // Kiểu dáng của mọi người trong game. Khách chỉ có một số kiểu chọn sẵn để dựng trước lúc máy rảnh,
  // tránh khựng hình mỗi khi có khách mới bước vào.
  const PANTS = [3490650, 7031338, 2771514, 4864602],
    HAIR = [2825494, 1709072, 4861468],
    SHOES = [3877408, 9067066, 2763306],
    HATS = [15983014, 15785134, 16247236, 15258522],
    STRAPS = [14240330, 3832789, 3120731, 14715434, 10177241],
    // mỗi màu áo có đủ mặt, phần còn lại ngẫu nhiên
    CUSTOMER_LOOKS = Array.from({ length: 14 }, (_, i) => [
      SHIRTS[i % SHIRTS.length],
      pickRandom(PANTS),
      { hat: pickRandom(HATS), strap: pickRandom(STRAPS), hair: pickRandom(HAIR), shoe: pickRandom(SHOES) },
    ]),
    DINER_LOOKS = Array.from({ length: 8 }, (_, i) => [SHIRTS[i], pickRandom(PANTS), { hair: pickRandom(HAIR), shoe: pickRandom(SHOES) }]),
    WAITER_LOOK = [16185078, 2237742, { apron: 2829099, hair: 1709072 }],
    CARRIER_LOOK = [4175499, 3490650, { apron: 16777215 }],
    CASHIER_LOOK = [16763210, 3490650, { apron: 16774108, hat: 16247236, strap: 14698298 }],
    CRABBER_LOOK = [7309898, 3815978, { hat: 15258522, strap: 3832789, shoe: 2763306 }],
    fisherLook = (k) => [
      { A: 4612478, B: 8018492, C: 5926476, D: 9062974, E: 4151914 }[k] || 4612478,
      2829104,
      { hat: 15653791, fisher: !0, hair: 4867136 },
    ];
  let frameDt = 1 / 60;
  function updateCamera(u) {
    if (window.__cam) {
      let et = window.__cam;
      ((camera.aspect = viewW / viewH),
        camera.position.set(et[0], et[1], et[2]),
        camera.lookAt(et[3], et[4], et[5]),
        camera.updateProjectionMatrix());
      return;
    }
    let R = viewW / viewH;
    camera.aspect = R;
    let T = MathUtils.degToRad(camera.fov),
      E = 2 * Math.atan(Math.tan(T / 2) * R),
      b = R < 1 ? 8.2 : Math.min(18, 10 * R),
      v = R < 1 ? 9.5 : 10.5,
      L = Math.max(b / 2 / Math.tan(E / 2), v / 2 / Math.tan(T / 2)) * 1.05 * (window.__zoom || 1),
      N = Math.tan(E / 2) * L,
      U = game.player.x,
      B = game.player.y - 0.4;
    ((U = N * 2 >= WORLD.w ? WORLD.w / 2 : Math.max(N - 0.5, Math.min(WORLD.w - N + 0.5, U))),
      (B = Math.max(4.2, Math.min(WORLD.h - 4, B))));
    let J = u ? 1 : 1 - Math.pow(0.9, frameDt * 60); // bám theo như nhau ở mọi tốc độ khung hình
    ((camAt.x += (U - camAt.x) * J), (camAt.z += (B - camAt.z) * J));
    let tt = MathUtils.degToRad(50);
    (camera.position.set(camAt.x, Math.sin(tt) * L, camAt.z + Math.cos(tt) * L),
      camera.lookAt(camAt.x, 0, camAt.z),
      shake > 0 && ((camera.position.x += (Math.random() - 0.5) * shake * 0.5), (camera.position.y += (Math.random() - 0.5) * shake * 0.3)),
      camera.updateProjectionMatrix(),
      sun.position.set(camAt.x - 9, 20, camAt.z + 8),
      sun.target.position.set(camAt.x, 0, camAt.z),
      waterU.uCam.value.copy(camera.position));
  }
  let onResize = () => {
    ((viewW = innerWidth), (viewH = innerHeight), renderer.setSize(viewW, viewH), updateCamera(!0));
  };
  addEventListener('resize', onResize);
  let stepTex = canvasTex(64, 128, (u, R, T) => {
      (u.clearRect(0, 0, R, T),
        (u.fillStyle = 'rgba(60,40,20,1)'),
        (u.filter = 'blur(3px)'),
        u.beginPath(),
        u.ellipse(32, 42, 17, 30, 0, 0, 7),
        u.fill(),
        u.beginPath(),
        u.ellipse(32, 100, 13, 18, 0, 0, 7),
        u.fill());
    }),
    stepGeo = new PlaneGeometry(0.1, 0.19);
  (stepGeo.rotateX(-Math.PI / 2),
    (inst.step = new InstancedMesh(
      stepGeo,
      new MeshBasicMaterial({ map: stepTex, transparent: !0, opacity: 0.22, depthWrite: !1, polygonOffset: !0, polygonOffsetFactor: -1 }),
      160,
    )),
    (inst.step.frustumCulled = !1),
    (inst.step.renderOrder = 1),
    scene.add(inst.step));
  let steps = [],
    stepOf = new Map(),
    stepHeight = (u, R) => {
      for (let T in ZONES) {
        let E = ZONES[T];
        if (has(E.req) && u > E.x && u < E.x + E.w && R > E.y - 0.1 && R < E.y + E.h) return 0.122;
      }
      return R > WORLD.shore - 0.2 && R < WORLD.shore + 0.6 ? 0 : null;
    };
  function trackSteps(u, R, T, E) {
    let b = stepOf.get(u);
    b || ((b = { x: R, z: T, d: 0, side: 1 }), stepOf.set(u, b));
    let v = Math.hypot(R - b.x, T - b.z);
    if (((b.x = R), (b.z = T), !(v > 1) && ((b.d += v), b.d > 0.3))) {
      ((b.d = 0), (b.side = -b.side));
      let L = stepHeight(R, T);
      if (L == null) return;
      let N = u.rotation.y;
      (steps.push({ x: R + Math.cos(N) * 0.07 * b.side, z: T - Math.sin(N) * 0.07 * b.side, y: L, a: N, t: 0 }),
        steps.length > 150 && steps.shift());
    }
  }
  function drawSteps(u) {
    for (let R = steps.length - 1; R >= 0; R--) {
      let T = steps[R];
      if (((T.t += u), T.t > 6)) {
        steps.splice(R, 1);
        continue;
      }
      let E = T.t > 4 ? 1 - (T.t - 4) / 2 : 1;
      put('step', T.x, T.y + 0.002, T.z, T.a, 0, 0, 0.4 + E * 0.6);
    }
  }
  let parts = [];
  function emit(u, R, T, E, b, v = {}) {
    for (let L = 0; L < b && parts.length < 420; L++) {
      let N = Math.random() * Math.PI * 2,
        U = (v.spread || 1) * (0.4 + Math.random() * 0.6);
      parts.push({
        k: u,
        x: R,
        y: T,
        z: E,
        vx: Math.cos(N) * U,
        vy: (v.up || 1) * (0.7 + Math.random() * 0.6),
        vz: Math.sin(N) * U,
        t: 0,
        life: (v.life || 0.6) * (0.7 + Math.random() * 0.5),
        s: v.s || 1,
        c: v.c,
        g: v.g ?? 0,
      });
    }
  }
  function drawParts(u) {
    for (let R = parts.length - 1; R >= 0; R--) {
      let T = parts[R];
      if (((T.t += u), T.t >= T.life)) {
        ((parts[R] = parts[parts.length - 1]), parts.pop());
        continue;
      }
      ((T.vy -= T.g * u), (T.x += T.vx * u), (T.y += T.vy * u), (T.z += T.vz * u));
      let E = T.t / T.life;
      if (T.k === 'dust') ((T.vx *= 0.94), (T.vz *= 0.94), putPuff(T.x, T.y, T.z, T.s * (0.6 + E * 1.2) * (1 - E * E), T.c));
      else if (T.k === 'drop') {
        if (T.y < 0.02) {
          T.life = 0;
          continue;
        }
        putPuff(T.x, T.y, T.z, T.s * (1 - E * 0.5), T.c);
      } else putSpark(T.x, T.y, T.z, T.s * (1 - E) * (0.8 + Math.sin(T.t * 30) * 0.3), T.c);
    }
  }
  let dustT = 0,
    lastMoney = -1,
    lastFishT = {},
    DUST = ['#ead2a0', '#e2c58c', '#f1dfb6'],
    dinerViews = new Map(),
    dinerPool = [],
    crabberViews = {},
    boatViews = {};
  function makeBoat() {
    let u = new Group(),
      R = new Shape();
    (R.moveTo(-1.3, 0), R.lineTo(1, 0), R.quadraticCurveTo(1.6, 0.35, 1.35, 0.75), R.lineTo(-1.3, 0.75), R.closePath());
    let T = new ExtrudeGeometry(R, { depth: 0.9, bevelEnabled: !0, bevelSize: 0.06, bevelThickness: 0.06, bevelSegments: 2 });
    (T.translate(0, 0, -0.45),
      u.add(mesh(T, plainMat(3108790, { roughness: 0.5 }), 0, -0.25, 0)),
      u.add(mesh(new BoxGeometry(2.4, 0.06, 0.8), plainMat(15918792), -0.1, 0.5, 0)),
      u.add(mesh(new BoxGeometry(0.7, 0.5, 0.6), plainMat(16185078), -0.6, 0.78, 0)),
      u.add(mesh(new BoxGeometry(0.75, 0.06, 0.65), plainMat(14045007), -0.6, 1.05, 0)),
      u.add(mesh(new CylinderGeometry(0.03, 0.03, 1.4, 6), matPost, 0.3, 1.2, 0)));
    for (let E of [-1, 1])
      u.add(mesh(blob(0.07, 1, 1, 1, 0.9, 0.35, E * 0.47, 8, 6), plainMat(16777215, { emissive: 16777215, emissiveIntensity: 0.15 })));
    return (isNight && u.add(lantern(0.3, 1.9, 0)), (u = bake(u, matStatic)), scene.add(u), u);
  }
  let smooth = (u) => u * u * (3 - 2 * u);
  function drawIslandExtras(u, R) {
    let T = game.S;
    if (mudWater) {
      let v = game.tideInfo();
      ((mudLevel += ((v.low ? 0 : 1) - mudLevel) * Math.min(1, u * 1.5)),
        (mudWater.material.opacity = 0.78 * mudLevel),
        (mudWater.position.y = 0.122 + 0.025 * mudLevel + Math.sin(R * 1.3) * 0.004 * mudLevel),
        (mudWater.visible = mudLevel > 0.02));
      let L = mudWater.userData.z;
      label(
        v.low ? 'tide tideL' : 'tide',
        v.low ? `Nước ròng: nhặt cua! ${Math.ceil(v.left)}s` : `Nước lên, ròng sau ${Math.ceil(v.left)}s`,
        L.x + L.w / 2,
        0.9,
        L.y + 0.6,
      );
      for (let U of game.crabs()) {
        let B = Math.min(1, U.t / 0.35),
          J = Math.sin(R * 9 + U.h * 2),
          tt = Math.sin(R * 1.7 + U.h) * 0.12 * B;
        (put('cua', U.x + tt, 0.07 + B * 0.09 + Math.abs(J) * 0.01, U.y, U.h + J * 0.15, 0, J * 0.05),
          U.t < 0.4 && emit('dust', U.x, 0.15, U.y, 1, { spread: 0.25, up: 0.4, life: 0.4, s: 0.7, c: '#6b5638' }));
      }
      let N = game.crabbers();
      for (let U in N) {
        crabberViews[U] || (crabberViews[U] = makePerson(...CRABBER_LOOK));
        let B = N[U],
          J = crabberViews[U];
        (posePerson(J, B.x, B.y, u, B.stack.length > 0), drawCarried(J, B.stack), trackSteps(J, B.x, B.y, u));
      }
    }
    if (SLOTS.ord && has(SLOTS.ord.req)) {
      let v = game.order(),
        L = SLOTS.ord;
      v
        ? label(
            v.left < 15 ? 'order orderU' : 'order',
            `<b class="it it-${v.t}"></b>${v.got}/${v.n}<small>${Math.ceil(v.left)}s · thưởng x${v.mult}</small>`,
            L.x,
            2.2,
            L.y - 0.55,
          )
        : label('order', 'Chờ đơn mới', L.x, 2.2, L.y - 0.55);
    }
    if (tableIds.length) {
      let v = game.diners(),
        L = new Set();
      for (let N of tableIds) {
        let U = v[N];
        if (!U) continue;
        L.add(U);
        let B = dinerViews.get(U);
        B ||
          ((B = dinerPool.pop() || makePerson(...pickRandom(DINER_LOOKS))),
          (B.visible = !0),
          (B.userData.lx = U.x),
          (B.userData.lz = U.y),
          dinerViews.set(U, B));
        let J = U.st === 'wait' || U.st === 'eat';
        if (
          (U.st === 'eat' && !B.userData.ate && ((B.userData.ate = 1), (B.userData.cheer = 0.5)),
          posePerson(B, U.x, U.y, u, !1, J ? Math.PI : null, { sit: J, eat: U.st === 'eat' }),
          U.st === 'wait')
        ) {
          let tt = COUNTERS[N],
            et = T.slots[N].length,
            _t = Math.max(0, U.pat / U.pmax);
          label(_t < 0.3 ? 'bub bubU' : 'bub', `<b class="it it-${U.want}"></b>${U.n - et}<i class="pat"></i>`, tt.x, 1.95, tt.y + 0.6, _t);
        }
        U.st === 'leave' &&
          U.angry &&
          !B.userData.ang &&
          ((B.userData.ang = 1), game.pops().push({ x: U.x, y: U.y, t: 0, text: 'Chờ lâu quá!' }));
      }
      for (let [N, U] of dinerViews)
        L.has(N) || ((U.visible = !1), (U.userData.ate = U.userData.ang = 0), dinerViews.delete(N), dinerPool.push(U));
    }
    let E = ISLE.BOATS || {},
      b = game.boats();
    for (let v in E) {
      if (!has(v)) continue;
      let L = E[v],
        N = b[v] || { st: 'dock', p: 0 },
        U = boatViews[v] || (boatViews[v] = makeBoat()),
        B = L.x + 1.3,
        J = 2.2,
        tt = Math.PI / 2;
      if (N.st === 'trip') {
        let et = N.p;
        if (et < 0.5) {
          let _t = smooth(et / 0.5);
          ((J = 2.2 - _t * 18), (B += Math.sin(_t * 3) * 1.2), (tt = Math.PI / 2 - Math.cos(_t * 3) * 0.25));
        } else {
          let _t = smooth((et - 0.5) / 0.5);
          ((J = -15.8 + _t * 18),
            (B += Math.sin((1 - _t) * 3) * 1.2),
            (tt = _t > 0.85 ? -Math.PI / 2 + ((_t - 0.85) / 0.15) * Math.PI : -Math.PI / 2 + Math.cos((1 - _t) * 3) * 0.25));
          for (let lt = 0; lt < 6; lt++) put(L.item, B + ((lt % 3) - 1) * 0.3, 0.6, J + (lt < 3 ? -0.15 : 0.15), lt);
        }
        Math.random() < u * 8 &&
          emit('dust', B, 0.08, J + (et < 0.5 ? 1.3 : -1.3), 1, { spread: 0.5, up: 0.3, life: 0.7, s: 1.2, c: '#e6f8ff' });
      }
      (U.position.set(B, Math.sin(R * 1.3) * 0.05, J),
        (U.rotation.y = tt),
        (U.rotation.z = Math.sin(R * 1.1) * 0.03),
        N.st === 'dock' && label('cash', 'Tàu đang chờ', L.x + 1.3, 2, 2.2));
    }
    for (let v in boatViews) boatViews[v].visible = has(v);
    for (let v of nightLamps)
      ((v.intensity = v.userData.i ?? (v.userData.i = v.intensity)),
        (v.intensity = v.userData.i * (0.92 + Math.sin(R * 7 + v.position.x) * 0.05 + Math.sin(R * 13 + v.position.z) * 0.03)));
  }
  let rebuildAll = !1,
    lastS = null,
    lastDone = -1,
    fontVer = 0,
    shake = 0,
    lastProgress = -1,
    lastLoad = 0,
    squash = 0,
    alive = !0;
  // Font chữ tải sau, không chặn game. Có font rồi thì vẽ lại các biển hiệu.
  {
    let css = document.getElementById('fontCss'),
      load = () =>
        Promise.all([700, 800].map((w) => document.fonts.load(`${w} 20px "Baloo 2"`, 'Aa Đảo ưở')))
          .then(() => {
            if (!alive) return;
            (fontVer++, (rebuildAll = !0), truckTex.userData.draw(truckTex.userData.g, 256, 128), (truckTex.needsUpdate = !0));
          })
          .catch(() => {});
    document.fonts && (!css || css.media === 'all' ? load() : css.addEventListener('load', load, { once: !0 }));
  }
  let flyPos = (u) => {
    let R = u.k,
      T = u.x1 + (u.x2 - u.x1) * R,
      E = u.y1 + (u.y2 - u.y1) * R,
      b = u.h1 + (u.h2 - u.h1) * R + Math.sin(R * Math.PI) * 1.2;
    return [T, b + 0.25, E];
  };
  function upload(attr, n) {
    (attr.clearUpdateRanges(), attr.addUpdateRange(0, n), (attr.needsUpdate = !0));
  }
  // độ nét tự chỉnh theo máy: máy yếu thì giảm số điểm ảnh và vẽ bóng cách một khung hình
  let shadowEvery = 1,
    frameN = -1,
    aim = null,
    aimT = 0;
  renderer.shadowMap.autoUpdate = !1;
  const baseRatio = Math.min(devicePixelRatio || 1, isSmall ? 1.5 : 2),
    quality = new AutoQuality((k, level) => {
      (renderer.setPixelRatio(Math.max(Math.min(0.75, baseRatio), baseRatio * k)), (shadowEvery = level >= 2 ? 2 : 1));
    });
  function render(u, R) {
    let T = game.S,
      b = game.progress(),
      doneN = Object.keys(T.done).length,
      changed = b !== lastProgress || T !== lastS || rebuildAll,
      rebuild = doneN !== lastDone || T !== lastS || rebuildAll;
    (quality.frame(performance.now()), (frameDt = Math.min(u, 0.1)), (lastS = T), (lastDone = doneN), (rebuildAll = !1));
    (b > lastProgress && lastProgress >= 0 && ((shake = 0.4), (hero.userData.cheer = 0.6)),
      (lastProgress = b),
      rebuild ? buildIsland() : changed && syncPads());
    for (let k in instN) instN[k] = 0;
    for (let k in labelPools) labelPools[k].n = 0;
    ((shadowN = ropeN = 0),
      (shake = Math.max(0, shake - u)),
      updateCamera(!render.started),
      (render.started = !0),
      (waterU.uT.value = R),
      (swayU.uT.value = R));
    camera.updateMatrixWorld();
    frustum.setFromProjectionMatrix(frustumM.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    for (let k of tunaBoats) ((k.position.y = Math.sin(R * 1.3) * 0.05), (k.rotation.z = Math.sin(R * 1.1) * 0.03));
    for (let k of lanterns) put('lantern', k.x, k.y, k.z, 0, Math.sin(R * 1.1 + k.ph) * 0.05, Math.sin(R * 1.6 + k.ph) * 0.09);
    baskets.forEach((k, i) => {
      ((k.position.y = k.userData.y0 + Math.sin(R * 1.2 + k.userData.ph) * 0.05),
        (k.rotation.z = Math.sin(R * 0.9 + k.userData.ph) * 0.06),
        (k.rotation.x = Math.sin(R * 1.1 + k.userData.ph * 2) * 0.05),
        (k.rotation.y = k.userData.ry + Math.sin(R * 0.2 + k.userData.ph) * 0.2));
      (k.updateMatrix(), place(basketParts, i, k.matrix));
    });
    gulls.forEach((k, i) => {
      let X = k.userData;
      ((X.a += u * X.w),
        k.position.set(X.cx + Math.cos(X.a) * X.r, X.h + Math.sin(X.a * 2) * 0.3, X.cz + Math.sin(X.a) * X.r * 0.5),
        (k.rotation.y = -X.a + (X.w > 0 ? 0 : Math.PI)));
      let ct = Math.sin(R * 9 + X.ph) * 0.55;
      (k.updateMatrix(), place(gullBody, i, k.matrix));
      place(gullWing, i * 2, wingM.makeRotationZ(ct).premultiply(k.matrix));
      // cánh kia là cùng một hình xoay nửa vòng
      place(gullWing, i * 2 + 1, wingM.makeRotationZ(-ct).multiply(HALF_TURN).premultiply(k.matrix));
    });
    let v = game.player;
    if (
      (posePerson(hero, v.x, v.y, u, T.stack.length > 0 && !v.fishing, v.fishing ? Math.PI : null, {
        fish: v.fishing ? v.fishP : null,
        load: T.stack.length,
      }),
      T.stack.length !== lastLoad)
    ) {
      if (v.fishing && T.stack.length > lastLoad) {
        let k = SPOTS[v.fishing];
        emit('drop', k.x, 0.08, k.y - 1.3, 16, { spread: 1.2, up: 3.2, life: 0.9, s: 0.5, c: '#e6f8ff', g: 9 });
      }
      ((squash = 1), (lastLoad = T.stack.length));
    }
    ((squash = Math.max(0, squash - u * 6)), hero.userData.body.scale.set(1 + squash * 0.06, 1 - squash * 0.08, 1 + squash * 0.06));
    let L = drawCarried(hero, T.stack);
    if ((trackSteps(hero, v.x, v.y, u), (dustT -= u), hero.userData.spd > 1.6 && !v.fishing && dustT <= 0)) {
      dustT = 0.07;
      let k = hero.rotation.y;
      emit('dust', v.x - Math.sin(k) * 0.2 + (Math.random() - 0.5) * 0.2, 0.16, v.y - Math.cos(k) * 0.2, 1, {
        spread: 0.35,
        up: 0.5,
        life: 0.55,
        s: 1.1,
        c: DUST[Math.floor(Math.random() * 3)],
      });
    }
    if (
      (lastMoney >= 0 &&
        T.money > lastMoney &&
        emit('gold', v.x, 1.2, v.y, 3, { spread: 0.9, up: 2.2, life: 0.7, s: 1.1, c: Math.random() < 0.5 ? '#ffd23f' : '#fff3b0', g: 3 }),
      (lastMoney = T.money),
      v.fishing)
    ) {
      let k = SPOTS[v.fishing];
      (poseRod(hero, k.x, k.y - 1.3, v.fishP, R), v.fishP > 0.02 && label('ring', PIE, k.x, 0.6, k.y - 1.3, v.fishP));
    }
    T.stack.length >= game.cap() && label('full', 'ĐẦY', v.x, L + 0.45, v.y);
    for (let k in SPOTS) {
      let X = SPOTS[k],
        ct = has(X.req);
      if (ct && !spotRings[k]) {
        let vt = new Mesh(ringGeo, new MeshBasicMaterial({ color: 16777215, transparent: !0, opacity: 0.6, depthWrite: !1 }));
        ((vt.rotation.x = -Math.PI / 2), vt.position.set(X.x, 0.06, X.y - 1.3), scene.add(vt), (spotRings[k] = vt));
      }
      if ((!ct && spotRings[k] && (scene.remove(spotRings[k]), delete spotRings[k]), spotRings[k])) {
        let vt = 1 + ((R * 0.6) % 1) * 0.5;
        (spotRings[k].scale.set(vt, vt, 1), (spotRings[k].material.opacity = 0.7 * (1 - ((R * 0.6) % 1))));
      }
    }
    let N = game.fishers();
    for (let k in fisherViews) N[k] || (scene.remove(fisherViews[k].p), delete fisherViews[k]);
    for (let k in N) {
      fisherViews[k] ||
        (fisherViews[k] = {
          p: makePerson(...fisherLook(k)),
        });
      let X = fisherViews[k],
        ct = SPOTS[k];
      (posePerson(X.p, ct.x - 0.3, ct.y - 0.15, u, !1, Math.PI, { fish: N[k].t }),
        poseRod(X.p, ct.x - 0.3, ct.y - 1.3, N[k].t, R + k.charCodeAt(0)),
        lastFishT[k] != null &&
          N[k].t < lastFishT[k] - 0.3 &&
          emit('drop', ct.x, 0.08, ct.y - 1.3, 9, { spread: 1, up: 2.8, life: 0.8, s: 0.45, c: '#e6f8ff', g: 9 }),
        (lastFishT[k] = N[k].t));
    }
    let U = game.carriers();
    for (let k in U) {
      carrierViews[k] ||
        (carrierViews[k] = game.CARRIERS[k] && game.CARRIERS[k].waiter ? makePerson(...WAITER_LOOK) : makePerson(...CARRIER_LOOK));
      let X = U[k],
        ct = carrierViews[k];
      (posePerson(ct, X.x, X.y, u, X.stack.length > 0), trackSteps(ct, X.x, X.y, u), drawCarried(ct, X.stack));
    }
    for (let k of shopIds) {
      let X = COUNTERS[k],
        ct = has(X.req) && T.done[X.cashier];
      ct && !cashierViews[k] && (cashierViews[k] = makePerson(...CASHIER_LOOK));
      let vt = cashierViews[k];
      vt &&
        ((vt.visible = !!ct),
        ct &&
          ((vt.userData.waveT = Math.max(0, (vt.userData.waveT || 0) - u)),
          posePerson(vt, X.x + 1.45, X.y - 0.1, u, !1, 0.35, { wave: vt.userData.waveT > 0 })));
    }
    for (let k of shopIds) {
      let X = COUNTERS[k];
      if (!has(X.req) || !SLOTS[k]) continue;
      let ct = T.slots[k].length,
        vt = SLOTS[k].cap,
        Vt = ct ? T.slots[k][ct - 1] : SLOTS[k].acc[SLOTS[k].acc.length - 1];
      label(ct >= vt ? 'cnt cntF' : 'cnt', `<b class="it it-${Vt}"></b>${ct >= vt ? 'ĐẦY ' : ''}${ct}/${vt}`, X.x - 0.75, 1.05, X.y + 0.5);
    }
    let B = game.customers(),
      J = new Set();
    for (let k in B)
      for (let X of B[k]) {
        J.add(X);
        let ct = customerViews.get(X);
        if (
          (ct ||
            ((ct = customerPool.pop() || makePerson(...pickRandom(CUSTOMER_LOOKS))),
            (ct.visible = !0),
            (ct.userData.lx = X.x),
            (ct.userData.lz = X.y),
            (ct.userData.got = 0),
            customerViews.set(X, ct)),
          X.got > ct.userData.got)
        ) {
          ct.userData.cheer = X.got >= X.want ? 0.6 : 0.3;
          let vt = cashierViews[k];
          vt && (vt.userData.waveT = 0.6);
        }
        if (
          ((ct.userData.got = X.got),
          posePerson(ct, X.x, X.y, u, X.got > 0, X.st === 'buy' || X.st === 'queue' ? Math.PI : null),
          X.got && drawCarried(ct, (X.bag || []).slice(0, 6)),
          X.st === 'buy')
        ) {
          let vt = T.slots[k],
            Vt = vt.length ? vt[vt.length - 1] : SLOTS[k].acc[SLOTS[k].acc.length - 1];
          label('bub', `<b class="it it-${Vt}"></b>${X.want - X.got}`, X.x, 1.75, X.y);
        }
      }
    for (let [k, X] of customerViews) J.has(k) || ((X.visible = !1), customerViews.delete(k), customerPool.push(X));
    for (let k in SLOTS) {
      let X = SLOTS[k];
      if (!has(X.req)) continue;
      let ct = T.slots[k];
      if (X.kind === 'table')
        for (let vt = 0; vt < ct.length; vt++) {
          let Vt = (vt / Math.max(3, ct.length)) * Math.PI * 2 + 0.6;
          put(ct[vt], X.x + Math.cos(Vt) * 0.3, 0.8 + ITEM_H[ct[vt]] / 2, X.y + Math.sin(Vt) * 0.22, Vt);
        }
      else if (X.kind !== 'order')
        if (X.kind === 'counter' && k !== 'tr') {
          let vt = COUNTERS[k];
          for (let Vt = 0; Vt < ct.length; Vt++) {
            let Wt = Vt % 5,
              Pt = Math.floor(Vt / 5);
            put(
              ct[Vt],
              vt.x + (Wt - 2) * 0.42,
              0.835 + Math.floor(Pt / 2) * ITEM_H[ct[Vt]] * 0.85,
              vt.y + (Pt % 2 ? 0.14 : -0.14),
              (Pt % 2 ? Math.PI : 0) + ((Vt % 3) - 1) * 0.08,
            );
          }
        } else
          for (let vt = 0; vt < ct.length; vt++) {
            let Vt = vt % 3,
              Wt = Math.floor(vt / 3),
              Pt = Math.floor(Wt / 2),
              $t = ct[vt];
            put(
              $t,
              X.x + (Vt - 1) * 0.06,
              0.28 + Pt * ITEM_H[$t] * 0.85,
              X.y + (Vt - 1) * 0.22 + (Wt % 2 ? 0.05 : -0.05),
              (Pt % 2 ? Math.PI : 0) + (((vt * 7) % 5) - 2) * 0.06,
            );
          }
    }
    for (let k in COUNTERS) {
      let X = COUNTERS[k];
      if (!has(X.req) || T.cash[k] <= 0) continue;
      let ct = Math.min(24, 2 + Math.floor(Math.log2(1 + T.cash[k] / game.val(Object.keys(ITEMS)[0])) * 2));
      for (let vt = 0; vt < ct; vt++) {
        let Vt = vt % 4,
          Wt = Math.floor(vt / 4);
        put('bill', X.cash.x + ((Vt % 2) - 0.5) * 0.34, 0.15 + Wt * 0.04, X.cash.y + (Vt < 2 ? -0.1 : 0.1), (Wt % 2) * 0.15);
      }
      label('cash', fmt(T.cash[k]), X.cash.x, 0.5 + Math.floor(ct / 4) * 0.04, X.cash.y);
    }
    let tt = game.stations();
    for (let k in STATIONS) {
      let X = STATIONS[k],
        ct = stationFx[k],
        vt = tt[k];
      if (!ct) continue;
      let Vt = has(X.req) && vt,
        Wt = X.type || (k === 'canner' ? 'machine' : 'grill');
      if (!Vt) continue;
      if (Wt === 'machine') {
        (ct.light.material.emissive.set(vt.cur ? 3407735 : 16722474),
          vt.cur &&
            (put(vt.t < 0.5 ? vt.cur : X.map[vt.cur] || vt.cur, X.x - 1.1 + vt.t * 2.2, 0.62, X.y + 0.25, 0),
            label('ring', PIE, X.x, 2, X.y, vt.t)));
        continue;
      }
      let Pt = Wt === 'pot';
      ((ct.glow.material.emissiveIntensity = vt.cur ? 0.9 + Math.sin(R * 13) * 0.25 + Math.sin(R * 7) * 0.15 : 0.25),
        vt.cur && (Pt || put(vt.cur, X.x, 0.8, X.y, 0), label('ring', PIE, X.x, Pt ? 1.8 : 1.5, X.y, vt.t)));
      if (vt.cur)
        for (let i = 0; i < ct.smoke.length; i++) {
          let ge = (ct.smoke[i] = (ct.smoke[i] + u * (Pt ? 0.6 : 0.45)) % 1),
            x = X.x + Math.sin(ge * 6 + i) * (Pt ? 0.18 : 0.25),
            y = (Pt ? 1.05 : 0.9) + ge * 1.6;
          putSmoke(x, y, X.y, (Pt ? 0.4 : 0.3) + ge * 0.6, Pt ? 1 : 0.73, (Pt ? 0.7 : 0.55) * (1 - ge));
        }
    }
    let et = game.truck();
    if (((truckView.visible = !!et && !!COUNTERS.tr && has(COUNTERS.tr.req)), truckView.visible)) {
      let k = SLOTS.tr.acc[0];
      (truckView.position.set(et.x, 0.13, COUNTERS.tr.y),
        et.st === 'load' && label('cash', et.load + '/25', et.x + 0.45, 1.7, COUNTERS.tr.y));
      for (let X = 0; X < Math.min(et.load, 12); X++)
        put(k, et.x + 0.9 - (X % 4) * 0.25, 1.45 + Math.floor(X / 4) * 0, COUNTERS.tr.y + (Math.floor(X / 4) - 1) * 0.25);
    }
    (drawIslandExtras(u, R), drawParts(Math.min(u, 0.05)), drawSteps(Math.min(u, 0.1)));
    for (let k of game.fx()) {
      if (k.k < 0) continue;
      let [X, ct, vt] = flyPos(k);
      k.cash ? put('bill', X, ct, vt, k.k * 6, 0.3) : put(k.t, X, ct, vt, k.k * 3);
    }
    for (let k of game.pops())
      if (!(k.t < 0))
        if (k.spark) {
          let X = ['#ffd23f', '#ff5a3c', '#3fb68b', '#5b8def', '#ffffff'][Math.floor(k.x * 10) % 5];
          putSpark(k.x, 0.4 + k.t * 2.2, k.y, (1 - k.t) * 1.4 + 0.2, X);
        } else label('pop', k.text, k.x, 1.3 + k.t * 1.2, k.y);
    updatePads(R);
    // mũi tên chỉ đường: tìm đích 10 lần mỗi giây là đủ
    ((aimT -= u) <= 0 || changed) && ((aimT = 0.1), (aim = game.target()));
    let lt = aim;
    if (((goalArrow.visible = !1), (dirArrow.visible = !1), lt))
      if ((tmpV.set(lt.x, 0.5, lt.y).project(camera), Math.abs(tmpV.x) < 0.9 && tmpV.y > -0.9 && tmpV.y < 0.8))
        ((goalArrow.visible = !0),
          goalArrow.position.set(lt.x, 1.2 + Math.abs(Math.sin(R * 5)) * 0.35, lt.y),
          (goalArrow.rotation.y = Math.sin(R * 2) * 0.5),
          (goalArrow.rotation.x = -0.35));
      else {
        dirArrow.visible = !0;
        let k = Math.atan2(lt.x - v.x, lt.y - v.y);
        (dirArrow.position.set(v.x + Math.sin(k) * 0.9, 0.16, v.y + Math.cos(k) * 0.9), (dirArrow.rotation.z = k + Math.PI));
      }
    // chỉ đẩy lên GPU đúng số vật đang có
    for (let k in inst) {
      let m = inst[k],
        n = instN[k] || 0;
      m.count = n;
      if (!(m.visible = n > 0)) continue;
      upload(m.instanceMatrix, n * 16);
      m.instanceColor && upload(m.instanceColor, n * 3);
    }
    shadowN && upload(shadowInst.instanceMatrix, shadowN * 16);
    ((ropes.visible = ropeN > 0),
      ropes.geometry.setDrawRange(0, ropeN * 2),
      ropeN && (ropes.geometry.attributes.position.needsUpdate = !0));
    for (let k in labelPools) {
      let { n, list } = labelPools[k];
      for (let i = n; i < list.length && list[i].shown; i++) ((list[i].shown = !1), (list[i].el.style.display = 'none'));
    }
    ++frameN % shadowEvery || (renderer.shadowMap.needsUpdate = !0);
    renderer.render(scene, camera);
  }
  let styleEl = document.createElement('style');
  ((styleEl.textContent = `
  #gl { position: fixed; inset: 0; width: 100vw; height: 100vh; display: block; z-index: 0; }
  #cv { background: transparent !important; z-index: 1; }
  #ov3d { position: fixed; inset: 0; pointer-events: none; z-index: 1; overflow: hidden; }
  #ov3d > div { position: absolute; left: 0; top: 0; will-change: transform; }
  #ov3d .pop { font: 800 22px "Baloo 2", sans-serif; color: #ffe36b; -webkit-text-stroke: 1px #6b4200; text-shadow: 0 2px 0 #6b4200, 0 3px 6px #0006; margin: -14px 0 0 -40px; width: 80px; text-align: center; }
  #ov3d .cash { font: 800 15px "Baloo 2", sans-serif; color: #fff; background: #2a7a55; border-radius: 10px; padding: 0 8px; margin: -12px 0 0 0; transform-origin: 0 0; translate: -50% 0; box-shadow: 0 2px 0 #1a5a3a; white-space: nowrap; }
  #ov3d .cnt { font: 800 14px "Baloo 2", sans-serif; color: #14303d; background: #ffffffe6; border-radius: 10px; padding: 0 7px 0 4px; translate: -50% -50%; display: flex; align-items: center; gap: 3px; box-shadow: 0 2px 0 #0002; white-space: nowrap; }
  #ov3d .cntF { background: #e0473a; color: #fff; box-shadow: 0 2px 0 #9a2a20; }
  #ov3d .full { font: 800 16px "Baloo 2", sans-serif; color: #fff; background: #e0473a; border-radius: 8px; padding: 0 8px; translate: -50% -50%; box-shadow: 0 2px 0 #9a2a20; }
  #ov3d .bub { font: 800 15px "Baloo 2", sans-serif; color: #14303d; background: #fff; border-radius: 12px; padding: 1px 8px 1px 4px; translate: -50% -100%; display: flex; align-items: center; gap: 3px; box-shadow: 0 2px 4px #0003; white-space: nowrap; }
  #ov3d .bub::after { content: ""; position: absolute; left: 50%; bottom: -5px; margin-left: -5px; border: 5px solid transparent; border-bottom: 0; border-top-color: #fff; }
  #ov3d .it { display: inline-block; width: 22px; height: 12px; border-radius: 50% 40% 40% 50%; }
  #ov3d .it-ca { background: linear-gradient(#2f6f8f, #cfe5ec); } #ov3d .it-ngu { background: linear-gradient(#13284a, #9fb6cc); width: 24px; }
  #ov3d .it-muc { background: #f2a7b8; border-radius: 50% 20% 20% 50%; } #ov3d .it-canuong { background: linear-gradient(#7a3c12, #d9934c); }
  #ov3d .it-mucnuong { background: linear-gradient(#a8471a, #e68a4a); border-radius: 50% 20% 20% 50%; } #ov3d .it-hop { background: linear-gradient(90deg, #c9d1d8 25%, #d23c3c 25% 75%, #c9d1d8 75%); width: 14px; height: 14px; border-radius: 3px; }
  #ov3d .tide { font: 800 14px "Baloo 2", sans-serif; color: #fff; background: #2b6f8a; border-radius: 10px; padding: 1px 9px; translate: -50% -50%; white-space: nowrap; box-shadow: 0 2px 0 #1b4a5c; }
  #ov3d .tideL { background: #e08a2a; box-shadow: 0 2px 0 #9a5a10; animation: tdp 0.8s ease-in-out infinite alternate; }
  @keyframes tdp { to { scale: 1.08; } }
  #ov3d .order { font: 800 15px "Baloo 2", sans-serif; color: #14303d; background: #fff8e6; border: 2px solid #7d5226; border-radius: 12px; padding: 1px 8px 1px 4px; translate: -50% -100%; display: flex; align-items: center; gap: 4px; white-space: nowrap; box-shadow: 0 2px 4px #0003; }
  #ov3d .order small { font: 700 12px "Baloo 2", sans-serif; color: #7d5226; margin-left: 2px; }
  #ov3d .orderU { border-color: #e0473a; } #ov3d .orderU small { color: #e0473a; }
  #ov3d .bubU { background: #ffe1dc; }
  #ov3d .pat { display: inline-block; width: 14px; height: 14px; border-radius: 50%; margin-left: 2px; background: conic-gradient(#3fb68b var(--p), #e0473a33 0); }
  #ov3d .bubU .pat { background: conic-gradient(#e0473a var(--p), #e0473a33 0); }
  ${Object.keys(ITEMS)
    .filter((u) => !['ca', 'ngu', 'muc', 'canuong', 'mucnuong', 'hop'].includes(u))
    .map(
      (u) =>
        `#ov3d .it-${u} { background: linear-gradient(${new Color(ITEMS[u].c).multiplyScalar(0.6).getStyle()}, ${ITEMS[u].c}); ${/cua|baongu|lauca|tomdong/.test(u) ? 'width: 16px; height: 14px; border-radius: ' + (u === 'tomdong' ? '3px' : '50%') + ';' : ''} }`,
    ).join(`
  `)}
  #ov3d .ring i { display: block; width: 26px; height: 26px; margin: -13px 0 0 -13px; border-radius: 50%; background: conic-gradient(#ffe36b var(--p), #ffffff55 0); -webkit-mask: radial-gradient(circle, transparent 7px, #000 8px); mask: radial-gradient(circle, transparent 7px, #000 8px); }
  `),
    document.head.appendChild(styleEl),
    updateCamera(!0));
  // dựng sẵn hình người lúc máy rảnh, mỗi lần một kiểu
  {
    let queue = [
        CARRIER_LOOK,
        CASHIER_LOOK,
        ...Object.keys(SPOTS).map(fisherLook),
        ...CUSTOMER_LOOKS,
        ...(tableIds.length ? [WAITER_LOOK, ...DINER_LOOKS] : []),
        ...(mudWater ? [CRABBER_LOOK] : []),
      ],
      later = window.requestIdleCallback ? (f) => requestIdleCallback(f, { timeout: 500 }) : (f) => setTimeout(f, 80),
      next = () => {
        if (!alive || !queue.length) return;
        let [a, b, c] = queue.shift();
        (personGeoCached(a, b, c), later(next));
      };
    later(next);
  }
  renderer.compile(scene, camera);
  function dispose() {
    ((alive = !1),
      removeEventListener('resize', onResize),
      scene.traverse((u) => {
        u.geometry && u.geometry.dispose();
        let R = u.material;
        if (R) for (let T of Array.isArray(R) ? R : [R]) (T.map && T.map.dispose(), T.dispose());
      }));
    for (let u of buildTex) u.dispose();
    renderer.dispose();
    try {
      renderer.forceContextLoss();
    } catch {}
    (renderer.domElement.remove(), overlay.remove(), styleEl.remove());
  }
  window.__view = {
    ok: !0,
    render: render,
    R: renderer,
    scene: scene,
    camera: camera,
    ITEM_GEO: ITEM_GEO,
    reinit() {
      ((window.__view.ok = !1), dispose(), initView());
    },
  };
}
