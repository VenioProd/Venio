import { heightAt, type CurvePoint } from './curve'

/** Rideau de lumière : la hauteur du voile est la donnée, `n` la part du passé, `cu` la position lue. */
const FRAGMENT = `precision highp float;uniform vec2 r;uniform sampler2D d;uniform float n,cu,sol,ph,cl;uniform vec3 ca,cb,cf;
float h1(float x){return fract(sin(x*127.1)*43758.5453);}
float vn(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float v2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*v2(p);p=p*2.03+7.1;a*=.5;}return s;}
vec4 D(float x){return texture2D(d,vec2(clamp(x,.001,.999),.5));}
float H(float x){vec4 t=D(x);return t.r+t.g/255.;}
vec3 rideau(vec2 p){float a=r.x/r.y,px=1./r.y;float w=(fb(vec2(p.x*7.+ph,p.y*1.3))-.5)*.028*smoothstep(0.,.5,p.y);float x=p.x+w*.5;
 float hh=H(x);float dy=hh-p.y;float passe=smoothstep(n+.004,n-.004,p.x);
 float pl=pow(vn(x*230.*a/1.6+3.),2.)*.55+vn(x*64.*a/1.6)*.5+vn(x*19.)*.45;pl*=.62+.6*fb(vec2(x*26.,p.y*2.2+ph));
 float voile=0.;if(dy>0.){voile=exp(-dy*3.1)*.95+exp(-dy*14.)*.8;voile*=pl;}
 float e=(H(x+.0015)-H(x-.0015))/(.003*a);float dl=abs(p.y-H(p.x))/sqrt(1.+e*e);
 float fil=exp(-dl*dl/(px*px*3.2))*1.5+exp(-dl/.006)*.42+exp(-dl/.034)*.2;
 float haut=dy<0.?exp(dy*7.5)*.16*pl+exp(dy*26.)*.16:0.;
 float vol=D(p.x).b;float base=exp(-p.y/(.02+vol*.13))*vol*1.25*(.55+.7*vn(p.x*320.*a/1.6));
 vec3 A=mix(cf,ca,passe),B=mix(cf*vec3(.6,.55,1.),cb,passe);vec3 c1=mix(B,A,smoothstep(0.,.42,dy));c1=mix(c1,vec3(.92,.98,1.),exp(-max(dy,0.)*30.)*.55);
 float fu=1.-passe;float ray=.35+.65*step(.42,fract(gl_FragCoord.x/r.x*a*46.));
 vec3 c=c1*(voile+haut)*mix(.42,1.,passe)+mix(vec3(.75,.93,1.),A,mix(.55,.2,passe))*fil*mix(ray*.8,1.,passe)+B*base*mix(.3,1.,passe);
 c+=mix(ca,vec3(1.),.55)*exp(-abs(p.x-cu)*a/.0011)*step(p.y,H(cu))*.8+ca*exp(-abs(p.x-cu)*a/.03)*step(p.y,H(cu)+.02)*.32;
 float dp=length(vec2((p.x-cu)*a,p.y-H(cu)));c+=vec3(1.)*exp(-dp*dp/.000028)*1.6+ca*exp(-dp/.028)*.9+cb*exp(-dp/.12)*.25;return c;}
void main(){vec2 q=gl_FragCoord.xy/r;float y=(q.y-sol)/(1.-sol);vec3 c;
 if(y>=0.){c=rideau(vec2(q.x,y));vec2 s=floor(gl_FragCoord.xy/2.2);float e=step(.9988,h2(s));c+=e*vec3(.5,.6,.75)*h2(s+3.)*smoothstep(.2,.8,y)*.55;}
 else{float t=-q.y+sol;float k=t/sol;vec2 m=vec2(q.x+(fb(vec2(q.x*30.,t*190./(1.+k*3.)))-.5)*.035*k,t*1.05/(1.-sol));c=rideau(m)*.36*exp(-k*2.3)*(.55+.75*fb(vec2(q.x*9.,t*230./(1.+k*4.))));c+=cb*.05*exp(-k*5.);}
 c+=mix(cf,cb,step(q.x,n))*.16*exp(-abs(y)*r.y/r.x*26.)*(.5+.5*D(q.x).r);
 c*=smoothstep(0.,.05,q.x)*smoothstep(1.,.95,q.x)*.35+.65;
 c=1.-exp(-c*1.55);c=pow(c,vec3(.94));c+=(h2(gl_FragCoord.xy)-.5)/200.;gl_FragColor=vec4(c,1.);}`
const VERTEX = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'

