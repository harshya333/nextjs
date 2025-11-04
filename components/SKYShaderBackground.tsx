"use client"
import { useEffect, useRef, useState } from "react"

export default function SKYShaderBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [isInFocus, setIsInFocus] = useState(true)
  const animationIdRef = useRef<number | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    // Intersection Observer for viewport culling
    const observer = new IntersectionObserver(
      (entries) => {
        setIsVisible(entries[0].isIntersecting)
      },
      { threshold: 0.1 }
    )

    observer.observe(canvas)

    // Focus/blur listeners for performance throttling
    const handleFocus = () => setIsInFocus(true)
    const handleBlur = () => setIsInFocus(false)

    window.addEventListener('focus', handleFocus)
    window.addEventListener('blur', handleBlur)

    return () => {
      observer.disconnect()
      window.removeEventListener('focus', handleFocus)
      window.removeEventListener('blur', handleBlur)
    }
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    // === SHADER SOURCE ===
    const fragSource = `#version 300 es
precision highp float;
out vec4 O;
uniform float time;
uniform vec2 resolution;
#define FC gl_FragCoord.xy
#define R resolution
#define MN min(R.x,R.y)
#define T ((time+660.) * 2.0) 
#define S smoothstep
#define N normalize
#define rot(a) mat2(cos((a)-vec4(0,11,33,0)))
float rnd(vec2 p) {
  p=fract(p*vec2(12.9898,78.233));
  p+=dot(p,p+34.56);
  return fract(p.x*p.y);
}
float noise(vec2 p) {
  vec2 i=floor(p), f=fract(p), u=f*f*(3.-2.*f), k=vec2(1,0);
  float
  a=rnd(i),
  b=rnd(i+k),
  c=rnd(i+k.yx),
  d=rnd(i+1.);
  return mix(mix(a,b,u.x),mix(c,d,u.x),u.y);
}
float fbm(vec2 p) {
  float t=.0, a=1., h=.0; mat2 m=mat2(1.,-1.2,.2,1.2);
  for (float i=.0; i<5.; i++) {
    t+=a*noise(p);
    p*=2.*m;
    a*=.5;
    h+=a;
  }
  return t/h;
}
void main() {
  vec2 uv=(FC-.5*R)/R.y, k=vec2(0,T*.015); 
  vec3 col=vec3(1);
  uv.x+=.25;
  uv*=vec2(2,1);
  float n=fbm(uv*.28+vec2(-T*.01,0));
  n=noise(uv*3.+n*2.);
  col.r-=fbm(uv+k+n);
  col.g-=fbm(uv*1.003+k+n+.003);
  col.b-=fbm(uv*1.006+k+n+.006);
  col=mix(col,vec3(1),dot(col,vec3(.21,.71,.07)));

  // 🔵 change from gray (.08) to blue (0.0, 0.0, 0.2)
  col = mix(vec3(0.0157, 0.851, 1.0), col, min(time * 0.2, 0.7));

  col=clamp(col,.08,1.);
  O=vec4(col,1);
}`

    const vertSource = `#version 300 es
precision highp float;
in vec4 position;
void main(){gl_Position=position;}
`

    let gl: WebGL2RenderingContext
    let program: WebGLProgram
    let buffer: WebGLBuffer
    let vs: WebGLShader
    let fs: WebGLShader
    const vertices = new Float32Array([-1, 1, -1, -1, 1, 1, 1, -1])

    const dpr = Math.max(1, window.devicePixelRatio)
    const resize = () => {
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
    }
    resize()

    gl = canvas.getContext("webgl2")!
    gl.viewport(0, 0, canvas.width * dpr, canvas.height * dpr)

    const compile = (shader: WebGLShader, source: string) => {
      gl.shaderSource(shader, source)
      gl.compileShader(shader)
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error(gl.getShaderInfoLog(shader))
      }
    }

    const setup = () => {
      vs = gl.createShader(gl.VERTEX_SHADER)!
      fs = gl.createShader(gl.FRAGMENT_SHADER)!
      compile(vs, vertSource)
      compile(fs, fragSource)
      program = gl.createProgram()!
      gl.attachShader(program, vs)
      gl.attachShader(program, fs)
      gl.linkProgram(program)
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        console.error(gl.getProgramInfoLog(program))
      }
    }

    const init = () => {
      buffer = gl.createBuffer()!
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
      gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW)
      const position = gl.getAttribLocation(program, "position")
      gl.enableVertexAttribArray(position)
      gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)
      ;(program as any).resolution = gl.getUniformLocation(program, "resolution")
      ;(program as any).time = gl.getUniformLocation(program, "time")
    }

    const render = (now = 0) => {
      if (!program) return

      // Skip rendering if not visible for performance
      if (!isVisible) return

      gl.clearColor(0, 0, 0, 1)
      gl.clear(gl.COLOR_BUFFER_BIT)
      const activateProgram = gl.useProgram.bind(gl)
      activateProgram(program)
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
      gl.uniform2f((program as any).resolution, canvas.width, canvas.height)
      gl.uniform1f((program as any).time, now * 1e-3)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    }

    setup()
    init()

    let lastRenderTime = 0
    const loop = (now: number) => {
      // Throttle FPS based on focus state for better performance
      const targetFPS = isInFocus ? 60 : 30
      const targetInterval = 1000 / targetFPS

      if (now - lastRenderTime >= targetInterval) {
        render(now)
        lastRenderTime = now
      }

      if (isVisible) {
        animationIdRef.current = requestAnimationFrame(loop)
      }
    }

    // Start loop only when visible
    if (isVisible) {
      animationIdRef.current = requestAnimationFrame(loop)
    }

    window.addEventListener("resize", resize)
    return () => {
      window.removeEventListener("resize", resize)
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current)
      }
    }
  }, [isVisible, isInFocus])

  return <canvas ref={canvasRef} className="w-full h-full screen absolute inset-0 -z-10" />
}

