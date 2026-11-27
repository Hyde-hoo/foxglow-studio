(() => {
  const canvas = document.querySelector('#fox-motion');
  const context = canvas.getContext('2d');
  if (!context) return;

  const { width, height } = canvas;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const bodyGradient = context.createLinearGradient(242, 388, 459, 201);
  bodyGradient.addColorStop(0, '#d14b2b');
  bodyGradient.addColorStop(.56, '#f47d46');
  bodyGradient.addColorStop(1, '#fbc478');
  const tailGradient = context.createLinearGradient(93, 181, 277, 399);
  tailGradient.addColorStop(0, '#ffd393');
  tailGradient.addColorStop(.4, '#ff9051');
  tailGradient.addColorStop(1, '#d4432d');
  const headGradient = context.createLinearGradient(388, 154, 489, 296);
  headGradient.addColorStop(0, '#ffb871');
  headGradient.addColorStop(1, '#ec6038');

  const fox = {
    tail: new Path2D('M 295 352 C 246 330 211 360 160 336 C 102 310 97 255 143 190 C 75 209 39 279 64 332 C 86 393 165 431 240 392 C 264 380 287 382 307 363 Z'),
    tailTip: new Path2D('M 143 190 C 75 209 39 279 64 332 C 78 364 105 387 138 396 C 125 378 123 365 125 352 L 104 344 L 115 327 C 92 291 106 243 143 190 Z'),
    tailFold: new Path2D('M 72 332 C 102 379 168 396 222 372 C 250 360 267 354 288 356 C 269 370 255 377 240 384 C 174 418 104 400 72 332 Z'),
    torso: new Path2D('M 402 270 C 381 272 356 298 323 309 C 283 323 252 313 229 344 C 213 366 226 391 254 398 C 296 410 343 377 370 347 C 390 325 431 309 430 288 C 429 274 416 267 402 270 Z'),
    flank: new Path2D('M 253 391 C 296 390 333 355 360 337 C 349 355 335 369 318 380 C 294 395 273 402 253 391 Z'),
    neck: new Path2D('M 412 262 C 421 272 431 282 451 279 C 439 306 412 319 388 333 L 397 308 L 379 320 C 387 295 398 276 412 262 Z'),
    rearFar: new Path2D('M 264 361 C 273 367 274 382 263 392 L 234 424 C 225 435 212 430 215 420 L 233 383 C 243 366 250 361 264 361 Z'),
    rearNear: new Path2D('M 270 343 C 287 349 287 366 281 375 L 251 410 C 241 420 224 418 223 408 C 222 402 230 394 237 385 L 250 350 C 253 342 261 340 270 343 Z'),
    frontFar: new Path2D('M 374 316 C 384 318 390 325 391 336 L 416 352 C 423 355 423 365 415 367 C 402 371 379 357 367 344 C 359 332 361 321 374 316 Z'),
    frontNear: new Path2D('M 395 302 C 406 302 411 310 408 319 L 440 319 C 450 320 454 329 447 335 C 436 345 408 345 385 337 C 375 333 376 318 383 309 Z'),
    farEar: new Path2D('M 432 234 C 430 206 446 170 470 154 C 474 184 470 215 458 234 Z'),
    nearEar: new Path2D('M 402 228 C 389 213 380 183 390 149 C 415 161 431 188 438 218 Z'),
    earInner: new Path2D('M 403 210 C 396 194 394 179 396 168 C 413 183 421 195 424 213 Z'),
    face: new Path2D('M 398 241 C 404 224 421 213 445 214 C 466 214 479 227 486 240 L 530 242 L 509 262 C 490 280 473 290 441 286 L 417 279 L 402 289 L 405 269 L 385 270 Z'),
    muzzle: new Path2D('M 443 258 C 456 251 473 239 490 241 L 530 242 L 509 262 C 492 278 470 291 440 286 L 420 279 L 409 281 L 425 269 Z'),
    nose: new Path2D('M 522 240 C 531 237 537 239 535 243 C 533 249 527 253 521 251 C 518 248 519 244 522 240 Z'),
  };

  const embers = [
    [120, 224, 5, .3], [170, 146, 3, 1.1], [311, 164, 5, 2.2],
    [506, 135, 4, 2.8], [545, 323, 6, 3.5], [472, 421, 3, 4.3],
    [186, 453, 4, 5.4], [105, 417, 3, 6.4], [370, 457, 3, 7.4],
  ];

  function fill(path, color) {
    context.fillStyle = color;
    context.fill(path);
  }

  function pivot(x, y, angle, paint) {
    context.save();
    context.translate(x, y);
    context.rotate(angle);
    context.translate(-x, -y);
    paint();
    context.restore();
  }

  function stroke(path, color, lineWidth) {
    context.strokeStyle = color;
    context.lineWidth = lineWidth;
    context.lineCap = 'round';
    context.stroke(path);
  }

  function sparkle(x, y, size, color) {
    context.beginPath();
    context.moveTo(x, y - size);
    context.quadraticCurveTo(x + size * .2, y - size * .2, x + size, y);
    context.quadraticCurveTo(x + size * .2, y + size * .2, x, y + size);
    context.quadraticCurveTo(x - size * .2, y + size * .2, x - size, y);
    context.quadraticCurveTo(x - size * .2, y - size * .2, x, y - size);
    context.fillStyle = color;
    context.fill();
  }

  const swoosh = new Path2D('M 82 386 C 157 487 360 482 503 416 C 557 392 579 357 544 334');
  const fineSwoosh = new Path2D('M 112 432 C 189 486 327 502 443 461');
  const eyebrow = new Path2D('M 455 226 Q 467 224 473 228');
  const cheek = new Path2D('M 476 267 Q 490 268 501 260');
  const eye = new Path2D('M 450 238 Q 462 232 474 238 Q 465 244 454 242 Z');
  const leftCloud = new Path2D('M 88 188 C 91 180 103 178 112 179 C 114 168 125 160 138 162 C 151 163 156 171 158 178 C 167 173 183 178 186 187 C 190 200 163 203 137 203 C 113 203 80 198 88 188 Z');
  const rightCloud = new Path2D('M 449 139 C 451 129 462 126 473 130 C 479 114 494 109 508 115 C 519 119 523 127 525 135 C 533 132 547 136 549 144 C 552 155 528 159 501 159 C 477 159 446 153 449 139 Z');
  const meadow = new Path2D('M 89 407 C 132 372 185 378 227 394 C 293 419 331 406 389 389 C 456 369 514 385 558 419 C 506 465 436 483 330 488 C 206 487 141 461 89 407 Z');
  const nearMeadow = new Path2D('M 111 424 C 168 430 198 445 268 445 C 355 443 428 400 541 433 C 478 470 410 486 330 488 C 224 488 162 466 111 424 Z');

  function draw(time) {
    context.clearRect(0, 0, width, height);
    fill(leftCloud, '#fffaf0cf');
    fill(rightCloud, '#fffaf0df');
    fill(meadow, '#bad1af96');
    fill(nearMeadow, '#a6c49b91');

    const wave = time * 2.35;
    context.save();
    context.globalAlpha = .8 + Math.sin(wave) * .12;
    stroke(swoosh, '#fff5d2d9', 3.5);
    stroke(fineSwoosh, '#f8e8b7a8', 2.2);
    context.restore();

    for (const [x, y, size, phase] of embers) {
      context.globalAlpha = .45 + .34 * Math.sin(wave + phase);
      sparkle(x + Math.sin(wave * .42 + phase) * 7, y + Math.cos(wave * .66 + phase) * 8, size * 1.22, '#b36e2c');
    }
    context.globalAlpha = 1;

    context.save();
    context.translate(Math.sin(wave * .5) * 12, Math.sin(wave) * -18);
    pivot(318, 331, -.09 + Math.sin(wave) * .075, () => {
      pivot(256, 355, Math.sin(wave + .65) * .17, () => {
        fill(fox.tail, tailGradient);
        fill(fox.tailTip, '#ffe1ac');
        fill(fox.tailFold, '#77242255');
        stroke(fox.tail, '#a5443090', 2.2);
      });
      pivot(254, 376, Math.sin(wave - .25) * .24, () => fill(fox.rearFar, '#af442e'));
      pivot(374, 329, Math.sin(wave + .9) * -.21, () => fill(fox.frontFar, '#ad3a26'));
      fill(fox.torso, bodyGradient);
      fill(fox.flank, '#a7362855');
      pivot(267, 361, Math.sin(wave - .6) * -.25, () => fill(fox.rearNear, '#f06d38'));
      pivot(393, 317, Math.sin(wave + .25) * .2, () => fill(fox.frontNear, '#f58646'));
      fill(fox.neck, '#ffd297');

      pivot(415, 267, Math.sin(wave - .35) * .05, () => {
        fill(fox.farEar, '#d84d32');
        pivot(421, 216, Math.sin(wave * 1.24) * .075, () => {
          fill(fox.nearEar, headGradient);
          fill(fox.earInner, '#a94436');
        });
        fill(fox.face, headGradient);
        fill(fox.muzzle, '#ffe0ab');
        fill(fox.nose, '#311919');
        stroke(cheek, '#9a492d99', 2.2);
        stroke(eyebrow, '#a64631', 2);
        const blinkDistance = Math.abs(time % 4.7 - 3.7);
        const openness = Math.min(1, .15 + blinkDistance * 11);
        context.save();
        context.translate(0, 238);
        context.scale(1, openness);
        context.translate(0, -238);
        fill(eye, '#341a20');
        context.fillStyle = '#ffe3ab';
        context.fillRect(467, 236, 2.8, 2.8);
        context.restore();
      });
    });
    context.restore();
  }

  let frame = 0;
  let start;
  let visible = true;

  function animate(now) {
    start ??= now;
    draw((now - start) / 1000 + .45);
    frame = requestAnimationFrame(animate);
  }

  function updateMotion() {
    cancelAnimationFrame(frame);
    if (visible && !reducedMotion.matches) frame = requestAnimationFrame(animate);
    else if (visible) draw(.45);
  }

  draw(.45);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updateMotion();
  });
  observer.observe(canvas);
  reducedMotion.addEventListener('change', updateMotion);
})();
