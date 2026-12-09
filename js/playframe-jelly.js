var PlayframeJelly=(()=>{var L=Object.defineProperty;var F=Object.getOwnPropertyDescriptor;var D=Object.getOwnPropertyNames;var U=Object.prototype.hasOwnProperty;var G=(f,t)=>{for(var l in t)L(f,l,{get:t[l],enumerable:!0})},B=(f,t,l,e)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of D(t))!U.call(f,o)&&o!==l&&L(f,o,{get:()=>t[o],enumerable:!(e=F(t,o))||e.enumerable});return f};var O=f=>B(L({},"__esModule",{value:!0}),f);var Z={};G(Z,{initJellyFrame:()=>N});var _=(1+Math.sqrt(5))/2,k=1/_,W=1/480,X=6e3,z=60,P=2;function H(f=1){return{rest:20*f,reach:58*f,range:230*f,spread:89*f,bodyRadius:21*f,stiffness:70,damping:2*Math.sqrt(70)/_**3,coupling:2e4,refillTime:k}}function Y(f,t,l=P){let e=[],o=(i,u,r)=>{let a=Math.max(1,Math.round(u/l));for(let c=0;c<a;c++)e.push({edge:i,...r((c+.5)/a)})};return o(0,f,i=>({x:i*f,y:0,nx:0,ny:1,tx:1,ty:0})),o(1,t,i=>({x:f,y:i*t,nx:-1,ny:0,tx:0,ty:1})),o(2,f,i=>({x:f-i*f,y:t,nx:0,ny:-1,tx:-1,ty:0})),o(3,t,i=>({x:0,y:t-i*t,nx:1,ny:0,tx:0,ty:-1})),e}var S=class{constructor(t,l,e=1){this.width=t,this.height=l,this.p=H(e),this.samples=Y(t,l),this.cornerDistance=this.samples.map(i=>Math.min(...[[0,0],[t,0],[0,l],[t,l]].map(([u,r])=>Math.hypot(i.x-u,i.y-r))));let o=this.samples.length;this.thickness=new Float32Array(o).fill(.5),this.velocity=new Float32Array(o),this.target=new Float32Array(o).fill(this.p.rest),this.ceiling=new Float32Array(o).fill(1/0),this.pressLimit=new Float32Array(o).fill(1/0),this.along=new Float32Array(o)}step(t,l){t=Math.min(Math.max(t,0),1/30),this.updateTargets(l,t);let e=Math.max(1,Math.ceil(t/W));for(let o=0;o<e;o++)this.integrate(t/e);return this.isSettled()}updateTargets(t,l){let{p:e,samples:o,target:i,pressLimit:u}=this;i.fill(0),u.fill(1/0),t&&(o.forEach((r,a)=>{let c=t.x-r.x,m=t.y-r.y,n=c*r.nx+m*r.ny;if(n<=-12||n>=e.range)return;let p=c*r.tx+m*r.ty;if(Math.abs(p)>=e.spread*3.5)return;let s=1-Math.max(n,0)/e.range,h=p/e.spread,g=e.reach*s*s*Math.exp(-h*h/2);Math.abs(g)>Math.abs(i[a])&&(i[a]=g)}),this.press(t)),this.updateCeiling(l);for(let r=0;r<i.length;r++)i[r]+=e.rest}press(t){let{p:l,samples:e,target:o,pressLimit:i,along:u}=this,r=l.bodyRadius,a=r*2.4,c=[0,0,0,0],m=[0,0,0,0];e.forEach((s,h)=>{let g=t.x-s.x,y=t.y-s.y,E=g*s.nx+y*s.ny,T=g*s.tx+y*s.ty;u[h]=T;let b=l.rest;if(!(E<b+o[h]+r&&Math.abs(T)<r*8))return;let v=Math.max(E-r+T*T/(2*a),.5);i[h]=Math.min(i[h],v),b+o[h]>v&&(c[s.edge]+=(b+o[h]-v)*P,m[s.edge]=Math.max(m[s.edge],Math.abs(T)),o[h]=v-b)});let n=r*_*1.9,p=c.map(s=>s/2/(n*Math.sqrt(Math.PI)));e.forEach((s,h)=>{if(p[s.edge]<=0)return;let g=Math.abs(u[h])-m[s.edge]*k;if(g<=0||g>=n*4)return;let y=g/n;o[h]+=p[s.edge]*Math.exp(-y*y)})}updateCeiling(t){let{p:l,ceiling:e,pressLimit:o}=this,i=(l.rest+4)/Math.max(l.refillTime,.05)*t,u=e.length;for(let r=0;r<u;r++){let a=e[r]+i;e[r]=Math.min(o[r],a>l.rest*4+60?1/0:a)}for(let r=0;r<2;r++){let a=Float32Array.from(e);for(let c=0;c<u;c++){let m=a[(c-1+u)%u],n=a[(c+1)%u];!isFinite(a[c])||!isFinite(m)||!isFinite(n)||(e[c]=Math.min(o[c],(m+2*a[c]+n)/4))}}}integrate(t){let{p:l,thickness:e,velocity:o,target:i,ceiling:u}=this,r=e.length,a=l.stiffness,c=l.coupling*(2/P)**2,m=l.damping;for(let n=0;n<r;n++){let p=e[n===0?r-1:n-1],s=e[n===r-1?0:n+1],h=a*(i[n]-e[n])+c*(p+s-2*e[n])-m*o[n],g=e[n]-u[n];g>0&&(h-=X*g+z*o[n]),o[n]+=h*t}for(let n=0;n<r;n++)e[n]=Math.max(.5,e[n]+o[n]*t)}isSettled(){let t=0,l=0;for(let e=0;e<this.thickness.length;e++)t=Math.max(t,Math.abs(this.velocity[e])),l=Math.max(l,Math.abs(this.thickness[e]-this.target[e]));return t<.15||t<1.5&&l<.3}kick(t,l,e=40){let o=0,i=1/0;this.samples.forEach((r,a)=>{let c=(r.x-t.x)**2+(r.y-t.y)**2;c<i&&(i=c,o=a)});let u=this.velocity.length;for(let r=-e;r<=e;r++){let a=r/e,c=(1-a*a)*Math.exp(-a*a);this.velocity[((o+r)%u+u)%u]-=l*c}}innerOutline(){let t=this.width,l=this.height,e=[[],[],[],[]];this.samples.forEach((s,h)=>e[s.edge].push({s,t:this.thickness[h]}));let[o,i,u,r]=e,a=[r.at(-1).t,o[0].t],c=[t-i[0].t,o.at(-1).t],m=[t-i.at(-1).t,l-u[0].t],n=[r[0].t,l-u.at(-1).t],p=[a];return o.forEach(({s,t:h})=>{s.x>a[0]&&s.x<c[0]&&p.push([s.x,h])}),p.push(c),i.forEach(({s,t:h})=>{s.y>c[1]&&s.y<m[1]&&p.push([t-h,s.y])}),p.push(m),u.forEach(({s,t:h})=>{s.x<m[0]&&s.x>n[0]&&p.push([s.x,l-h])}),p.push(n),r.forEach(({s,t:h})=>{s.y<n[1]&&s.y>a[1]&&p.push([h,s.y])}),p}};var j=`
attribute vec2 aPos;
uniform vec2 uRes;
varying vec2 vPos;
void main() {
  vPos = vec2((aPos.x * 0.5 + 0.5) * uRes.x, (0.5 - aPos.y * 0.5) * uRes.y);
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,q=`
precision highp float;
varying vec2 vPos;
uniform vec2 uRes;
uniform float uDpr, uScale, uTexW;
uniform vec2 uGrid;
uniform sampler2D uProfile;
uniform vec3 uDeep, uBright;
uniform vec2 uCursor;
uniform float uGlow;

