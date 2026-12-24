import{C as e,b as t,d as n,i as r,o as i}from"./edit-Iv27jSe-.js";var a=`
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = vec2(a_pos.x * 0.5 + 0.5, 0.5 - a_pos.y * 0.5);
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`,o=`
precision highp float;
varying vec2 v_uv;
uniform sampler2D u_tex;
uniform mat3 u_geom;
uniform vec2 u_px;
uniform vec4 u_a;
uniform vec4 u_b;
uniform vec4 u_c;
uniform vec3 u_d;
uniform mat4 u_fm;
uniform float u_fa;
uniform float u_aspect;
uniform float u_plain;
float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
vec3 at(vec2 uv) { return texture2D(u_tex, clamp(uv, 0.0, 1.0)).rgb; }
void main() {
  vec3 q = u_geom * vec3(v_uv, 1.0);
  vec2 uv = q.xy / q.z;
  if (uv.x < -0.002 || uv.y < -0.002 || uv.x > 1.002 || uv.y > 1.002) { gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0); return; }
  vec3 c = at(uv);
  if (u_plain > 0.5) { gl_FragColor = vec4(c, 1.0); return; }
  if (u_d.x + u_d.y + u_d.z > 0.0) {
    vec3 n = (at(uv + vec2(u_px.x, 0.0)) + at(uv - vec2(u_px.x, 0.0)) + at(uv + vec2(0.0, u_px.y)) + at(uv - vec2(0.0, u_px.y))) * 0.25;
    vec2 f = u_px * 4.0;
    vec3 w = (at(uv + f) + at(uv - f) + at(uv + vec2(f.x, -f.y)) + at(uv - vec2(f.x, -f.y))) * 0.25;
    c = mix(c, (c + n) * 0.5, u_d.z);
    c += (c - n) * u_d.x * 1.5;
    c += (c - w) * u_d.y * 0.8;
  }
  c *= exp2(u_a.x * 1.5);
  float L = luma(c);
  c += u_a.y * (0.22 * (1.0 - smoothstep(0.0, 0.65, L)) - 0.1 * smoothstep(0.65, 1.0, L));
  c += u_a.z * 0.3 * smoothstep(0.45, 1.0, L);
  c += u_a.w * 0.3 * (1.0 - smoothstep(0.0, 0.55, L));
  c = (c - 0.5) * (1.0 + u_b.x * 0.6) + 0.5;
  c = pow(max(c, 0.0), vec3(1.0 / (1.0 + u_b.y * 0.5)));
  float bp = u_b.z * 0.15;
  c = (c - bp) / (1.0 - bp);
  L = luma(c);
  c = mix(vec3(L), c, 1.0 + u_b.w);
  float sat = clamp(max(max(c.r, c.g), c.b) - min(min(c.r, c.g), c.b), 0.0, 1.0);
  c = mix(vec3(L), c, 1.0 + u_c.x * (1.0 - sat));
  c += vec3(u_c.y * 0.08 + u_c.z * 0.02, -u_c.z * 0.06, -u_c.y * 0.08 + u_c.z * 0.02);
  vec3 fc = (u_fm * vec4(clamp(c, 0.0, 1.0), 1.0)).rgb;
  c = mix(c, fc, u_fa);
  vec2 d = (v_uv - 0.5) * 2.0 * vec2(u_aspect, 1.0) / max(u_aspect, 1.0);
  c *= 1.0 - u_c.w * 0.75 * smoothstep(0.35, 1.45, length(d));
  gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
}`,s=[`u_tex`,`u_geom`,`u_px`,`u_a`,`u_b`,`u_c`,`u_d`,`u_fm`,`u_fa`,`u_aspect`,`u_plain`],c=null;function l(){if(c===null)try{let e=document.createElement(`canvas`).getContext(`webgl`);c=e!==null,e?.getExtension(`WEBGL_lose_context`)?.loseContext()}catch{c=!1}return c}var u=class t{canvas;gl;loc;texture;width=1;height=1;constructor(e,t,n){this.canvas=e,this.gl=t,t.useProgram(n);let r=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,r),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),t.STATIC_DRAW);let i=t.getAttribLocation(n,`a_pos`);t.enableVertexAttribArray(i),t.vertexAttribPointer(i,2,t.FLOAT,!1,0,0),this.loc=Object.fromEntries(s.map(e=>[e,t.getUniformLocation(n,e)])),this.texture=t.createTexture(),t.bindTexture(t.TEXTURE_2D,this.texture),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.uniform1i(this.loc.u_tex,0)}static create(e,n=!1){let r=e.getContext(`webgl`,{preserveDrawingBuffer:n,premultipliedAlpha:!1,antialias:!1});if(!r)return null;let i=(e,t)=>{let n=r.createShader(e);return n?(r.shaderSource(n,t),r.compileShader(n),r.getShaderParameter(n,r.COMPILE_STATUS)?n:null):null},s=i(r.VERTEX_SHADER,a),c=i(r.FRAGMENT_SHADER,o),l=r.createProgram();return!s||!c||(r.attachShader(l,s),r.attachShader(l,c),r.linkProgram(l),!r.getProgramParameter(l,r.LINK_STATUS))?null:new t(e,r,l)}get maxSize(){return Number(this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE))||4096}setSource(e,t,n){let r=this.gl;this.width=t,this.height=n,r.bindTexture(r.TEXTURE_2D,this.texture),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,e)}draw(t,a,o,s={}){let c=this.gl;(this.canvas.width!==a||this.canvas.height!==o)&&(this.canvas.width=a,this.canvas.height=o),c.viewport(0,0,a,o);let l=s.plain===!0,u=e(this.width,this.height,l?{...t,rotate:0,flip:!1,straighten:0,tiltV:0,tiltH:0}:t,l?r:s.crop??t.crop);c.uniformMatrix3fv(this.loc.u_geom,!1,[u[0],u[3],u[6],u[1],u[4],u[7],u[2],u[5],u[8]]),c.uniform2f(this.loc.u_px,1/this.width,1/this.height);let d=e=>i(t,e)/100;c.uniform4f(this.loc.u_a,d(`exposure`),d(`brilliance`),d(`highlights`),d(`shadows`)),c.uniform4f(this.loc.u_b,d(`contrast`),d(`brightness`),d(`blackPoint`),d(`saturation`)),c.uniform4f(this.loc.u_c,d(`vibrance`),d(`warmth`),d(`tint`),d(`vignette`)),c.uniform3f(this.loc.u_d,d(`sharpness`),d(`definition`),d(`noiseReduction`));let f=n(t.filter);c.uniformMatrix4fv(this.loc.u_fm,!1,[f[0],f[4],f[8],0,f[1],f[5],f[9],0,f[2],f[6],f[10],0,f[3],f[7],f[11],1]),c.uniform1f(this.loc.u_fa,t.filter===`standard`?0:t.filterAmount/100),c.uniform1f(this.loc.u_aspect,a/o),c.uniform1f(this.loc.u_plain,+!!l),c.drawArrays(c.TRIANGLES,0,6)}dispose(){this.gl.deleteTexture(this.texture),this.gl.getExtension(`WEBGL_lose_context`)?.loseContext()}};function d(e,t,n,r){e.save(),e.lineCap=`round`,e.lineJoin=`round`;for(let i of t)e.globalAlpha=i.tool===`marker`?.35:1,e.strokeStyle=i.color,e.lineWidth=i.width*n,e.beginPath(),i.points.forEach(([t,i],a)=>{a===0?e.moveTo(t*n,i*r):e.lineTo(t*n,i*r)}),i.points.length===1&&e.lineTo((i.points[0]?.[0]??0)*n+.01,(i.points[0]?.[1]??0)*r),e.stroke();e.restore()}async function f(e){let t=new Image;return t.crossOrigin=`anonymous`,t.src=e,await t.decode(),t}async function p(e,n,r,i){let a=await f(e),o=document.createElement(`canvas`),s=u.create(o,!0);if(!s)return null;try{let[e,c]=t(n,r,i),l=Math.min(1,s.maxSize/Math.max(e,c),4096/Math.max(e,c)),u=Math.max(1,Math.round(e*l)),f=Math.max(1,Math.round(c*l));s.setSource(a,n,r),s.draw(i,u,f);let p=document.createElement(`canvas`);p.width=u,p.height=f;let m=p.getContext(`2d`);return m?(m.drawImage(o,0,0),d(m,i.markup,u,f),{dataUrl:p.toDataURL(`image/jpeg`,.92),width:u,height:f}):null}finally{s.dispose()}}function m(e){let t=document.createElement(`canvas`);t.width=64,t.height=64;let n=t.getContext(`2d`,{willReadFrequently:!0});if(!n)return{mean:.5,low:0,high:1};n.drawImage(e,0,0,64,64);let r=n.getImageData(0,0,64,64).data,i=[];for(let e=0;e<r.length;e+=4)i.push((.2126*(r[e]??0)+.7152*(r[e+1]??0)+.0722*(r[e+2]??0))/255);return i.sort((e,t)=>e-t),{mean:i.reduce((e,t)=>e+t,0)/i.length,low:i[Math.floor(i.length*.05)]??0,high:i[Math.floor(i.length*.95)]??1}}export{m as a,f as i,d as n,p as o,l as r,u as t};