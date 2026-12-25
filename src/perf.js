// Công cụ tối ưu cho phần vẽ: gộp đỉnh trùng, gộp cảnh tĩnh thành ít lệnh vẽ, tự hạ độ nét khi máy yếu.
import { BufferAttribute, BufferGeometry, Color, Group, Matrix4, Mesh, MeshStandardMaterial, Vector3 } from 'three';

// ---------- gộp các đỉnh trùng nhau, trả về hình có index ----------
const QUANT = { position: 2e4, normal: 100, color: 255, uv: 4096 };
export function weld(src) {
  const geo = src.index ? src.toNonIndexed() : src;
  const names = Object.keys(geo.attributes);
  const n = geo.attributes.position.count;
  let stride = 0;
  for (const k of names) stride += geo.attributes[k].itemSize;
  const q = new Int32Array(n * stride);
  let off = 0;
  for (const k of names) {
    const a = geo.attributes[k];
    const size = a.itemSize;
    const mul = QUANT[k] || 1000;
    for (let i = 0; i < n; i++) for (let j = 0; j < size; j++) q[i * stride + off + j] = Math.round(a.array[i * size + j] * mul);
    off += size;
  }
  let cap = 16;
  while (cap < n * 2) cap *= 2;
  const table = new Int32Array(cap).fill(-1);
  const remap = new Uint32Array(n);
  const first = [];
  for (let i = 0; i < n; i++) {
    let h = 2166136261;
    const p = i * stride;
    for (let j = 0; j < stride; j++) h = Math.imul(h ^ q[p + j], 16777619);
    h ^= h >>> 15;
    let slot = h & (cap - 1);
    for (;;) {
      const v = table[slot];
      if (v < 0) {
        table[slot] = first.length;
        remap[i] = first.length;
        first.push(i);
        break;
      }
      const o = first[v] * stride;
      let same = true;
      for (let j = 0; j < stride; j++)
        if (q[o + j] !== q[p + j]) {
          same = false;
          break;
        }
      if (same) {
        remap[i] = v;
        break;
      }
      slot = (slot + 1) & (cap - 1);
    }
  }
  const index = [];
  for (let i = 0; i + 2 < n; i += 3) {
    const a = remap[i];
    const b = remap[i + 1];
    const c = remap[i + 2];
    if (a !== b && b !== c && a !== c) index.push(a, b, c); // bỏ tam giác suy biến
  }
  const out = new BufferGeometry();
  for (const k of names) {
    const a = geo.attributes[k];
    const size = a.itemSize;
    const arr = new a.array.constructor(first.length * size);
    for (let i = 0; i < first.length; i++) for (let j = 0; j < size; j++) arr[i * size + j] = a.array[first[i] * size + j];
    out.setAttribute(k, new BufferAttribute(arr, size, a.normalized));
  }
  out.setIndex(new BufferAttribute(first.length < 65536 ? new Uint16Array(index) : new Uint32Array(index), 1));
  out.userData = src.userData;
  return out;
}

// ---------- vật liệu chung cho mọi vật tĩnh một màu ----------
// màu, độ nhám, độ kim loại nằm trong đỉnh nên hàng trăm vật dùng chung một lệnh vẽ
export function makeStaticMaterial() {
  const m = new MeshStandardMaterial({ vertexColors: true });
  m.onBeforeCompile = s => {
    s.vertexShader = 'attribute vec2 aRM; varying vec2 vRM;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vRM = aRM;');
    s.fragmentShader =
      'varying vec2 vRM;\n' +
      s.fragmentShader
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = vRM.x;')
        .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vRM.y;');
  };
  return m;
}
// vật liệu gộp được: màu trơn (hoặc màu theo đỉnh), không ảnh, không phát sáng, một mặt, không shader riêng
const isPlain = m =>
  m.isMeshStandardMaterial && !m.map && !m.bumpMap && !m.transparent && m.side === 0 && m.emissive.getHex() === 0 && !Object.hasOwn(m, 'onBeforeCompile');

