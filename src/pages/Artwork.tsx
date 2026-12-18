import {useEffect, useRef, useState} from 'react';
import {Pause, Play} from 'lucide-react';

// Sweep a round cross-section along a trefoil. The two parameters wrap at 2π.
const vertex = `
attribute vec2 uv;
uniform vec3 angles;
varying vec3 normal;
varying vec3 world;
varying vec2 coord;
vec3 curve(float s){
  return vec3(sin(s)+2.*sin(2.*s),cos(s)-2.*cos(2.*s),-sin(3.*s));
}
mat2 rotate(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
void main(){
  float t=uv.x;
  vec3 center=curve(t);
  vec3 tangent=normalize(curve(t+.001)-curve(t-.001));
  vec3 side=normalize(cross(tangent,vec3(0.,0.,1.)));
  vec3 n=side*cos(uv.y)+cross(tangent,side)*sin(uv.y);
  vec3 pos=center+.59*n;
  pos.yz=rotate(angles.x)*pos.yz;
  pos.xz=rotate(angles.y)*pos.xz;
  pos.xy=rotate(angles.z)*pos.xy;
  n.yz=rotate(angles.x)*n.yz;
  n.xz=rotate(angles.y)*n.xz;
  n.xy=rotate(angles.z)*n.xy;
  normal=n; world=pos; coord=uv;
  gl_Position=vec4(pos.xy*vec2(.237,.262),-pos.z*.18,1.);
}`;
const fragment = `
precision highp float;
varying vec3 normal;
varying vec3 world;
varying vec2 coord;
uniform float time;
uniform float lightMode;
void main(){
  vec3 n=normalize(normal);
  float edge=pow(1.-abs(n.z),2.);
  float phase=coord.x*3.-time;
  float sheen=dot(n,normalize(vec3(.4,.8,.55)));
  float band=sin(coord.y*44.+coord.x*88.-2.*time);
  float crosscut=sin(coord.x*176.);
  float hue=smoothstep(-1.,1.,sin(coord.x*2.+time*.35)+world.y*.31);
  vec3 pigment=mix(vec3(.36,.26,1.),vec3(.02,.92,.89),hue);
  vec3 base=mix(vec3(.05,.085,.20),pigment,.15+.17*sheen);
  float shine=pow(max(0.,1.-abs(sheen-.67)),13.);
  float gleam=pow(max(0.,1.-abs(n.y+.55)),18.);
  float lines=smoothstep(.15,1.,band)*.32+smoothstep(.85,1.,crosscut)*.11;
  vec3 col=base+pigment*(lines+.23+.2*sin(phase)+.42*shine+.5*edge);
  col+=vec3(.83,.95,1.)*(.44*shine+.35*gleam+edge*.7)*(.76+.24*band);
  col+=vec3(.6,.9,1.)*pow(.5+.5*cos(phase),45.)*.28;
  col*=smoothstep(-2.,1.4,world.z)*.58+.47;
  col*=1.-lightMode*.14;
  gl_FragColor=vec4(col,1.);
}`;

function setup(canvas: HTMLCanvasElement) {
  const gl=canvas.getContext('webgl',{alpha:true,antialias:true,powerPreference:'low-power'});
  if(!gl) return;
  const program=gl.createProgram();
  if(!program) return;
  for(const [type,src] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]] as const){
    const shader=gl.createShader(type);
    if(!shader) return;
    gl.shaderSource(shader,src);
    gl.compileShader(shader);
    gl.attachShader(program,shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS)){gl.deleteProgram(program);return;}
  gl.useProgram(program);
  const u=320,v=72, tau=2*Math.PI;
  const coords=[],indices=[];
  for(let i=0;i<=u;i++)for(let j=0;j<=v;j++){
    coords.push(tau*i/u,tau*j/v);
    if(i===u||j===v) continue;
    const k=i*(v+1)+j, next=k+v+1;
    indices.push(k,next,k+1,next,next+1,k+1);
  }
  const positions=gl.createBuffer(), triangles=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,positions);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(coords),gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,triangles);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices),gl.STATIC_DRAW);
  const uv=gl.getAttribLocation(program,'uv');
  gl.vertexAttribPointer(uv,2,gl.FLOAT,false,0,0);
  gl.enableVertexAttribArray(uv);
  gl.enable(gl.DEPTH_TEST);
  const time=gl.getUniformLocation(program,'time'),angles=gl.getUniformLocation(program,'angles'),light=gl.getUniformLocation(program,'lightMode');
  return {
    draw(t:number,x:number,y:number,dark:boolean){
      gl.viewport(0,0,canvas.width,canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      gl.uniform1f(time,t);
      gl.uniform1f(light,dark?0:1);
      gl.uniform3f(angles,.26+.21*Math.sin(t*.47)+y,.13+.27*Math.cos(t*.32)+x,.42+t*.105);
      gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0);
    },
    dispose(){gl.deleteBuffer(positions);gl.deleteBuffer(triangles);gl.deleteProgram(program);}
  };
}

