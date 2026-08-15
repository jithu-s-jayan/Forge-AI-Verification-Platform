'use client';

import React, { useEffect, useRef } from 'react';

export default function ShaderCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!gl) return;

    const vs = `
      attribute vec2 a_position;
      varying vec2 v_texCoord;
      void main() {
        v_texCoord = a_position * 0.5 + 0.5;
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `;

    const fs = `
      precision highp float;
      uniform float u_time;
      uniform vec2 u_resolution;
      varying vec2 v_texCoord;

      float hash(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      void main() {
        vec2 uv = v_texCoord;
        vec3 obsidian = vec3(0.05, 0.06, 0.07);
        vec3 mint = vec3(0.60, 0.78, 0.70);

        // Subtle grid
        vec2 grid = fract(uv * 40.0);
        float line = step(0.98, max(grid.x, grid.y));

        // Moving data pulses
        float pulse = step(0.998, hash(uv + floor(u_time * 2.0) * 0.01));

        // Gradient background
        float d = length(uv - 0.5);
        vec3 color = mix(obsidian, obsidian * 1.2, 1.0 - d);

        color += line * 0.025; // Faint grid line
        color = mix(color, mint, pulse * 0.25); // Data pulse

        gl_FragColor = vec4(color, 1.0);
      }
    `;

    const activeGl = gl as WebGLRenderingContext;

    function createShader(type: number, src: string) {
      const s = activeGl.createShader(type);
      if (!s) return null;
      activeGl.shaderSource(s, src);
      activeGl.compileShader(s);
      return s;
    }

    const vShader = createShader(activeGl.VERTEX_SHADER, vs);
    const fShader = createShader(activeGl.FRAGMENT_SHADER, fs);
    if (!vShader || !fShader) return;

    const program = activeGl.createProgram();
    if (!program) return;
    activeGl.attachShader(program, vShader);
    activeGl.attachShader(program, fShader);
    activeGl.linkProgram(program);
    activeGl.useProgram(program);

    const buf = activeGl.createBuffer();
    activeGl.bindBuffer(activeGl.ARRAY_BUFFER, buf);
    activeGl.bufferData(
      activeGl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      activeGl.STATIC_DRAW
    );

    const pos = activeGl.getAttribLocation(program, 'a_position');
    activeGl.enableVertexAttribArray(pos);
    activeGl.vertexAttribPointer(pos, 2, activeGl.FLOAT, false, 0, 0);

    const uTime = activeGl.getUniformLocation(program, 'u_time');
    const uRes = activeGl.getUniformLocation(program, 'u_resolution');

    let animationFrameId: number;

    const resize = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      activeGl.viewport(0, 0, canvas.width, canvas.height);
      if (uRes) activeGl.uniform2f(uRes, canvas.width, canvas.height);
    };

    window.addEventListener('resize', resize);
    resize();

    const render = (t: number) => {
      if (uTime) activeGl.uniform1f(uTime, t * 0.001);
      activeGl.drawArrays(activeGl.TRIANGLE_STRIP, 0, 4);
      animationFrameId = requestAnimationFrame(render);
    };

    render(0);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full -z-10 opacity-70 pointer-events-none"
    />
  );
}