const v = new Vector3();
const white = new Color(1, 1, 1);
class Bucket {
  constructor(material, plain, src) {
    this.material = material;
    this.plain = plain;
    this.cast = src.castShadow;
    this.receive = src.receiveShadow;
    this.order = src.renderOrder;
    this.pos = [];
    this.nor = [];
    this.uv = [];
    this.col = [];
    this.rm = [];
  }
  add(geometry, matrix, mat, start, count) {
    let g = geometry;
    if (mat.flatShading) {
      g = g.index ? g.toNonIndexed() : g.clone();
      g.computeVertexNormals();
    }
    const { position: P, normal: N, uv: U, color: C } = g.attributes;
    const idx = g.index;
    const nm = normalM.getNormalMatrixOf(matrix);
    const flip = matrix.determinant() < 0;
    const c = mat.color || white;
    const end = Math.min(start + count, idx ? idx.count : P.count);
    for (let t = start; t < end; t += 3)
      for (let k = 0; k < 3; k++) {
        const i0 = t + (flip ? 2 - k : k);
        const i = idx ? idx.getX(i0) : i0;
        v.fromBufferAttribute(P, i).applyMatrix4(matrix);
        this.pos.push(v.x, v.y, v.z);
        v.fromBufferAttribute(N, i).applyMatrix4(nm).normalize();
        this.nor.push(v.x, v.y, v.z);
        if (this.plain) {
          if (C && mat.vertexColors) this.col.push(C.getX(i) * c.r, C.getY(i) * c.g, C.getZ(i) * c.b);
          else this.col.push(c.r, c.g, c.b);
          this.rm.push(mat.roughness, mat.metalness);
        } else if (U) this.uv.push(U.getX(i), U.getY(i));
        else this.uv.push(0, 0);
      }
  }
  build() {
    const g = new BufferGeometry();
    const set = (k, a, n) => g.setAttribute(k, new BufferAttribute(new Float32Array(a), n));
    set('position', this.pos, 3);
    set('normal', this.nor, 3);
    if (this.plain) {
      set('color', this.col, 3);
      set('aRM', this.rm, 2);
    } else set('uv', this.uv, 2);
    const m = new Mesh(weld(g), this.material);
    m.castShadow = this.cast;
    m.receiveShadow = this.receive;
    m.renderOrder = this.order;
    m.matrixAutoUpdate = false;
    return m;
  }
}
const normalM = {
  m: new Matrix4(),
  getNormalMatrixOf(src) {
    return this.m.copy(src).setPosition(0, 0, 0).invert().transpose();
  },
};

// Gộp cả cây vật thể thành ít Mesh nhất có thể, toạ độ tính theo gốc của root.
// Nhánh có userData.dyn (vật còn cử động) được giữ nguyên và dời ra ngoài với đúng vị trí.
export function bake(root, staticMaterial) {
  const out = new Group();
  const buckets = new Map();
  const dyn = [];
  const walk = (o, parent) => {
    if (o.matrixAutoUpdate) o.updateMatrix();
    const world = parent ? new Matrix4().multiplyMatrices(parent, o.matrix) : new Matrix4();
    if (o.userData.dyn || o.isInstancedMesh || o.isLight) {
      dyn.push([o, world]);
      return;
    }
    if (o.isMesh) {
      const put = (mat, start, count) => {
        const plain = isPlain(mat);
        const key = [plain ? 'plain' : mat.uuid, o.castShadow, o.receiveShadow, o.renderOrder].join();
        let b = buckets.get(key);
        if (!b) buckets.set(key, (b = new Bucket(plain ? staticMaterial : mat, plain, o)));
        b.add(o.geometry, world, mat, start, count);
      };
      if (Array.isArray(o.material)) for (const g of o.geometry.groups) put(o.material[g.materialIndex], g.start, g.count);
      else put(o.material, 0, Infinity);
    }
    for (const c of o.children) walk(c, world);
  };
  walk(root, null);
  for (const b of buckets.values()) out.add(b.build());
  for (const [o, m] of dyn) {
    m.decompose(o.position, o.quaternion, o.scale);
    out.add(o);
  }
  return out;
}

// ---------- tự chỉnh độ nét theo tốc độ khung hình thật ----------
// Máy chạy dưới khoảng 48 hình/giây thì hạ dần độ phân giải; hạ hết mức mà không nhanh hơn
// (ví dụ máy bật tiết kiệm pin, khoá 30 hình/giây) thì trả lại độ nét và thôi thử.
const LEVELS = [1, 0.85, 0.7, 0.58, 0.48];
const KEY = 'langchai-quality';
export class AutoQuality {
  constructor(apply) {
    this.apply = apply;
    this.level = 0;
    try {
      this.level = Math.min(LEVELS.length - 1, Math.max(0, parseInt(localStorage.getItem(KEY)) || 0));
    } catch (e) {}
    this.base = 0; // thời gian khung hình lúc bắt đầu hạ
    this.locked = false;
    this.retryAt = 15000;
    this.last = 0;
    this.reset(1000);
    this.set(this.level, true);
  }
  reset(skip = 400) {
    this.sum = 0;
    this.n = 0;
    this.skip = skip; // bỏ qua lúc vừa đổi mức hoặc vừa vào game
    this.good = 0;
  }
  set(level, quiet) {
    this.level = level;
    this.apply(LEVELS[level], level);
    if (!quiet)
      try {
        localStorage.setItem(KEY, String(level));
      } catch (e) {}
  }
  frame(now) {
    const d = now - this.last;
    this.last = now;
    if (d <= 0 || d > 250 || this.locked) return; // vừa quay lại tab
    if (this.skip > 0) {
      this.skip -= d;
      return;
    }
    this.sum += d;
    this.n++;
    if (this.sum < 1200) return;
    const avg = this.sum / this.n;
    this.sum = 0;
    this.n = 0;
    if (avg > 21) {
      this.good = 0;
      if (!this.base) this.base = avg;
      if (this.level < LEVELS.length - 1) {
        this.set(this.level + 1);
        this.skip = 400;
      } else if (avg > this.base * 0.9) {
        this.set(0);
        this.locked = true;
      }
    } else {
      this.good += 1200;
      if (this.level > 0 && avg < 17.5 && this.good >= this.retryAt) {
        this.retryAt *= 3; // thử nâng lại, lần sau chờ lâu hơn
        this.base = 0;
        this.set(this.level - 1);
        this.reset();
      }
    }
  }
}
