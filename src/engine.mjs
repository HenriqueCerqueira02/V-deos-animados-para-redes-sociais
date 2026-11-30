// Dependency-free SVG frame renderer.
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
function finite(value, name) {
  if (!Number.isFinite(value)) throw new TypeError(name + ' must be finite');
  return value;
}
function positive(value, name) {
  if (finite(value, name) <= 0) throw new RangeError(name + ' must be positive');
  return value;
}
export function sampleKeyframes(keyframes, time, easing = 'linear') {
  finite(time, 'time');
  if (!Array.isArray(keyframes) || !keyframes.length) throw new TypeError('Keyframes required');
  const frames = keyframes.map((k, i) => {
    const t = finite(k.t, 'keyframe time');
    if (i && t <= keyframes[i-1].t) throw new RangeError('Keyframes must be strictly ordered');
    return {t, x: finite(k.x, 'x'), y: finite(k.y, 'y'), opacity: Math.max(0, Math.min(1, finite(k.opacity ?? 1, 'opacity')))};
  });
  if (time <= frames[0].t) return frames[0];
  if (time >= frames.at(-1).t) return frames.at(-1);
  const i = frames.findIndex(k => k.t >= time);
  const a = frames[i-1], b = frames[i];
  let u = (time-a.t)/(b.t-a.t);
  if (easing === 'smooth') u = u*u*(3-2*u);
  const lerp = key => a[key]+(b[key]-a[key])*u;
  return {t: time, x: lerp('x'), y: lerp('y'), opacity: lerp('opacity')};
}
export function renderFrame(scene, time) {
  const w = positive(scene.width, 'width'), h = positive(scene.height, 'height');
  finite(time, 'time');
  const layers = (scene.layers ?? []).map(layer => {
    const {x,y,opacity} = sampleKeyframes(layer.keyframes,time,layer.easing);
    const fill = escape(layer.fill ?? '#ffffff');
    if (layer.type === 'circle') return '<circle cx="'+x+'" cy="'+y+'" r="'+positive(layer.radius,'radius')+'" fill="'+fill+'" opacity="'+opacity+'"/>';
    if (layer.type === 'rect') {
      const width = positive(layer.width,'rectangle width'), height = positive(layer.height,'rectangle height');
      return '<rect x="'+(x-width/2)+'" y="'+(y-height/2)+'" width="'+width+'" height="'+height+'" fill="'+fill+'" opacity="'+opacity+'"/>';
    }
    throw new TypeError('Unsupported layer type: '+layer.type);
  });
  return '<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="100%" height="100%" fill="'+escape(scene.background ?? '#000000')+'"/>'+layers.join('')+'</svg>';
}
export function* renderFrames(scene) {
  const duration = positive(scene.duration,'duration'), fps = positive(scene.fps,'fps');
  if (!Number.isInteger(fps)) throw new RangeError('fps must be an integer');
  const count = Math.ceil(duration*fps);
  if (!Number.isSafeInteger(count)) throw new RangeError('Invalid frame count');
  for (let index=0;index<count;index++) yield {index,time:index/fps,svg:renderFrame(scene,index/fps)};
}
