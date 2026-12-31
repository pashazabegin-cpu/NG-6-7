/* «Живая картинка»: WebGL слегка гнёт фото в заданных точках, поэтому лапа машет, а вода рябит.
   Нет WebGL или включено «меньше движения» — остаётся обычная картинка */
const Live=(()=>{
 const cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');let gl,pr,U={},tex,run=0,t0=0,cur=null,rip=[0,0,-9];
 const VS='attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
 const FS=`precision highp float;varying vec2 v;uniform sampler2D T;uniform float t;uniform vec4 uv;uniform vec4 A[4];uniform vec4 B[4];uniform vec4 W;uniform float WA;uniform vec4 R;
 void main(){vec2 p=vec2(uv.x+v.x*uv.z,uv.y+(1.-v.y)*uv.w);vec2 o=vec2(0.);float as=16./9.;
 for(int i=0;i<4;i++){float r=A[i].z;if(r>0.){float d=length((p-A[i].xy)*vec2(as,1.))/(r*as);float f=1.-smoothstep(0.,1.,d);o+=vec2(A[i].w,B[i].x)*f*vec2(sin(t*B[i].y+float(i)),sin(t*B[i].y*1.13+1.3+float(i)));}}
 if(WA>0.){float e=.05;float f=smoothstep(W.x-e,W.x+e,p.x+.0001)*(1.-smoothstep(W.y-e,W.y+e,p.x-.0001))*smoothstep(W.z-e,W.z+e,p.y)*(1.-smoothstep(W.w-e*.2,W.w+e,p.y-.02));o+=f*WA*vec2(sin(p.y*140.+t*2.6)+.6*sin(p.y*61.-t*1.7+p.x*20.),.7*sin(p.x*90.+t*2.1+p.y*50.));}
 float a=t-R.z;if(a>0.&&a<1.6){vec2 q=(p-R.xy)*vec2(as,1.);float d=length(q);float w=sin((d-a*.55)*70.)*exp(-pow((d-a*.55)*16.,2.))*(1.-a/1.6);o+=normalize(q+.0001)*w*.012;}
 gl_FragColor=texture2D(T,clamp(p-o,.001,.999));}`;
 function init(){if(gl!==undefined)return;gl=null;try{gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'})}catch(e){}if(!gl)return;
  const sh=(k,s)=>{const o=gl.createShader(k);gl.shaderSource(o,s);gl.compileShader(o);return o};pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);
  if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){gl=null;return}
  gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
  for(const n of['t','uv','A','B','W','WA','R'])U[n]=gl.getUniformLocation(pr,n);tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);for(const[a,b]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b);
  cv.addEventListener('webglcontextlost',()=>{gl=null;stop()})}
 // какая часть картинки видна: то же, что object-fit:cover
 function crop(img,pos){const W=cv.clientWidth||1,H=cv.clientHeight||1,k=Math.max(W/img.naturalWidth,H/img.naturalHeight),w=W/k/img.naturalWidth,h=H/k/img.naturalHeight;return[(1-w)*pos[0],(1-h)*pos[1],w,h]}
 function size(){if(!cur)return;const s=Math.min(1,1500/Math.max(cv.clientWidth,1))*Math.min(devicePixelRatio||1,1.5);cv.width=Math.max(2,cv.clientWidth*s|0);cv.height=Math.max(2,cv.clientHeight*s|0);if(gl){gl.viewport(0,0,cv.width,cv.height);gl.uniform4fv(U.uv,crop(cur.img,cur.pos))}}
 function frame(n){if(!run)return;run=requestAnimationFrame(frame);if(document.hidden)return;gl.uniform1f(U.t,(n-t0)/1000);gl.uniform4f(U.R,rip[0],rip[1],rip[2],0);gl.drawArrays(gl.TRIANGLES,0,3)}
 function stop(){if(run)cancelAnimationFrame(run);run=0;cv.remove();cur=null}
 function start(box,img,c,pos){stop();if(RM)return;init();if(!gl||!img.naturalWidth)return;cur={img,pos,c};box.appendChild(cv);
  try{gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,img)}catch(e){stop();return}
  const A=new Float32Array(16),B=new Float32Array(16);(c.live||[]).slice(0,4).forEach((q,i)=>{A.set([q[0],q[1],q[2],q[3]],i*4);B.set([q[4],q[5],0,0],i*4)});gl.uniform4fv(U.A,A);gl.uniform4fv(U.B,B);const w=(c.water||[])[0];gl.uniform4f(U.W,...(w?[w[0]-(w[0]?0:.2),w[1]+(w[1]==1?.2:0),w[2],w[3]+(w[3]==1?.2:0)]:[0,0,0,0]));gl.uniform1f(U.WA,w?w[4]:0);
  rip[2]=-9;t0=performance.now();size();run=requestAnimationFrame(frame)}
 // круги на картинке там, куда ткнули (доли картинки 0…1)
 function ripple(u,v){if(run)rip=[u,v,(performance.now()-t0)/1000]}
 return{start,stop,size,ripple}
})();