export function Sculpture({ar,dark}:{ar:boolean;dark:boolean}){
  const canvas=useRef<HTMLCanvasElement>(null);
  const [paused,setPaused]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [ready,setReady]=useState(false);
  const playing=useRef(!paused);
  const theme=useRef(dark);
  const refresh=useRef(()=>{});
  useEffect(()=>{
    theme.current=dark;
    playing.current=!paused;
    refresh.current();
  },[paused,dark]);
  useEffect(()=>{
    const el=canvas.current;
    if(!el)return;
    const renderer=setup(el);
    if(!renderer)return;
    let running=true,visible=false,raf=0,previous=0,t=0,x=0,y=0,tx=0,ty=0;
    const draw=()=>renderer.draw(t,x,y,theme.current);
    const frame=(now:number)=>{
      raf=0;
      if(!running||!visible||!playing.current||document.hidden)return;
      if(now-previous>=32){
        t+=Math.min(.055,(now-previous)/1000);
        previous=now;
        x+=(tx-x)*.12; y+=(ty-y)*.12;
        draw();
      }
      raf=requestAnimationFrame(frame);
    };
    const sync=()=>{
      cancelAnimationFrame(raf);
      if(!visible||document.hidden)return;
      draw();
      if(playing.current)raf=requestAnimationFrame(frame);
    };
    refresh.current=sync;
    const size=new ResizeObserver(()=>{
      const d=Math.min(2,window.devicePixelRatio || 1);
      el.width=Math.round(el.clientWidth*d);
      el.height=Math.round(el.clientHeight*d);
      sync();
    });
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()});
    const move=(e:PointerEvent)=>{
      if(e.pointerType!=='mouse')return;
      const rect=el.getBoundingClientRect();
      tx=((e.clientX-rect.left)/rect.width-.5)*.8;
      ty=((e.clientY-rect.top)/rect.height-.5)*.7;
    };
    const reset=()=>{tx=ty=0};
    const lost=()=>{running=false;cancelAnimationFrame(raf);setReady(false)};
    const reduce=matchMedia('(prefers-reduced-motion: reduce)');
    const onReduce=()=>setPaused(reduce.matches);
    el.addEventListener('pointermove',move);
    el.addEventListener('pointerleave',reset);
    el.addEventListener('webglcontextlost',lost);
    document.addEventListener('visibilitychange',sync);
    reduce.addEventListener('change',onReduce);
    size.observe(el);observer.observe(el);setReady(true);
    return ()=>{
      running=false;refresh.current=()=>{};
      cancelAnimationFrame(raf);size.disconnect();observer.disconnect();
      el.removeEventListener('pointermove',move);el.removeEventListener('pointerleave',reset);
      el.removeEventListener('webglcontextlost',lost);
      document.removeEventListener('visibilitychange',sync);reduce.removeEventListener('change',onReduce);
      renderer.dispose();
    };
  },[]);
  const label=paused?(ar?'تشغيل الحركة':'Play animation'):(ar?'إيقاف الحركة':'Pause animation');
  return <div className="sculpture" dir="ltr">
    <canvas ref={canvas} aria-hidden="true" className={ready?'rendered':''}/>
    {ready && <button className="motion-toggle" type="button" onClick={()=>setPaused(v=>!v)} aria-label={label} title={label}>{paused?<Play size={15}/>:<Pause size={15}/>}</button>}
  </div>;
}