export function PurpleShaderBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    // === SHADER SOURCE WITH PURPLE TONES ===
    const fragSource = `#version 300 es
precision highp float;
out vec4 O;
uniform float time;
uniform vec2 resolution;
#define FC gl_FragCoord.xy
#define R resolution
#define MN min(R.x,R.y)
#define T ((time+660.) * 2.0) 
#define S smoothstep
#define N normalize
#define rot(a) mat2(cos((a)-vec4(0,11,33,0)))
float rnd(vec2 p) {
  p=fract(p*vec2(12.9898,78.233));
  p+=dot(p,p+34.56);
  return fract(p.x*p.y);
}
float noise(vec2 p) {
  vec2 i=floor(p), f=fract(p), u=f*f*(3.-2.*f), k=vec2(1,0);
  float
  a=rnd(i),
  b=rnd(i+k),
  c=rnd(i+k.yx),
  d=rnd(i+1.);
  return mix(mix(a,b,u.x),mix(c,d,u.x),u.y);
}
float fbm(vec2 p) {
  float t=.0, a=1., h=.0; mat2 m=mat2(1.,-1.2,.2,1.2);
  for (float i=.0; i<5.; i++) {
    t+=a*noise(p);
    p*=2.*m;
    a*=.5;
    h+=a;
  }
  return t/h;
}
void main() {
  vec2 uv=(FC-.5*R)/R.y, k=vec2(0,T*.015); 
  vec3 col=vec3(1);
  uv.x+=.25;
  uv*=vec2(2,1);
  float n=fbm(uv*.28+vec2(-T*.01,0));
  n=noise(uv*3.+n*2.);
  col.r-=fbm(uv+k+n);
  col.g-=fbm(uv*1.003+k+n+.003);
  col.b-=fbm(uv*1.006+k+n+.006);
  col=mix(col,vec3(1),dot(col,vec3(.21,.71,.07)));

  // Purple tones instead of blue
  col = mix(vec3(0.4, 0.2, 0.8), col, min(time * 0.2, 0.7));

  col=clamp(col,.08,1.);
  O=vec4(col,1);
}`

    const vertSource = `#version 300 es
precision highp float;
in vec4 position;
void main(){gl_Position=position;}
`

    let gl: WebGL2RenderingContext
    let program: WebGLProgram
    let buffer: WebGLBuffer
    let vs: WebGLShader
    let fs: WebGLShader
    const vertices = new Float32Array([-1, 1, -1, -1, 1, 1, 1, -1])

    const dpr = Math.max(1, window.devicePixelRatio)
    const resize = () => {
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
    }
    resize()

    gl = canvas.getContext("webgl2")!
    gl.viewport(0, 0, canvas.width * dpr, canvas.height * dpr)

    const compile = (shader: WebGLShader, source: string) => {
      gl.shaderSource(shader, source)
      gl.compileShader(shader)
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error(gl.getShaderInfoLog(shader))
      }
    }

    const setup = () => {
      vs = gl.createShader(gl.VERTEX_SHADER)!
      fs = gl.createShader(gl.FRAGMENT_SHADER)!
      compile(vs, vertSource)
      compile(fs, fragSource)
      program = gl.createProgram()!
      gl.attachShader(program, vs)
      gl.attachShader(program, fs)
      gl.linkProgram(program)
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        console.error(gl.getProgramInfoLog(program))
      }
    }

    const init = () => {
      buffer = gl.createBuffer()!
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
      gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW)
      const position = gl.getAttribLocation(program, "position")
      gl.enableVertexAttribArray(position)
      gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)
      ;(program as any).resolution = gl.getUniformLocation(program, "resolution")
      ;(program as any).time = gl.getUniformLocation(program, "time")
    }

    const render = (now = 0) => {
      if (!program) return

      // Skip rendering if not visible for performance
      if (!isVisible) return

      gl.clearColor(0, 0, 0, 1)
      gl.clear(gl.COLOR_BUFFER_BIT)
      const activateProgram = gl.useProgram.bind(gl)
      activateProgram(program)
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
      gl.uniform2f((program as any).resolution, canvas.width, canvas.height)
      gl.uniform1f((program as any).time, now * 1e-3)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    }

    setup()
    init()

    const loop = (now: number) => {
      render(now)
      requestAnimationFrame(loop)
    }
    loop(0)

    window.addEventListener("resize", resize)
    return () => window.removeEventListener("resize", resize)
  }, [])

  return <canvas ref={canvasRef} className="w-full h-full screen absolute inset-0 -z-10" />
}