const SAMPLES = 1024
const NEAR = [0.12, 0.34, 1]
const LOW = [0.08, 0.66, 1]
const FORECAST = [0.54, 0.34, 1]

export interface AuroreData {
  points: CurvePoint[]
  /** Colonnes au pied du rideau (entrées du mois), hauteur de 0 à 1. */
  bars: { x: number; h: number; width: number }[]
  /** Abscisse d'aujourd'hui : au-delà, la courbe est prévue. */
  today: number
  /** Part basse du dessin occupée par le reflet. */
  floor: number
}

export class Aurore {
  private readonly buffer = document.createElement('canvas')
  private readonly gl: WebGLRenderingContext | null
  private program: WebGLProgram | null = null
  private texture: WebGLTexture | null = null

  constructor(
    private readonly canvas: HTMLCanvasElement,
    private data: AuroreData,
  ) {
    const gl = this.buffer.getContext('webgl', { preserveDrawingBuffer: true, antialias: false })
    this.gl = gl
    if (!gl) return
    const program = gl.createProgram()
    for (const [type, source] of [
      [gl.VERTEX_SHADER, VERTEX],
      [gl.FRAGMENT_SHADER, FRAGMENT],
    ] as const) {
      const shader = gl.createShader(type)
      if (!shader) return
      gl.shaderSource(shader, source)
      gl.compileShader(shader)
      gl.attachShader(program, shader)
    }
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return
    gl.useProgram(program)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const position = gl.getAttribLocation(program, 'a')
    gl.enableVertexAttribArray(position)
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)
    this.program = program
    this.upload()
  }

  setData(data: AuroreData) {
    this.data = data
    this.upload()
  }

  private upload() {
    const { gl, data } = this
    if (!gl || !this.program) return
    const pixels = new Uint8Array(SAMPLES * 4)
    for (let i = 0; i < SAMPLES; i++) {
      const x = (i + 0.5) / SAMPLES
      const height = Math.max(0, Math.min(0.999, heightAt(data.points, x))) * 255
      let bar = 0
      for (const b of data.bars) bar = Math.max(bar, b.h * Math.max(0, 1 - Math.pow(Math.abs(x - b.x) / b.width, 4)))
      pixels[i * 4] = Math.floor(height)
      pixels[i * 4 + 1] = Math.floor((height % 1) * 255)
      pixels[i * 4 + 2] = Math.floor(bar * 255)
      pixels[i * 4 + 3] = 255
    }
    if (this.texture) gl.deleteTexture(this.texture)
    this.texture = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, this.texture)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, SAMPLES, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, pixels)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  }

  /** `cursor` : abscisse lue ; `phase` : dérive lente des plis. */
  render(cursor: number, phase: number) {
    const { canvas, gl, data } = this
    if (!canvas.clientWidth || !canvas.clientHeight) return
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5)
    const width = Math.round(canvas.clientWidth * ratio)
    const height = Math.round(canvas.clientHeight * ratio)
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width
      canvas.height = height
    }
    const context = canvas.getContext('2d')
    if (!context) return
    if (!gl || !this.program) {
      this.fallback(context)
      return
    }
    if (this.buffer.width !== width || this.buffer.height !== height) {
      this.buffer.width = width
      this.buffer.height = height
    }
    gl.viewport(0, 0, width, height)
    const at = (name: string) => gl.getUniformLocation(this.program!, name)
    gl.uniform2f(at('r'), width, height)
    gl.uniform1f(at('n'), data.today)
    gl.uniform1f(at('cu'), cursor)
    gl.uniform1f(at('sol'), data.floor)
    gl.uniform1f(at('ph'), phase)
    gl.uniform3fv(at('ca'), NEAR)
    gl.uniform3fv(at('cb'), LOW)
    gl.uniform3fv(at('cf'), FORECAST)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
    context.drawImage(this.buffer, 0, 0)
  }

  /** Sans WebGL : aire simple, même donnée. */
  private fallback(context: CanvasRenderingContext2D) {
    const { width, height } = this.canvas
    const base = height * (1 - this.data.floor)
    context.clearRect(0, 0, width, height)
    const fill = context.createLinearGradient(0, 0, 0, base)
    fill.addColorStop(0, '#3ec0ff')
    fill.addColorStop(1, '#0a1c2c')
    context.fillStyle = fill
    context.beginPath()
    context.moveTo(0, base)
    for (let x = 0; x <= width; x += 4) context.lineTo(x, base * (1 - heightAt(this.data.points, x / width)))
    context.lineTo(width, base)
    context.fill()
  }

  dispose() {
    this.gl?.getExtension('WEBGL_lose_context')?.loseContext()
  }
}