float prof(float row, float coord, float len, float n) {
  float t = clamp(coord / len, 0.0, 1.0);
  float x = (t * (n - 1.0) + 0.5) / uTexW;
  return texture2D(uProfile, vec2(x, (row + 0.5) / 4.0)).r * 255.0 / 4.0;
}
float smin(float a, float b, float k) {
  float h = max(k - abs(a - b), 0.0) / k;
  return min(a, b) - h * h * k * 0.25;
}
void field(vec2 p, out float f, out float d) {
  float W = uRes.x, H = uRes.y;
  vec4 dist = vec4(p.y, W - p.x, H - p.y, p.x);               // top, right, bottom, left
  vec4 e = vec4(prof(0.0, p.x, W, uGrid.x), prof(1.0, p.y, H, uGrid.y),
                prof(2.0, p.x, W, uGrid.x), prof(3.0, p.y, H, uGrid.y));
  vec4 ff = dist - e;
  float k = 46.0 * uScale;                                      // jelly's rounder corners
  f = smin(smin(ff.x, ff.y, k), smin(ff.z, ff.w, k), k);
  float k2 = 6.0 * uScale;
  d = max(smin(smin(dist.x, dist.y, k2), smin(dist.z, dist.w, k2), k2), 0.0);
}
float bead(vec2 p) {
  float f, d;
  field(p, f, d);
  return 0.85 * sqrt(max(-f, 0.0) * max(2.0 * d - f, 0.0));
}
float spec(vec3 N, vec3 L, float power) {
  vec3 H = normalize(L + vec3(0.0, 0.0, 1.0));
  return pow(clamp(dot(N, H), 0.0, 1.0), power);
}
void main() {
  vec2 pos = vPos;
  float f, d;
  field(pos, f, d);
  float coverage = clamp(-f * uDpr + 0.5, 0.0, 1.0);
  if (coverage <= 0.0) { gl_FragColor = vec4(0.0); return; }

  // in the last few points of a corner the surface takes its slope from just inside, so the
  // jelly fills the crevice instead of catching the light on its own
  vec2 nc = min(pos, uRes - pos);
  float blend = 1.0 - smoothstep(3.0 * uScale, 12.0 * uScale, max(nc.x, nc.y));
  vec2 gp = mix(pos, clamp(pos, vec2(7.0 * uScale), uRes - vec2(7.0 * uScale)), blend);
  float st = 0.5;
  vec2 grad = vec2(bead(gp + vec2(st, 0.0)) - bead(gp - vec2(st, 0.0)),
                   bead(gp + vec2(0.0, st)) - bead(gp - vec2(0.0, st))) / (2.0 * st);

  float thick = max(d - f, 0.5);
  float u = clamp(d / thick, 0.0, 1.0);
  float depth = clamp(bead(pos) / (0.85 * 36.0 * uScale), 0.0, 1.0);
  vec3 N = normalize(vec3(-grad, 1.0));

  // lit from inside the screen, so every edge catches the same light on its inner slope
  vec4 dist = vec4(pos.y, uRes.x - pos.x, uRes.y - pos.y, pos.x);
  float nearest = min(min(dist.x, dist.y), min(dist.z, dist.w));
  vec4 pull = exp(-(dist - nearest) / (34.0 * uScale + 0.8 * nearest));
  vec2 inward = normalize(vec2(pull.w - pull.y, pull.x - pull.z) + vec2(1e-4, 0.0));
  vec2 keyDir = normalize(inward + vec2(-0.12, 0.16));
  vec3 key = normalize(vec3(keyDir * 0.75, 0.65));
  vec2 toCursor = uCursor - pos;
  vec3 cursorLight = normalize(vec3(toCursor, 110.0));
  float glow = uGlow * exp(-dot(toCursor, toCursor) / (2.0 * 200.0 * 200.0 * uScale * uScale));

  // shadeJelly: translucent, deeper where it's thick, lit through where it's thin
  vec3 body = mix(uBright, uDeep, 0.3 + 0.7 * depth);
  float lambert = 0.45 + 0.55 * clamp(dot(N, key), 0.0, 1.0);
  vec3 rgb = body * lambert;
  vec3 glowTint = mix(uBright, vec3(1.0), 0.35);
  rgb += glowTint * glow * 0.35 * (1.0 - depth);
  float caustic = smoothstep(0.62, 0.9, u) * (1.0 - smoothstep(0.9, 1.0, u));
  rgb += glowTint * caustic * (0.28 + 0.5 * glow) * clamp(dot(N, key) + 0.4, 0.0, 1.0);
  float sp = spec(N, key, 110.0) * 0.95 + spec(N, key, 18.0) * 0.12 + spec(N, cursorLight, 140.0) * glow * 1.5;
  float fresnel = pow(1.0 - N.z, 2.0);
  float alpha = 0.94 + 0.06 * fresnel;
  vec4 color = vec4(rgb * alpha + sp, clamp(max(alpha, sp), 0.0, 1.0));
  gl_FragColor = color * coverage;
}`;function C(f,t,l){let e=f.createShader(t);if(f.shaderSource(e,l),f.compileShader(e),!f.getShaderParameter(e,f.COMPILE_STATUS))throw new Error(f.getShaderInfoLog(e));return e}function I(f,{deep:t=[.06,.05,.55],bright:l=[.5,.47,1]}={}){let e=f.getContext("webgl",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!e)return null;let o;try{if(o=e.createProgram(),e.attachShader(o,C(e,e.VERTEX_SHADER,j)),e.attachShader(o,C(e,e.FRAGMENT_SHADER,q)),e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(o))}catch(n){return console.warn("Jelly shader unavailable:",n),null}e.useProgram(o);let i=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,i),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW);let u=e.getAttribLocation(o,"aPos");e.enableVertexAttribArray(u),e.vertexAttribPointer(u,2,e.FLOAT,!1,0,0);let r=n=>e.getUniformLocation(o,n),a={res:r("uRes"),dpr:r("uDpr"),scale:r("uScale"),texW:r("uTexW"),grid:r("uGrid"),profile:r("uProfile"),deep:r("uDeep"),bright:r("uBright"),cursor:r("uCursor"),glow:r("uGlow")},c=e.createTexture();e.bindTexture(e.TEXTURE_2D,c),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.uniform3fv(a.deep,t),e.uniform3fv(a.bright,l),e.uniform1i(a.profile,0),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA);function m(n){let p=[[],[],[],[]];return n.samples.forEach((s,h)=>p[s.edge].push(n.thickness[h])),p[2].reverse(),p[3].reverse(),p}return{resize(n,p,s){f.width=Math.round(n*s),f.height=Math.round(p*s),e.viewport(0,0,f.width,f.height)},render(n,p,s,h){let g=m(n),y=Math.max(...g.map(T=>T.length)),E=new Uint8Array(y*4);g.forEach((T,b)=>{for(let v=0;v<y;v++)E[b*y+v]=Math.max(0,Math.min(255,Math.round((T[Math.min(v,T.length-1)]??0)*4)))}),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,c),e.texImage2D(e.TEXTURE_2D,0,e.LUMINANCE,y,4,0,e.LUMINANCE,e.UNSIGNED_BYTE,E),e.uniform2f(a.res,n.width,n.height),e.uniform1f(a.dpr,p),e.uniform1f(a.scale,n.p.spread/89),e.uniform1f(a.texW,y),e.uniform2f(a.grid,g[0].length,g[1].length),e.uniform2f(a.cursor,s?s.x:-1e3,s?s.y:-1e3),e.uniform1f(a.glow,h),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.drawArrays(e.TRIANGLE_STRIP,0,4)}}}var J=600,V=.6,K=.9,Q=.16;function N({reducedMotion:f=!1}={}){let t=document.getElementById("pf-screen"),l=document.getElementById("pf-jelly");if(!t||!l)return;let e=I(l),o=e?null:l.getContext("2d"),i=null,u=null,r=0,a=1,c=1,m=0,n=!1,p=!1,s=null;function h(){let{width:d,height:x}=t.getBoundingClientRect();!d||!x||(a=Math.min(devicePixelRatio||1,2),c=Math.max(V,Math.min(1.1,d/J)),i=new S(d,x,c),i.thickness.fill(i.p.rest),e?e.resize(d,x,a):(l.width=Math.round(d*a),l.height=Math.round(x*a)),E())}function g(){let{width:d,height:x}=i,R=i.innerOutline();o.setTransform(a,0,0,a,0,0),o.clearRect(0,0,d,x);let M=new Path2D;M.rect(0,0,d,x),M.moveTo(R[0][0],R[0][1]);for(let A=1;A<R.length;A++)M.lineTo(R[A][0],R[A][1]);M.closePath();let w=o.createLinearGradient(0,0,d,x);w.addColorStop(0,"#9d9bff"),w.addColorStop(.5,"#2f2bff"),w.addColorStop(1,"#14109c"),o.fillStyle=w,o.fill(M,"evenodd")}function y(d){let x=r?Math.min((d-r)/1e3,.03333333333333333):.016666666666666666;r=d;let R=i.step(x,u);m+=((u?1:0)-m)*Q,e?e.render(i,a,u,m):g(),!R||u||m>.01?requestAnimationFrame(y):(n=!1,r=0,m=0,e&&e.render(i,a,null,0))}function E(){i&&!n&&(n=!0,r=0,requestAnimationFrame(y))}function T(){if(!i||!p||f)return;let d=s===null?0:Math.abs(scrollY-s);if(s=scrollY,d<1)return;let x=t.getBoundingClientRect(),R=Math.min(220,d*K)*c;i.kick({x:x.width*(.1+.8*(scrollY%300/300)),y:x.height-2},R,60),E()}addEventListener("scroll",T,{passive:!0}),new IntersectionObserver(d=>{p=d.some(x=>x.isIntersecting),p&&i&&(i.kick({x:i.width*.5,y:i.height-2},120*c,90),E())},{threshold:.5}).observe(t);function b(d){let x=t.getBoundingClientRect();return{x:d.clientX-x.left,y:d.clientY-x.top}}t.addEventListener("pointermove",d=>{u=b(d),E()}),t.addEventListener("pointerdown",d=>{u=b(d),E()});let v=()=>{u=null,E()};t.addEventListener("pointerleave",v),t.addEventListener("pointercancel",v),t.addEventListener("pointerup",d=>{d.pointerType!=="mouse"&&v()}),new ResizeObserver(h).observe(t)}return O(Z);})();
