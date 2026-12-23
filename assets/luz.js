/* Portada: profundidad y luz sobre la imagen de las ventanas de cristal */
{const cv=document.getElementById('luz'),caja=cv.parentElement,still=matchMedia('(prefers-reduced-motion:reduce)').matches,movil=()=>innerWidth<=760;
const FS=`precision highp float;uniform sampler2D I;uniform vec2 R,Q,P;uniform float T,ON,S,Z;
float cu(vec2 p,vec2 a,vec2 b,vec2 c,vec2 d){ // dentro de un cuadrilátero, con orilla suave
 vec2 e;float m=1.;e=b-a;m*=smoothstep(-.012,.004,(e.x*(p.y-a.y)-e.y*(p.x-a.x))/length(e));e=c-b;m*=smoothstep(-.012,.004,(e.x*(p.y-b.y)-e.y*(p.x-b.x))/length(e));e=d-c;m*=smoothstep(-.012,.004,(e.x*(p.y-c.y)-e.y*(p.x-c.x))/length(e));e=a-d;m*=smoothstep(-.012,.004,(e.x*(p.y-d.y)-e.y*(p.x-d.x))/length(e));return m;}
vec3 v(vec2 p){return vec3(cu(p,vec2(.134,.10),vec2(.465,.222),vec2(.46,.63),vec2(.134,.51)),cu(p,vec2(.332,.258),vec2(.638,.339),vec2(.638,.746),vec2(.332,.665)),cu(p,vec2(.615,.407),vec2(.876,.47),vec2(.876,.80),vec2(.615,.837)));}
float alt(vec2 p){vec3 w=v(p);float d=.12+.5*smoothstep(.62,1.,p.y);d=mix(d,.36,w.x);d=mix(d,.62,w.y);return mix(d,1.,w.z);}
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float polvo(vec2 p,float e,float s){p*=e;p.y+=T*.05*s;p.x+=sin(T*.12+p.y)*.25;vec2 i=floor(p),f=fract(p)-.5;float k=h(i+s);vec2 o=(vec2(h(i+3.1),h(i+7.7))-.5)*.7;float r=.03+.07*k;return step(.72,k)*smoothstep(r,r*.15,length(f-o))*(.4+.6*sin(T*(.5+k)+k*40.));}
void main(){vec2 p=vec2(gl_FragCoord.x/R.x,1.-gl_FragCoord.y/R.y);float a=R.x/R.y,ai=1.6;
 vec2 u=a>ai?vec2((p.x-.5)*a/ai+.5,p.y):vec2(p.x,(p.y-.5)*ai/a+.5);u=(u-.5)/Z+.5;u+=Q;
 vec2 dz=P*.034;float d=.5;vec2 c=u;for(int i=0;i<7;i++){c=u+dz*(d-.45);d=mix(d,alt(c),.7);}
 vec3 b=texture2D(I,clamp(c,.002,.998)).rgb;vec3 w=v(c);
 float verde=smoothstep(.05,.5,b.g-max(b.b*1.05,b.r*.72));
 // encendido: primero la de atrás, al final la del frente
 float e1=smoothstep(.12,.34,ON),e2=smoothstep(.36,.58,ON),e3=smoothstep(.6,.84,ON);float e=mix(smoothstep(.55,1.,ON),e1,w.x);e=mix(e,e2,w.y);e=mix(e,e3,w.z);
 float par=1.-.55*step(.5,fract(ON*23.))*step(.01,e)*step(e,.9);
 vec3 col=b*(.16+.84*e*par);
 // pulso que recorre las ventanas y el piso
 float x=c.x+c.y*.22,pu=fract(T*.13)*1.9-.35,on=smoothstep(.17,0.,abs(x-pu));
 col+=vec3(.78,1.,.32)*verde*(on*1.5+.12*sin(T*1.3))*e;col+=b*on*.55*e;
 // el cursor ilumina el cristal
 vec2 m=(p-(P*.5+.5))*vec2(a,1.);float l=exp(-dot(m,m)*7.)*S;col+=b*l*1.5+vec3(.6,.85,.25)*l*.07*(.4+d);
 // brillo en el piso
 float piso=smoothstep(.72,.95,c.y);col+=vec3(.7,1.,.3)*piso*pow(.5+.5*sin(c.x*46.+sin(c.y*90.+T*1.4)*1.6),9.)*.05*e;
 vec2 g=vec2(p.x*a,p.y);col+=vec3(.85,1.,.5)*(polvo(g-P*.05,7.,1.)*.32+polvo(g-P*.12,3.6,5.)*.26)*smoothstep(.3,1.,ON);
 vec2 q=(u-vec2(.53,.5))/vec2(.55,.54);float mk=1.-smoothstep(.62,1.02,length(q*q*q)+.18*dot(q,q));
 mk*=smoothstep(0.,.1,p.x)*smoothstep(1.02,.93,p.y)*smoothstep(1.,.88,p.x)*smoothstep(0.,.1,p.y);
 col=mix(vec3(.043,.071,.118),col,mk);col+=(h(gl_FragCoord.xy+fract(T))-.5)/160.;gl_FragColor=vec4(col,1.);}`;
let gl=null,U={},ok=false,t0=0,last=0,T=0,vis=true,s=0,ts=0,q=Math.min(devicePixelRatio||1,1.75),mal=0,n=0;const P={x:0,y:0,tx:.15,ty:0};
const plano=()=>{document.documentElement.classList.add('sin-gl');cv.style.display='none'};
const im=new Image();im.onload=()=>{try{gl=cv.getContext('webgl',{antialias:false,alpha:false,preserveDrawingBuffer:still});const mk=(t,x)=>{const o=gl.createShader(t);gl.shaderSource(o,x);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o},p=gl.createProgram();gl.attachShader(p,mk(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));gl.attachShader(p,mk(gl.FRAGMENT_SHADER,FS));gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw 'enlace';gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);for(const k of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  for(const k of['R','Q','P','T','ON','S','Z'])U[k]=gl.getUniformLocation(p,k);ok=true;mide();if(still){T=2;dibuja(1)}else requestAnimationFrame(cuadro)}catch(e){console.warn(e);plano()}};im.onerror=plano;im.src='assets/img/portada.webp';
const mide=()=>{if(!ok)return;const w=Math.round(cv.clientWidth*q),h=Math.round(cv.clientHeight*q);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;gl.viewport(0,0,w,h)}if(still)dibuja(1)};
const dibuja=on=>{gl.uniform2f(U.R,cv.width,cv.height);gl.uniform2f(U.Q,movil()?0:-.045,0);gl.uniform1f(U.Z,movil()?1.12:1.04);gl.uniform2f(U.P,P.x,P.y);gl.uniform1f(U.T,T);gl.uniform1f(U.ON,on);gl.uniform1f(U.S,s);gl.drawArrays(gl.TRIANGLES,0,3)};
const cuadro=t=>{requestAnimationFrame(cuadro);if(!vis||document.hidden){last=0;return}if(!t0)t0=t;const dt=last?t-last:16;last=t;T+=Math.min(dt,60)/1000;
  if(t-t0>3000){n++;if(dt>27)mal++;if(n===60){if(mal>36&&q>.9){q=Math.max(.9,q*.82);mide()}n=mal=0}}
  if(matchMedia('(hover:none)').matches){P.tx=Math.sin(T*.5)*.8;P.ty=Math.sin(T*.37)*.5}P.x+=(P.tx-P.x)*.06;P.y+=(P.ty-P.y)*.06;s+=(ts-s)*.06;dibuja(Math.min(1,(t-t0)/2600))};
new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(cv);addEventListener('resize',mide);
document.querySelector('.hero').addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const r=cv.getBoundingClientRect();P.tx=Math.max(-1.2,Math.min(1.2,(e.clientX-r.left)/r.width*2-1));P.ty=Math.max(-1.2,Math.min(1.2,(e.clientY-r.top)/r.height*2-1));ts=1});document.querySelector('.hero').addEventListener('pointerleave',()=>ts=0)}
