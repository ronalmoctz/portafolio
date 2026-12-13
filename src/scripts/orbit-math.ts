// Pure math for the ASCII Earth: no DOM, so it can be tested with `node --test`.

export type Vec3 = { x: number; y: number; z: number };

/** Decodes the base64 land bitmask into a lookup by longitude/latitude (radians). */
export function decodeMask(base64: string, width: number, height: number) {
  const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
  return (lon: number, lat: number) => {
    const x = Math.min(width - 1, Math.floor(((lon + Math.PI) / (2 * Math.PI)) * width));
    const y = Math.min(height - 1, Math.floor(((Math.PI / 2 - lat) / Math.PI) * height));
    const i = y * width + x;
    return ((bytes[i >> 3] >> (i & 7)) & 1) === 1;
  };
}

/** World → view: yaw around Y, then pitch around X. */
export function worldToView({ x, y, z }: Vec3, yaw: number, pitch: number): Vec3 {
  const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
  const x1 = x * cy + z * sy;
  const z1 = -x * sy + z * cy;
  return { x: x1, y: y * cp - z1 * sp, z: y * sp + z1 * cp };
}

/** View → world: the exact inverse of worldToView. */
export function viewToWorld({ x, y, z }: Vec3, yaw: number, pitch: number): Vec3 {
  const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
  const y1 = y * cp + z * sp;
  const z1 = -y * sp + z * cp;
  return { x: x * cy - z1 * sy, y: y1, z: x * sy + z1 * cy };
}

/** Longitude/latitude (radians) of a point on the unit sphere. Longitude 0 faces the viewer at yaw 0. */
export function toLonLat({ x, y, z }: Vec3) {
  return { lon: Math.atan2(x, z), lat: Math.asin(Math.max(-1, Math.min(1, y))) };
}

export type Orbit = { radius: number; inclination: number; node: number; phase: number; speed: number };

/** Position of a body on a circular, inclined orbit at time t (seconds), in Earth radii. */
export function orbitPosition(o: Orbit, t: number): Vec3 {
  const a = o.phase + o.speed * t;
  const px = Math.cos(a) * o.radius, pz = Math.sin(a) * o.radius;
  // Tilt the orbit plane, then turn it around the polar axis.
  const y = -pz * Math.sin(o.inclination), z = pz * Math.cos(o.inclination);
  const cn = Math.cos(o.node), sn = Math.sin(o.node);
  return { x: px * cn + z * sn, y, z: -px * sn + z * cn };
}

/** A body is hidden when it is behind the planet (z < 0) and inside its disc on screen. */
export function isOccluded(v: Vec3) {
  return v.z < 0 && v.x * v.x + v.y * v.y < 1;
}

/** Progressive resistance past a bound instead of a hard stop. */
export function rubberband(value: number, min: number, max: number, constant = 0.55) {
  const range = max - min;
  const band = (over: number) => (over * range * constant) / (range + constant * Math.abs(over));
  if (value < min) return min - band(min - value);
  if (value > max) return max + band(value - max);
  return value;
}
