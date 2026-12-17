/* Youphoria — quiet, progressive motion. Native WebGL; no external runtime. */
(() => {
  'use strict';

  const ready = () => {
    const hero = document.getElementById('hero');
    const stage = document.getElementById('hero-stage');
    const bottle = document.getElementById('hero-bottle');
    const canvas = document.getElementById('scent-canvas');
    const header = document.getElementById('site-header');
    const progress = document.getElementById('scent-progress');
    const story = document.getElementById('scent-story');
    const storyFrame = story?.querySelector('.story-image');
    const storyImage = storyFrame?.querySelector('img') ?? storyFrame;
    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarseQuery = window.matchMedia('(pointer: coarse)');
    let reduced = reducedQuery.matches;
    let coarse = coarseQuery.matches;
    let heroVisible = Boolean(hero);
    let overlayOpen = document.body.classList.contains('shop-modal-open');
    let frame = 0;
    let dirty = true;
    let stopped = false;
    let lastTime = 0;
    let time = 0;
    let heroScroll = 0;
    let storyOffset = 0;
    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;
    let renderer = null;
    const restRotation = Number(bottle?.dataset.restRotation ?? -8);

    // A gently irregular torus gives a real, illuminated 3D form to the hero.
    // It is drawn behind the photograph, preserving the actual bottle artwork.
    function createSculpture(surface) {
      surface.dataset.rendererState = 'initializing';
      delete surface.dataset.rendererError;
      const diagnostic = (state, message) => {
        surface.dataset.rendererState = state;
        surface.dataset.rendererError = String(message).replace(/\s+/g, ' ').slice(0, 280);
      };
      const gl = surface.getContext('webgl', {
        alpha: true, antialias: true, premultipliedAlpha: false,
        depth: true, powerPreference: 'low-power'
      });
      if (!gl) {
        diagnostic('context-unavailable', 'Browser did not provide a WebGL context. CSS depth fallback is active.');
        return null;
      }

      const vertexSource = `
        precision highp float;
        attribute vec3 aPosition;
        attribute vec3 aNormal;
        uniform mat4 uProjection;
        uniform mat4 uModel;
        uniform mediump vec3 uCamera;
        varying mediump vec3 vNormal;
        varying mediump vec3 vPosition;
        void main() {
          vec4 position = uModel * vec4(aPosition, 1.0);
          vPosition = position.xyz;
          vNormal = mat3(uModel) * aNormal;
          gl_Position = uProjection * vec4(position.xyz - uCamera, 1.0);
        }
      `;
      const fragmentSource = `
        precision mediump float;
        varying mediump vec3 vNormal;
        varying mediump vec3 vPosition;
        uniform mediump vec3 uCamera;
        uniform float uOpacity;
        void main() {
          vec3 n = normalize(vNormal);
          if (!gl_FrontFacing) n = -n;
          vec3 view = normalize(uCamera - vPosition);
          vec3 key = normalize(vec3(-2.5, 4.0, 5.0));
          vec3 fill = normalize(vec3(4.0, -1.5, 2.5));
          float diffuse = max(dot(n, key), 0.0);
          float rim = pow(1.0 - abs(dot(n, view)), 2.4);
          float highlight = pow(max(dot(n, normalize(key + view)), 0.0), 64.0);
          float fillLight = pow(max(dot(n, normalize(fill + view)), 0.0), 20.0);
          vec3 silk = mix(vec3(0.14, 0.24, 0.33), vec3(0.80, 0.62, 0.57), smoothstep(-1.5, 1.5, vPosition.y));
          vec3 color = silk * (0.12 + 0.55 * diffuse);
          color += vec3(1.0, 0.98, 0.91) * (highlight * 0.76 + rim * 0.26);
          color += silk * fillLight * 0.24;
          float alpha = (0.06 + diffuse * 0.13 + rim * 0.46 + highlight * 0.34) * uOpacity;
          gl_FragColor = vec4(color, alpha);
        }
      `;
      function shader(type, source) {
        const item = gl.createShader(type);
        if (!item) {
          diagnostic('shader-unavailable', 'WebGL did not allocate a shader.');
          throw new Error(surface.dataset.rendererError);
        }
        gl.shaderSource(item, source);
        gl.compileShader(item);
        if (!gl.getShaderParameter(item, gl.COMPILE_STATUS)) {
          diagnostic(type === gl.VERTEX_SHADER ? 'vertex-error' : 'fragment-error', gl.getShaderInfoLog(item) || 'Shader compilation failed.');
          gl.deleteShader(item);
          throw new Error(surface.dataset.rendererError);
        }
        return item;
      }
      const vertex = shader(gl.VERTEX_SHADER, vertexSource);
      const fragment = shader(gl.FRAGMENT_SHADER, fragmentSource);
      const program = gl.createProgram();
      if (!program) {
        diagnostic('program-unavailable', 'WebGL did not allocate a program.');
        throw new Error(surface.dataset.rendererError);
      }
      gl.attachShader(program, vertex);
      gl.attachShader(program, fragment);
      gl.linkProgram(program);
      gl.deleteShader(vertex);
      gl.deleteShader(fragment);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        diagnostic('link-error', gl.getProgramInfoLog(program) || 'Shader program linking failed.');
        gl.deleteProgram(program);
        throw new Error(surface.dataset.rendererError);
      }

      const positions = [];
      const normals = [];
      const indices = [];
      const segments = 168;
      const sides = 14;
      for (let i = 0; i <= segments; i++) {
        const angle = i / segments * Math.PI * 2;
        const ca = Math.cos(angle);
        const sa = Math.sin(angle);
        const radius = 1.62 + Math.sin(angle * 2 + 0.4) * 0.075;
        const thickness = 0.005 + (Math.cos(angle - 0.6) + 1) * 0.012;
        for (let j = 0; j <= sides; j++) {
          const cross = j / sides * Math.PI * 2;
          const cc = Math.cos(cross);
          const sc = Math.sin(cross);
          positions.push(
            (radius + thickness * cc) * ca,
            (radius + thickness * cc) * sa * 1.13,
            thickness * sc * 1.8 + Math.sin(angle * 2) * 0.12
          );
          normals.push(cc * ca, cc * sa / 1.13, sc / 1.8);
          if (i < segments && j < sides) {
            const a = i * (sides + 1) + j;
            const b = a + sides + 1;
            indices.push(a, b, a + 1, b, b + 1, a + 1);
          }
        }
      }
      function attribute(name, data) {
        const buffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
        const location = gl.getAttribLocation(program, name);
        gl.enableVertexAttribArray(location);
        gl.vertexAttribPointer(location, 3, gl.FLOAT, false, 0, 0);
        return { buffer, location };
      }
      gl.useProgram(program);
      const positionBuffer = attribute('aPosition', positions);
      const normalBuffer = attribute('aNormal', normals);
      const indexBuffer = gl.createBuffer();
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices), gl.STATIC_DRAW);
      const uniforms = {};
      for (const name of ['uProjection', 'uModel', 'uCamera', 'uOpacity']) {
        uniforms[name] = gl.getUniformLocation(program, name);
      }
      let width = 0;
      let height = 0;
      let projection = new Float32Array(16);
      const camera = new Float32Array([0, 0, 5.55]);
      function matrix(rx, ry, rz, scale, ox, oy) {
        const x = Math.cos(rx), a = Math.sin(rx);
        const y = Math.cos(ry), b = Math.sin(ry);
        const z = Math.cos(rz), c = Math.sin(rz);
        return new Float32Array([
          z*y*scale, c*y*scale, -b*scale, 0,
          (z*b*a-c*x)*scale, (c*b*a+z*x)*scale, y*a*scale, 0,
          (z*b*x+c*a)*scale, (c*b*x-z*a)*scale, y*x*scale, 0,
          ox, oy, 0, 1
        ]);
      }
      function resize() {
        const bounds = surface.getBoundingClientRect();
        const ratio = Math.min(window.devicePixelRatio || 1, coarse ? 1.25 : 1.75);
        const w = Math.max(1, Math.round(bounds.width * ratio));
        const h = Math.max(1, Math.round(bounds.height * ratio));
        if (w === width && h === height) return;
        surface.width = width = w;
        surface.height = height = h;
        gl.viewport(0, 0, width, height);
        const fov = Math.PI / 4.4;
        const f = 1 / Math.tan(fov / 2);
        const near = 0.1, far = 40;
        projection = new Float32Array([
          f / (width / height), 0, 0, 0,
          0, f, 0, 0,
          0, 0, (far + near) / (near - far), -1,
          0, 0, 2 * far * near / (near - far), 0
        ]);
      }
      function draw(elapsed, px, py, scroll) {
        if (gl.isContextLost()) return;
        if (!width || !height) resize();
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        gl.useProgram(program);
        for (const attr of [positionBuffer, normalBuffer]) {
          gl.bindBuffer(gl.ARRAY_BUFFER, attr.buffer);
          gl.enableVertexAttribArray(attr.location);
          gl.vertexAttribPointer(attr.location, 3, gl.FLOAT, false, 0, 0);
        }
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        gl.enable(gl.DEPTH_TEST);
        gl.depthMask(true);
        gl.uniformMatrix4fv(uniforms.uProjection, false, projection);
        gl.uniform3fv(uniforms.uCamera, camera);
        const t = elapsed * 0.105;
        gl.uniformMatrix4fv(uniforms.uModel, false, matrix(
          0.17 + Math.sin(t) * 0.10 + py * 0.11,
          0.46 + Math.cos(t * 0.71) * 0.11 + px * 0.17 + scroll * 0.20,
          -0.49 + Math.sin(t * 0.54) * 0.055,
          1, 0.05, -0.02
        ));
        gl.uniform1f(uniforms.uOpacity, 0.86);
        gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);

        // A second, finer contour reads as a reflection, not a separate widget.
        gl.uniformMatrix4fv(uniforms.uModel, false, matrix(
          -0.16 + py * 0.07,
          -0.54 + Math.sin(t * 0.8) * 0.07 - px * 0.10,
          0.48 + Math.sin(t * 0.55) * 0.04,
          0.94, -0.03, 0.01
        ));
        gl.uniform1f(uniforms.uOpacity, 0.24);
        gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);
      }
      surface.dataset.rendererState = 'ready';
      delete surface.dataset.rendererError;
      return {
        draw, resize,
        destroy() {
          gl.deleteBuffer(positionBuffer.buffer);
          gl.deleteBuffer(normalBuffer.buffer);
          gl.deleteBuffer(indexBuffer);
          gl.deleteProgram(program);
        }
      };
    }

    function initRenderer() {
      if (!canvas || !stage || stopped) return;
      try {
        renderer = createSculpture(canvas);
        stage.classList.toggle('webgl-ready', Boolean(renderer));
        if (renderer) schedule();
      } catch (error) {
        renderer = null;
        if (!canvas.dataset.rendererError) {
          canvas.dataset.rendererState = 'initialization-error';
          canvas.dataset.rendererError = String(error?.message || error).replace(/\s+/g, ' ').slice(0, 280);
        }
        stage.classList.remove('webgl-ready');
      }
    }

    function updateLayout() {
      const scroll = window.scrollY || 0;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (header) header.classList.toggle('is-scrolled', scroll > 30);
      if (progress) progress.style.transform = `scaleX(${Math.min(1, scroll / max)})`;
      if (hero) {
        const bounds = hero.getBoundingClientRect();
        heroScroll = Math.max(0, Math.min(1, -bounds.top / Math.max(1, bounds.height)));
      }
      if (story && storyImage && !reduced) {
        const bounds = story.getBoundingClientRect();
        storyOffset = Math.max(-1, Math.min(1,
          (window.innerHeight / 2 - bounds.top - bounds.height / 2) / window.innerHeight
        ));
        storyImage.style.transform = `translate3d(0, ${storyOffset * 18}px, 0) scale(1.12)`;
      } else if (storyImage) storyImage.style.transform = '';
      renderer?.resize();
      dirty = false;
    }

    function animate(now) {
      frame = 0;
      if (stopped || document.hidden || overlayOpen) return;
      const delta = lastTime ? Math.min(48, now - lastTime) : 16;
      lastTime = now;
      if (!reduced) time += delta / 1000;
      if (dirty) updateLayout();
      pointerX += (targetX - pointerX) * 0.055;
      pointerY += (targetY - pointerY) * 0.055;
      if (heroVisible) {
        if (bottle) {
          const bob = reduced ? 0 : Math.sin(time * 0.64) * 6;
          const x = reduced ? 0 : pointerX * 9;
          const y = reduced ? 0 : bob + pointerY * 5 - heroScroll * 37;
          const rx = reduced ? 0 : -pointerY * 4;
          const ry = reduced ? 0 : pointerX * 7;
          const rz = restRotation + (reduced ? 0 : Math.sin(time * 0.36) * 1.2 + heroScroll * 14);
          bottle.style.transform = `translate3d(${x}px,${y}px,0) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)`;
        }
        renderer?.draw(reduced ? 0 : time, reduced ? 0 : pointerX, reduced ? 0 : pointerY, reduced ? 0 : heroScroll);
      }
      if (!reduced && heroVisible) schedule();
    }

    function schedule() {
      if (!frame && !stopped && !document.hidden && !overlayOpen) frame = requestAnimationFrame(animate);
    }
    function invalidate() { dirty = true; schedule(); }
    function pointer(event) {
      if (reduced || coarse || !stage) return;
      const bounds = stage.getBoundingClientRect();
      targetX = Math.max(-1, Math.min(1, (event.clientX - bounds.left) / bounds.width * 2 - 1));
      targetY = Math.max(-1, Math.min(1, (event.clientY - bounds.top) / bounds.height * 2 - 1));
      schedule();
    }
    function leave() { targetX = targetY = 0; schedule(); }
    function visibility() {
      if (document.hidden) {
        cancelAnimationFrame(frame);
        frame = 0;
        lastTime = 0;
      } else invalidate();
    }
    function preference() {
      reduced = reducedQuery.matches;
      coarse = coarseQuery.matches;
      targetX = targetY = 0;
      if (reduced) document.querySelectorAll('.reveal').forEach(node => node.classList.add('is-visible'));
      invalidate();
    }

    const reveals = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          reveals.unobserve(entry.target);
        }
      }
    }, { threshold: 0.08, rootMargin: '0px 0px -28px 0px' }) : null;

    function refresh() {
      document.querySelectorAll('.reveal:not(.is-visible)').forEach(node => {
        if (reduced || !reveals) node.classList.add('is-visible');
        else reveals.observe(node);
      });
      invalidate();
    }
    const visibilityObserver = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.target === hero) heroVisible = entry.isIntersecting;
      }
      lastTime = 0;
      invalidate();
    }, { rootMargin: '60px' }) : null;
    if (hero) visibilityObserver?.observe(hero);

    // Freeze the underlying composition while a shopping dialog covers it.
    const overlayObserver = new MutationObserver(() => {
      const next = document.body.classList.contains('shop-modal-open');
      if (next === overlayOpen) return;
      overlayOpen = next;
      lastTime = 0;
      if (overlayOpen) {
        cancelAnimationFrame(frame);
        frame = 0;
      } else invalidate();
    });
    overlayObserver.observe(document.body, { attributes: true, attributeFilter: ['class'] });

    stage?.addEventListener('pointermove', pointer, { passive: true });
    stage?.addEventListener('pointerleave', leave, { passive: true });
    window.addEventListener('scroll', invalidate, { passive: true });
    window.addEventListener('resize', invalidate, { passive: true });
    document.addEventListener('visibilitychange', visibility);
    reducedQuery.addEventListener?.('change', preference);
    coarseQuery.addEventListener?.('change', preference);
    canvas?.addEventListener('webglcontextlost', event => {
      event.preventDefault();
      renderer = null;
      canvas.dataset.rendererState = 'context-lost';
      canvas.dataset.rendererError = 'WebGL context was lost. CSS depth fallback is active.';
      stage?.classList.remove('webgl-ready');
    });
    canvas?.addEventListener('webglcontextrestored', initRenderer);
    const resizeObserver = 'ResizeObserver' in window ? new ResizeObserver(invalidate) : null;
    if (stage) resizeObserver?.observe(stage);

    initRenderer();
    document.documentElement.classList.add('motion-ready');
    refresh();
    window.YouphoriaMotion = {
      refresh,
      destroy() {
        stopped = true;
        cancelAnimationFrame(frame);
        reveals?.disconnect();
        visibilityObserver?.disconnect();
        overlayObserver.disconnect();
        resizeObserver?.disconnect();
        renderer?.destroy();
        stage?.removeEventListener('pointermove', pointer);
        stage?.removeEventListener('pointerleave', leave);
        window.removeEventListener('scroll', invalidate);
        window.removeEventListener('resize', invalidate);
        document.removeEventListener('visibilitychange', visibility);
        reducedQuery.removeEventListener?.('change', preference);
        coarseQuery.removeEventListener?.('change', preference);
      }
    };
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready, { once: true });
  else ready();
})();
