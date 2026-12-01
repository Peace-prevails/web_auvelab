function createLiquidMotion(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return { update() {}, disturb() {} };

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const bowl = new Path2D("M .025 .015 Q .98 -.015 .975 .025 C 1 .22 1 .47 .94 .62 C .86 .84 .69 .98 .5 .992 C .31 .98 .14 .84 .06 .62 C 0 .47 0 .22 .025 .015 Z");
  const tumbler = new Path2D("M .02 0 L .98 0 L .823 .92 Q .811 .985 .755 .985 L .245 .985 Q .189 .985 .177 .92 Z");
  const particles = Array.from({ length: 34 }, (_, index) => ({
    x: ((index * .61803399) % 1) * .86 + .07,
    y: ((index * .41421356) % 1),
    size: .0008 + (index % 5) * .00052
  }));
  let frame = 0;
  let lastTime = 0;
  let speed = 0;
  let tilt = 0;
  let fill = 0;
  let hue = 52;
  let haze = 0;
  let foam = 0;
  let state = { fill: 0, hue: 52, haze: 0, cup: false, foam: 0 };

  function requestFrame() {
    if (!frame) frame = requestAnimationFrame(draw);
  }

  function draw(milliseconds) {
    frame = 0;
    const dt = lastTime ? Math.min(2, (milliseconds - lastTime) / 16.67) : 1;
    lastTime = milliseconds;
    if (reduceMotion.matches) {
      fill = state.fill;
      hue = state.hue;
      haze = state.haze;
      foam = state.foam;
      speed = tilt = 0;
    } else {
      fill += (state.fill - fill) * (1 - .85 ** dt);
      hue += (state.hue - hue) * (1 - .86 ** dt);
      haze += (state.haze - haze) * (1 - .86 ** dt);
      foam += (state.foam - foam) * (1 - .91 ** dt);
      speed = (speed - tilt * .17 * dt) * .82 ** dt;
      tilt += speed * dt;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (fill > .003) drawLiquid();
    if (Math.abs(state.fill - fill) + Math.abs(tilt) + Math.abs(speed) > .001
        || Math.abs(state.hue - hue) + Math.abs(state.haze - haze) + Math.abs(state.foam - foam) > .015) {
      requestFrame();
    } else {
      lastTime = 0;
    }
  }

  function drawLiquid() {
    const cup = state.cup;
    const level = 1 - fill;
    const mid = .5;
    const halfWidth = cup ? Math.min(.48, .51 * Math.sqrt(Math.max(0, 1 - (level * .955) ** 3.6)))
      : .477 - .157 * level;
    const left = mid - halfWidth;
    const right = mid + halfWidth;
    const depth = (cup ? .108 : .033) * halfWidth / .48;
    const wave = Math.max(-.14, Math.min(.14, tilt)) * (cup ? .85 : .6);
    const leftY = level - wave;
    const rightY = level + wave;
    const body = new Path2D();
    body.moveTo(-.08, leftY);
    body.lineTo(left, leftY);
    body.bezierCurveTo(left + halfWidth * .4, level + depth * 1.33, right - halfWidth * .4, level + depth * 1.33, right, rightY);
    body.lineTo(1.08, rightY);
    body.lineTo(1.08, 1.1);
    body.lineTo(-.08, 1.1);
    body.closePath();
    const surface = new Path2D();
    surface.moveTo(left, leftY);
    surface.bezierCurveTo(left + halfWidth * .48, level - depth * 1.35, right - halfWidth * .48, level - depth * 1.35, right, rightY);
    surface.bezierCurveTo(right - halfWidth * .4, level + depth * 1.33, left + halfWidth * .4, level + depth * 1.33, left, leftY);
    surface.closePath();

    ctx.save();
    ctx.scale(canvas.width, canvas.height);
    ctx.clip(cup ? bowl : tumbler);
    const tint = (sat, light, alpha) => `hsla(${hue}, ${sat}%, ${light}%, ${Math.min(1, Math.max(0, alpha))})`;
    const light = ctx.createLinearGradient(0, level, 0, 1);
    light.addColorStop(0, tint(52, 80, .21 + haze * .44));
    light.addColorStop(.24, tint(54, 70, .17 + haze * .54));
    light.addColorStop(.78, tint(50, 61, .12 + haze * .58));
    light.addColorStop(1, tint(44, 49, .16 + haze * .44));
    ctx.fillStyle = light;
    ctx.fill(body);

    ctx.save();
    ctx.clip(body);
    const refraction = ctx.createRadialGradient(.27, level + fill * .63, .015, .36, level + fill * .64, .58);
    refraction.addColorStop(0, tint(58, 87, .15 + haze * .46));
    refraction.addColorStop(.37, tint(54, 77, .055 + haze * .12));
    refraction.addColorStop(.68, "transparent");
    refraction.addColorStop(1, tint(45, 24, .24 + haze * .2));
    ctx.fillStyle = refraction;
    ctx.fillRect(0, level - .15, 1, fill + .2);
    ctx.fillStyle = tint(44, 93, foam * .27);
    for (const particle of particles) {
      const y = level + depth + particle.y * fill * .79;
      ctx.beginPath();
      ctx.ellipse(particle.x, y, particle.size, particle.size * (cup ? 2.8 : 1.15), 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    const reflection = ctx.createLinearGradient(left, leftY - depth, right, rightY + depth);
    reflection.addColorStop(0, tint(58, 82, .24 + haze * .4));
    reflection.addColorStop(.32, tint(50, 73, .11 + haze * .39));
    reflection.addColorStop(.72, tint(42, 57, .15 + haze * .38));
    reflection.addColorStop(1, tint(54, 82, .13 + haze * .42));
    ctx.fillStyle = reflection;
    ctx.fill(surface);
    ctx.beginPath();
    ctx.moveTo(left, leftY);
    ctx.bezierCurveTo(left + halfWidth * .4, level + depth * 1.33, right - halfWidth * .4, level + depth * 1.33, right, rightY);
    const edge = ctx.createLinearGradient(left, 0, right, 0);
    edge.addColorStop(0, tint(44, 94, .06));
    edge.addColorStop(.25, tint(57, 95, .67));
    edge.addColorStop(.69, tint(50, 92, .28));
    edge.addColorStop(1, tint(44, 94, .09));
    ctx.strokeStyle = edge;
    ctx.lineWidth = cup ? .009 : .005;
    ctx.stroke();
    ctx.restore();
  }

  return {
    update(next) {
      if (next.cup !== state.cup || !next.fill) {
        fill = tilt = speed = 0;
      }
      state = next;
      requestFrame();
    },
    disturb(strength) {
      speed = Math.max(-.085, Math.min(.085, speed + strength));
      requestFrame();
    }
  };
}
