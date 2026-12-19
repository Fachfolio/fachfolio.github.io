import{D as e}from"./index-B10L0Bgl.js";var t=1.05,n=`attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`,r=`precision highp float;
uniform vec2 uRes;
uniform float uYaw, uPitch, uZeit, uWink, uBlinzel;
uniform vec3 uEtHell, uEtDunkel, uPip, uLeer;
uniform float uMetall, uStufe, uDiamant;
vec3 lin(vec3 c){ return pow(c, vec3(2.2)); }
mat2 dreh(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
float dot2(vec2 v){ return dot(v, v); }
float sdRoundBox(vec3 p, vec3 b, float r){ vec3 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0) - r; }
float sdRR2(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
float extrude(float d2, float z, float h, float re){ vec2 w = vec2(d2 + re, abs(z) - h + re); return min(max(w.x, w.y), 0.0) + length(max(w, 0.0)) - re; }
float sdCapsule(vec3 p, vec3 a, vec3 b, float r){ vec3 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0); return length(pa - ba * h) - r; }
float sdEllipsoid(vec3 p, vec3 r){ float k0 = length(p / r); float k1 = length(p / (r * r)); return k0 * (k0 - 1.0) / k1; }
float sdHexPrism(vec3 p, vec2 h){
const vec3 k = vec3(-0.8660254, 0.5, 0.57735);
p = abs(p);
p.xy -= 2.0 * min(dot(k.xy, p.xy), 0.0) * k.xy;
vec2 d = vec2(length(p.xy - vec2(clamp(p.x, -k.z * h.x, k.z * h.x), h.x)) * sign(p.y - h.x), p.z - h.y);
return min(max(d.x, d.y), 0.0) + length(max(d, 0.0));
}
float sdZylinder(vec3 p, float h, float r){ vec2 d = abs(vec2(length(p.xz), p.y)) - vec2(r, h); return min(max(d.x, d.y), 0.0) + length(max(d, 0.0)); }
float sdKegel(vec3 p, float h, float r1, float r2){
vec2 q = vec2(length(p.xz), p.y);
vec2 k1 = vec2(r2, h); vec2 k2 = vec2(r2 - r1, 2.0 * h);
vec2 ca = vec2(q.x - min(q.x, (q.y < 0.0) ? r1 : r2), abs(q.y) - h);
vec2 cb = q - k1 + k2 * clamp(dot(k1 - q, k2) / dot2(k2), 0.0, 1.0);
float s = (cb.x < 0.0 && ca.y < 0.0) ? -1.0 : 1.0;
return s * sqrt(min(dot2(ca), dot2(cb)));
}
const vec3 HAND_L = vec3(-0.69, -0.64, 0.08);
vec3 gEll; vec3 gHand;
vec3 stiftLokal(vec3 p){ vec3 q = p - HAND_L; q.xy = dreh(-0.2094) * q.xy; return q; }
float sdStift(vec3 p){
vec3 q = stiftLokal(p);
float koerper = sdHexPrism((q - vec3(0.0, 0.195, 0.0)).xzy, vec2(0.043, 0.225));
float zyl = sdZylinder(q - vec3(0.0, -0.085, 0.0), 0.055, 0.039) - 0.004;
float kegel = sdKegel(q - vec3(0.0, 0.49, 0.0), 0.07, 0.044, 0.004);
return min(koerper, min(zyl, kegel));
}
vec2 opU(vec2 a, vec2 b){ return a.x < b.x ? a : b; }
vec2 map(vec3 p){
float bound = sdRoundBox(p - vec3(0.04, -0.22, 0.0), vec3(1.14, 1.16, 0.45), 0.1);
if (bound > 0.25) return vec2(bound, 0.0);
vec2 res = vec2(1e5, 0.0);
float rr = sdRR2(p.xy, vec2(0.56, 0.84), 0.20);
res = opU(res, vec2(min(extrude(rr, p.z - 0.096, 0.024, 0.016), extrude(rr, p.z + 0.096, 0.024, 0.016)), 1.0));
res = opU(res, vec2(extrude(sdRR2(p.xy - vec2(0.012, 0.0), vec2(0.538, 0.818), 0.185), p.z, 0.075, 0.006), 6.0));
res = opU(res, vec2(sdCapsule(p, vec3(-0.47, -0.66, 0.0), vec3(-0.47, 0.66, 0.0), 0.12), 2.0));
res = opU(res, vec2(sdRoundBox(p - vec3(0.06, -0.48, 0.12), vec3(0.26, 0.14, 0.008), 0.007), 7.0));
float e = min(sdEllipsoid(p - vec3(-0.12, 0.30, 0.078), vec3(0.155, 0.185, 0.085)), sdEllipsoid(p - vec3(0.24, 0.30, 0.078), vec3(0.155, 0.185, 0.085)));
res = opU(res, vec2(e, 8.0));
float b = 1e5;
for (int i = 0; i < 2; i++) {
float x = i == 0 ? -0.12 : 0.24;
vec3 a1 = vec3(x - 0.08, 0.548, 0.124), a2 = vec3(x - 0.0267, 0.571, 0.127), a3 = vec3(x + 0.0267, 0.571, 0.127), a4 = vec3(x + 0.08, 0.548, 0.124);
b = min(b, min(sdCapsule(p, a1, a2, 0.024), min(sdCapsule(p, a2, a3, 0.024), sdCapsule(p, a3, a4, 0.024))));
}
res = opU(res, vec2(b, 9.0));
float a = sdCapsule(p, vec3(-0.52, -0.16, 0.0), vec3(-0.73, -0.40, 0.04), 0.058);
a = min(a, sdCapsule(p, vec3(-0.73, -0.40, 0.04), HAND_L, 0.058));
a = min(a, length(p - HAND_L) - 0.095);
a = min(a, length(p - (HAND_L + vec3(0.07, 0.03, 0.065))) - 0.044);
a = min(a, sdCapsule(p, vec3(0.52, -0.12, 0.0), gEll, 0.058));
a = min(a, sdCapsule(p, gEll, gHand, 0.058));
a = min(a, length(p - gHand) - 0.095);
a = min(a, length(p - (gHand + vec3(-0.085, -0.03, 0.03))) - 0.044);
res = opU(res, vec2(a, 10.0));
float l = min(sdCapsule(p, vec3(-0.16, -0.74, 0.0), vec3(-0.20, -1.17, 0.02), 0.06), sdCapsule(p, vec3(0.26, -0.74, 0.0), vec3(0.30, -1.17, 0.02), 0.06));
res = opU(res, vec2(l, 11.0));
vec3 s1 = p - vec3(-0.25, -1.205, 0.07); s1.xz = dreh(0.35) * s1.xz;
vec3 s2 = p - vec3(0.35, -1.205, 0.07); s2.xz = dreh(-0.35) * s2.xz;
res = opU(res, vec2(min(sdRoundBox(s1, vec3(0.105, 0.066, 0.165), 0.062), sdRoundBox(s2, vec3(0.105, 0.066, 0.165), 0.062)), 12.0));
res = opU(res, vec2(sdStift(p), 13.0));
return res;
}
vec3 normale(vec3 p){ vec2 e = vec2(1.0, -1.0) * 0.0006; return normalize(e.xyy * map(p + e.xyy).x + e.yyx * map(p + e.yyx).x + e.yxy * map(p + e.yxy).x + e.xxx * map(p + e.xxx).x); }
float schatten(vec3 ro, vec3 rd){ float r = 1.0, t = 0.015; for (int i = 0; i < 48; i++) { float h = map(ro + rd * t).x; r = min(r, 9.0 * h / t); t += clamp(h, 0.012, 0.22); if (r < 0.002 || t > 4.0) break; } return clamp(r, 0.0, 1.0); }
float verdeckung(vec3 p, vec3 n){ float o = 0.0, s = 1.0; for (int i = 0; i < 5; i++) { float h = 0.012 + 0.07 * float(i); o += (h - map(p + n * h).x) * s; s *= 0.78; } return clamp(1.0 - 2.4 * o, 0.0, 1.0); }
float glanzpunkt = 0.0;
float metallFlaeche = 0.0;
vec3 farbe(float m, vec3 p){
vec3 ROT = lin(vec3(0.824, 0.204, 0.231)), FALZ = lin(vec3(0.737, 0.169, 0.196)), RUECKEN = lin(vec3(0.62, 0.129, 0.161));
vec3 TINTE = lin(vec3(0.133, 0.086, 0.102)), CREME = lin(vec3(1.0, 0.973, 0.945)), WANGE = lin(vec3(0.969, 0.639, 0.651));
glanzpunkt = 0.0; metallFlaeche = 0.0;
if (m < 1.5) {
vec3 c = ROT;
if (abs(p.z) > 0.1 && p.x < -0.43) c = FALZ;
if (abs(p.z) > 0.1 && abs(p.x + 0.43) < 0.006) c = RUECKEN;
if (p.z > 0.1) {
vec2 q = vec2(p.x, -p.y) * 100.0;
float wa = min(length((q - vec2(-28.0, -5.0)) / vec2(7.6, 4.7)), length((q - vec2(40.0, -5.0)) / vec2(7.6, 4.7)));
if (wa < 1.0) c = mix(c, WANGE, 0.55);
float xr = (q.x - 6.0) / 10.0;
if (abs(xr) < 1.0) {
float oben = 2.0 + 1.5 * (1.0 - xr * xr); float unten = 2.0 + 15.0 * sqrt(1.0 - xr * xr);
if (q.y > oben && q.y < unten) { c = TINTE; if (length((q - vec2(6.0, 15.6)) / vec2(6.0, 3.2)) < 1.0) c = WANGE; }
}
}
return c;
}
if (m < 2.5) return FALZ;
if (m < 6.5) { float lage = smoothstep(0.25, 0.75, abs(fract(p.z * 52.0) - 0.5) * 2.0); return lin(vec3(0.965, 0.925, 0.878)) * (0.9 + 0.1 * lage); }
if (m < 7.5) {
vec2 q = vec2(p.x, -p.y) * 100.0;
float u = clamp((q.x + 20.0) / 52.0, 0.0, 1.0), v = clamp((q.y - 34.0) / 28.0, 0.0, 1.0);
vec3 c = mix(lin(uEtHell), lin(uEtDunkel), clamp(u * 0.55 + v * 0.45, 0.0, 1.0));
metallFlaeche = uMetall;
if (p.z > 0.12) {
if (uMetall > 0.5) {
float band1 = abs((q.x + 20.0) - 6.0 - (1.0 - v) * 14.0 - 3.5);
float band2 = abs((q.x + 20.0) - 31.0 - (1.0 - v) * 9.0 - 1.2);
c = mix(c, vec3(1.0), 0.38 * step(band1, 3.5) + 0.28 * step(band2, 1.2));
}
if (uDiamant > 0.5) {
float f1 = abs(fract((q.x * 0.8 + q.y * 0.55) / 11.0) - 0.5);
float f2 = abs(fract((q.x * 0.7 - q.y * 0.6) / 13.0) - 0.5);
c = mix(c, vec3(1.0), 0.45 * (1.0 - smoothstep(0.0, 0.045, min(f1, f2))));
}
for (int i = 0; i < 3; i++) {
vec2 pp = vec2(11.0 + 7.5 * float(i), 48.0);
if (length(q - pp) < 2.7) c = (float(i) < uStufe) ? lin(uPip) : lin(uLeer);
}
vec2 pv = vec2(-6.0, 56.0);
for (int i = 0; i < 3; i++) {
float w = radians(-27.0 + 27.0 * float(i));
vec2 r = q - pv; r = dreh(w) * r;
if (sdRR2(r - vec2(0.0, -6.0), vec2(3.9, 8.0), 2.2) < 0.0) { c = (i == 0) ? lin(vec3(0.949, 0.714, 0.722)) : (i == 1) ? lin(vec3(0.886, 0.416, 0.435)) : ROT; metallFlaeche = 0.0; }
}
if (length(q - pv - vec2(0.0, -0.6)) < 1.7) c = CREME;
}
return c;
}
if (m < 8.5) {
vec3 mitte = p.x < 0.06 ? vec3(-0.12, 0.30, 0.078) : vec3(0.24, 0.30, 0.078);
vec3 v = (p - mitte) / vec3(0.155, 0.185, 0.085);
vec2 blick = vec2(0.10, -0.05);
vec3 c = vec3(1.0);
if (length((v.xy - blick) / vec2(0.62, 0.63)) < 1.0) c = TINTE;
if (length(v.xy - blick - vec2(0.22, 0.25)) < 0.23) glanzpunkt = 1.0;
if (length(v.xy - blick - vec2(-0.23, -0.27)) < 0.1) glanzpunkt = 1.0;
if (v.y > 1.0 - 2.05 * uBlinzel) { c = ROT; glanzpunkt = 0.0; }
return c;
}
if (m < 9.5) return TINTE;
if (m < 10.5) return lin(vec3(0.776, 0.184, 0.212));
if (m < 11.5) return lin(vec3(0.702, 0.165, 0.192));
if (m < 12.5) { if (p.y < -1.238) return CREME; return TINTE; }
vec3 q = stiftLokal(p);
if (q.y < -0.082) return lin(vec3(0.949, 0.714, 0.722));
if (q.y < -0.03) { metallFlaeche = 0.6; return lin(vec3(0.80, 0.77, 0.74)); }
if (q.y < 0.42) {
float winkel = atan(q.z, q.x);
float kante = abs(fract(winkel / 1.0472 + 0.5) - 0.5);
return mix(lin(vec3(0.788, 0.278, 0.302)), lin(vec3(0.886, 0.416, 0.435)), smoothstep(0.02, 0.09, kante));
}
if (q.y < 0.515) return lin(vec3(0.949, 0.851, 0.722));
return TINTE;
}
vec3 aces(vec3 x){ return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
void main(){
float w = uWink * 0.42 * sin(uZeit * 8.0);
gEll = vec3(0.84, -0.02, 0.06);
vec3 basis = vec3(0.92, 0.34, 0.10);
vec2 dr = dreh(w) * (basis.xy - gEll.xy);
gHand = vec3(gEll.xy + dr, basis.z);
vec3 ta = vec3(0.05, -0.2, 0.0);
vec3 ro = ta + 4.9 * vec3(sin(uYaw) * cos(uPitch), sin(uPitch), cos(uYaw) * cos(uPitch));
vec3 cw = normalize(ta - ro); vec3 cu = normalize(cross(cw, vec3(0.0, 1.0, 0.0))); vec3 cv = cross(cu, cw);
vec2 uv = (2.0 * gl_FragCoord.xy - uRes) / uRes.y;
vec3 rd = normalize(uv.x * cu + uv.y * cv + 3.6 * cw);
vec3 licht = normalize(-0.55 * cu + 0.8 * cv - 0.55 * cw);
vec3 fuell = normalize(0.85 * cu + 0.15 * cv - 0.5 * cw);
vec3 kante = normalize(0.35 * cu + 0.55 * cv + 0.8 * cw);
float t = 0.5; float m = -1.0;
for (int i = 0; i < 150; i++) { vec2 h = map(ro + rd * t); if (abs(h.x) < 0.0005 * t) { m = h.y; break; } t += h.x; if (t > 12.0) break; }
if (m > 0.5) {
vec3 p = ro + rd * t; vec3 n = normale(p);
vec3 grund = farbe(m, p);
float ao = verdeckung(p, n);
float dif = clamp(dot(n, licht), 0.0, 1.0); if (dif > 0.001) dif *= schatten(p + n * 0.003, licht);
float fu = clamp(dot(n, fuell), 0.0, 1.0);
float ka = pow(clamp(dot(n, kante), 0.0, 1.0), 2.0);
float himmel = 0.55 + 0.45 * n.y;
float fres = pow(clamp(1.0 + dot(n, rd), 0.0, 1.0), 4.0);
vec3 hv = normalize(licht - rd);
float glanzStaerke = (m > 7.5 && m < 8.5) ? 1.0 : (m < 1.5 || m > 9.5 && m < 11.5) ? 0.45 : (m > 11.5 && m < 12.5) ? 0.35 : (m > 12.5) ? 0.4 : 0.08;
float glanzHaerte = (m > 7.5 && m < 8.5) ? 140.0 : 46.0;
glanzStaerke = mix(glanzStaerke, 1.4, metallFlaeche);
glanzHaerte = mix(glanzHaerte, 80.0, metallFlaeche);
vec3 glanzFarbe = mix(vec3(1.0, 0.98, 0.95), grund * 1.6 + 0.15, metallFlaeche * 0.6);
float spe = pow(clamp(dot(n, hv), 0.0, 1.0), glanzHaerte) * dif * glanzStaerke;
vec3 col = grund * (2.3 * dif * vec3(1.0, 0.95, 0.88) + 0.5 * fu * vec3(0.78, 0.84, 1.0) * ao + 0.42 * himmel * ao * vec3(0.92, 0.9, 0.95) + 0.9 * ka * ao * vec3(1.0, 0.92, 0.9));
col += spe * glanzFarbe;
col += fres * ao * 0.06;
if (glanzpunkt > 0.5) col = vec3(1.6);
col = aces(col * 0.95);
col = pow(col, vec3(1.0 / 2.2));
gl_FragColor = vec4(col, 1.0);
} else {
float alpha = 0.0;
if (rd.y < 0.0) {
float tg = (-1.272 - ro.y) / rd.y; vec3 g = ro + rd * tg;
float sch = 1.0 - schatten(g + vec3(0.0, 0.002, 0.0), normalize(licht + vec3(0.0, 0.35, 0.0)));
float nah = 1.0 - smoothstep(0.0, 0.32, map(g + vec3(0.0, 0.012, 0.0)).x);
alpha = max(sch * 0.42, nah * 0.55) * smoothstep(2.6, 1.0, length(g.xz - vec2(0.05, 0.0)));
vec2 rand = abs(gl_FragCoord.xy / uRes * 2.0 - 1.0);
alpha *= (1.0 - smoothstep(0.62, 0.98, rand.x)) * (1.0 - smoothstep(0.7, 0.98, rand.y));
}
gl_FragColor = vec4(0.0, 0.0, 0.0, alpha);
}
}`,i=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)/255);function a(t){let n=Math.max(0,Math.min(e.length*3-1,Math.floor(t))),r=e[Math.floor(n/3)];return{hell:i(r.farben[0]),dunkel:i(r.farben[2]),pip:i(r.pip),leer:i(r.leer),metall:+!!r.metall,stufe:n%3+1,diamant:+!!r.funkeln}}var o=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)};function s(e){let n=t+-.7000000000000001*o(0,.7,e),r=o(.15,.45,e)*(1-o(1.55,2,e)),i=(e-1.1)/.24;return{yaw:n,wink:r,blinzel:i>0&&i<1?Math.sin(i*Math.PI):0,fertig:e>=2}}function c(e,i,o){let c=document.createElement(`canvas`),l=c.getContext(`webgl`,{antialias:!1,alpha:!0,premultipliedAlpha:!0,preserveDrawingBuffer:!0,failIfMajorPerformanceCaveat:!0});if(!l)return null;let u=Array.from(e.childNodes),d=!1,f=0,p=[],m=()=>{if(!d){d=!0,cancelAnimationFrame(f);for(let e of p)e();setTimeout(()=>l.getExtension(`WEBGL_lose_context`)?.loseContext(),600)}},h=()=>{let t=c.isConnected;m(),t&&e.replaceChildren(...u)},g=(e,t)=>{let n=l.createShader(e);return l.shaderSource(n,t),l.compileShader(n),n},_=l.createProgram();if(!_)return null;l.attachShader(_,g(l.VERTEX_SHADER,n)),l.attachShader(_,g(l.FRAGMENT_SHADER,r)),l.linkProgram(_);let v={},y=a(i),b={yaw:t,pitch:.1,wink:0,blinzel:0},x=0,S=null,C=!0,w=e=>{let t=Math.min(2,Math.max(1,devicePixelRatio||1)),n=Math.round((c.clientWidth||300)*t),r=Math.round(n*.9);(c.width!==n||c.height!==r)&&(c.width=n,c.height=r),l.viewport(0,0,n,r),l.uniform2f(v.uRes,n,r),l.uniform1f(v.uYaw,b.yaw),l.uniform1f(v.uPitch,b.pitch),l.uniform1f(v.uZeit,e),l.uniform1f(v.uWink,b.wink),l.uniform1f(v.uBlinzel,b.blinzel),l.clearColor(0,0,0,0),l.clear(l.COLOR_BUFFER_BIT),l.drawArrays(l.TRIANGLES,0,3)},T=e=>{if(d)return;let t=(e-x)/1e3;if(C){let e=s(t);S||(b.yaw=e.yaw),b.wink=e.wink,b.blinzel=e.blinzel,e.fertig&&(C=!1,b.wink=0,b.blinzel=0)}w(t),f=C||S?requestAnimationFrame(T):0},E=()=>{!f&&!d&&(f=requestAnimationFrame(T))},D=()=>{if(d)return;if(!l.getProgramParameter(_,l.LINK_STATUS)||l.isContextLost()){m();return}l.useProgram(_);let t=l.createBuffer();l.bindBuffer(l.ARRAY_BUFFER,t),l.bufferData(l.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),l.STATIC_DRAW);let n=l.getAttribLocation(_,`p`);l.enableVertexAttribArray(n),l.vertexAttribPointer(n,2,l.FLOAT,!1,0,0);for(let e of[`uRes`,`uYaw`,`uPitch`,`uZeit`,`uWink`,`uBlinzel`,`uEtHell`,`uEtDunkel`,`uPip`,`uLeer`,`uMetall`,`uStufe`,`uDiamant`])v[e]=l.getUniformLocation(_,e);l.uniform3fv(v.uEtHell,y.hell),l.uniform3fv(v.uEtDunkel,y.dunkel),l.uniform3fv(v.uPip,y.pip),l.uniform3fv(v.uLeer,y.leer),l.uniform1f(v.uMetall,y.metall),l.uniform1f(v.uStufe,y.stufe),l.uniform1f(v.uDiamant,y.diamant),c.className=`folio folio-3d`,c.setAttribute(`role`,`img`),c.setAttribute(`aria-label`,o),c.dataset.test=`folio-3d`,e.replaceChildren(c),w(0),x=performance.now(),f=requestAnimationFrame(T)},O=e=>{S={x:e.clientX,y:e.clientY,yaw:b.yaw,pitch:b.pitch},c.setPointerCapture(e.pointerId),E()},k=e=>{S&&(b.yaw=S.yaw+(e.clientX-S.x)*.011,b.pitch=Math.max(-.15,Math.min(.55,S.pitch+(e.clientY-S.y)*.006)))},A=()=>{S=null};c.addEventListener(`pointerdown`,O),c.addEventListener(`pointermove`,k),c.addEventListener(`pointerup`,A),c.addEventListener(`pointercancel`,A);let j=e=>{e.preventDefault(),h()};c.addEventListener(`webglcontextlost`,j),p.push(()=>{c.removeEventListener(`pointerdown`,O),c.removeEventListener(`pointermove`,k),c.removeEventListener(`pointerup`,A),c.removeEventListener(`pointercancel`,A),c.removeEventListener(`webglcontextlost`,j)});let M=l.getExtension(`KHR_parallel_shader_compile`);if(M){let e=()=>{d||(l.getProgramParameter(_,M.COMPLETION_STATUS_KHR)?D():f=requestAnimationFrame(e))};f=requestAnimationFrame(e)}else D();return m}export{c as starteFolio3d};