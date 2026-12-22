// render.mjs: draws the town as ink and wash. Our own small WebGL2 program, used as an offline drawing
// tool: it turns the measured town into finished plates. No 3D library and no image generator.
//
//  1. Every visible point is recorded: its colour, direction, position and which object it belongs to.
//  2. Lamps and windows light it, in soft watercolour steps, with real cast shadows.
//  3. Ink is laid where objects or planes meet, hatching where the light does not reach, then paper grain.
import { norm, cross, sub, dot } from "./mesh.mjs";

const NOISE = `
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return vn(p)*.5+vn(p*2.03+7.1)*.3+vn(p*4.1+3.7)*.2;}`;
const VS = `#version 300 es
layout(location=0) in vec3 P;layout(location=1) in vec3 N;layout(location=2) in vec4 C;layout(location=3) in vec4 M;
uniform mat4 V;out vec3 wp;out vec3 wn;out vec4 col;out vec2 uv;flat out vec2 mi;
void main(){wp=P;wn=N;col=C;uv=M.zw;mi=M.xy;gl_Position=V*vec4(P,1.);}`;
const GEO = `#version 300 es
precision highp float;precision highp int;
in vec3 wp;in vec3 wn;in vec4 col;in vec2 uv;flat in vec2 mi;
uniform vec3 eye;uniform vec2 cut;uniform sampler2D pic;uniform vec4 seg[12];uniform vec2 segw[12];uniform int nseg;uniform float old;uniform vec4 prints[8];uniform int nprints;
layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;layout(location=2) out vec4 o2;
${NOISE}
// an ink line of real width that never gets thinner than the pen, and fades before it becomes a grey mush
float ln(float d,float w,float gap,float px){float t=max(w,px*.75);return (1.-smoothstep(t*.5,t*.5+px,d))*smoothstep(3.5,9.,gap/px);}
float bars(float x,float gap,float w,float px){float d=abs(fract(x/gap+.5)-.5)*gap;return ln(d,w,gap,px);}
vec2 segd(vec2 p,vec4 s){vec2 a=s.xy,b=s.zw,d=b-a;float t=clamp(dot(p-a,d)/dot(d,d),0.,1.);return vec2(length(p-a-d*t),t*length(d));}
void main(){
  float away=length(eye-wp);if(away<cut.x||away>cut.y)discard;
  vec3 n=normalize(wn);vec3 toEye=normalize(eye-wp);int m=int(mi.x+.5);
  vec3 c=col.rgb;float ink=0.,glow=col.a;vec2 q=uv;float px=max(length(dFdx(uv)),length(dFdy(uv)))+1e-5;
  if(dot(n,toEye)<0.)n=-n;if(m==7)n=normalize(n+vec3(0,.35,0));
  float patchy=smoothstep(.38,.62,fbm(uv*.9+mi.y*.37));
  if(m==1){c*=.97+.05*fbm(wp.xz*1.3);float s=step(.985,h1(floor(wp.xz/.07)));ink=s*.22*smoothstep(.02,.006,px);}
  if(m==2){c*=.93+.12*fbm(uv*.7+mi.y);ink=ln(abs(fract(uv.x*1.3+uv.y*.35+h1(floor(uv*2.2)+mi.y))-.5),.012,.5,px)*step(.93,h1(floor(uv*2.2)+mi.y*1.7))*.45;}
  if(m==3){float r=floor(q.y/.13);float x=q.x+mod(r,2.)*.17;float t=h1(vec2(floor(x/.34),r)+mi.y);c*=.86+.22*t;ink=max(bars(q.y,.13,.012,px),bars(x,.34,.012,px*1.))*patchy*.6;}
  if(m==4){float r=floor(q.y/.3);float w=.48+.2*h1(vec2(r,mi.y));float x=q.x+h1(vec2(r,3.))*w;float t=h1(vec2(floor(x/w),r)+mi.y);c*=.84+.26*t;ink=max(bars(q.y+.02*vn(q*5.),.3,.018,px),bars(x+.02*vn(q*6.),w,.018,px))*.7*(.35+.65*patchy);}
  if(m==5){float r=floor(q.y/.24);float x=q.x+mod(r,2.)*.14;float t=h1(vec2(floor(x/.28),r)+mi.y);c*=.8+.32*t;vec2 f=vec2(fract(x/.28)-.5,fract(q.y/.24));float e=abs(f.y-.12-.5*f.x*f.x);ink=max(ln(e*.24,.016,.24,px),bars(x,.28,.011,px)*step(.12,f.y))*(.35+.65*patchy)*.8;}
  if(m==6){float t=h1(vec2(floor(q.x/.17),mi.y));c*=.88+.2*t;ink=bars(q.x,.17,.012,px)*.65;float g=bars(q.x+.02*sin(q.y*7.+t*30.),.057,.005,px)*step(.62,vn(vec2(q.x*18.,q.y*1.4)+t*9.));ink=max(ink,g*.35);}
  if(m==7){float s=vn(vec2(uv.x*26.,uv.y*4.)+mi.y);c*=.78+.44*s;ink=smoothstep(.74,.82,s)*.28*smoothstep(.03,.008,px);}
  if(m==12){float s=vn(vec2(uv.x*22.,uv.y*2.5));c*=.75+.4*s;ink=smoothstep(.66,.75,s)*.6*smoothstep(.04,.01,px);}
  if(m==9){c*=.95+.1*vn(uv*6.);}
  if(m==8){ // a lit room seen through glass. uv runs 0..1 over the pane group; colour.r carries the kind
    vec2 p=uv;float k=floor(col.r*10.+.5),sd=col.g*97.;float lamp=exp(-3.2*length((p-vec2(.5+.25*sin(sd),.62))*vec2(1.,.9)));
    vec3 room=mix(vec3(.78,.42,.20),vec3(.99,.76,.45),.2+.95*lamp);
    float cur=smoothstep(.0,.012,abs(p.x-.5)-(.30+.10*p.y*p.y+.015*sin(p.y*9.+sd)));            // curtains drawn back
    float sil=0.;vec2 s=p-vec2(.3+.4*fract(sd*.71),0.);
    if(k==1.)sil=max(step(length((s-vec2(0,.13))*vec2(1.,.8)),.09),step(abs(s.x+.02*sin(s.y*20.)),.012)*step(s.y,.42))+step(length((s-vec2(.05,.40))*vec2(1.,1.6)),.10)+step(length((s-vec2(-.07,.34))*vec2(1.,1.6)),.085); // plant
    if(k==2.)sil=step(length((s-vec2(0,.11))*vec2(.85,1.)),.11)+step(length(s-vec2(.06,.26)),.062)+step(abs(s.x-.02)+abs(s.y-.32)*.6,.028)+step(abs(s.x-.10)+abs(s.y-.32)*.6,.028); // a cat
    if(k==3.)sil=step(abs(s.x),.17-.22*(p.y-.42))*step(.42,p.y)*step(p.y,.66)+step(abs(s.x),.012)*step(p.y,.42); // a lampshade
    if(k==4.){sil=step(length((s-vec2(0,.52))*vec2(1.15,1.)),.12)+step(length((s-vec2(0,.12))*vec2(.95,.75)),.22);} // someone sitting
    c=room*(.94+.1*fbm(p*5.+sd));c=mix(c,c*vec3(.82,.50,.42),cur*.75);ink=cur*ln(abs(fract(p.x*22.)-.5)/22.,.004,.045,px)*.5;
    c=mix(c,vec3(.36,.19,.15),clamp(sil,0.,1.)*.82*(1.-cur));
    if(k==9.){c=vec3(.20,.22,.36)+.10*smoothstep(.2,.9,p.x*.5+p.y*.6);} // nobody is in this room
    float refl=smoothstep(.02,.0,abs(p.x-p.y*.35-.16))*.10;c+=refl;
  }
  if(m==10){ // the ground: fresh snow, and where people and wheels have been
    vec2 g=wp.xz;float f=fbm(g*.55),road=0.,walk=0.,edge=9.,rut=0.;
    for(int i=0;i<nseg;i++){vec2 d=segd(g,seg[i]);float w=segw[i].x+(f-.5)*.5;float in1=smoothstep(.35,-.25,d.x-w);if(segw[i].y<.5){road=max(road,in1);float x=abs(abs(dot(g-seg[i].xy,normalize(vec2(-(seg[i].w-seg[i].y),seg[i].z-seg[i].x))))-1.55);x=abs(x-.72);rut=max(rut,smoothstep(.20,.06,x)*in1*(.55+.45*vn(g*vec2(3.,.9))));}else walk=max(walk,in1);edge=min(edge,abs(d.x-w));}
    float r=length(g);float ringw=smoothstep(5.6,4.9,r+(f-.5)*1.1)*smoothstep(1.8,2.1,r);walk=max(walk,ringw);
    c=vec3(.93,.93,.96)*(.95+.07*f);
    vec2 cell=g/vec2(.30,.22);cell.x+=mod(floor(cell.y),2.)*.5;vec2 cf=fract(cell)-.5;float st=h1(floor(cell));float stone=1.-smoothstep(.36,.46,max(abs(cf.x),abs(cf.y))+.05*st);
    float show=walk*smoothstep(.50,.66,fbm(g*.9+4.)+.10*walk);float gp=max(length(dFdx(g)),length(dFdy(g)));
    c=mix(c,vec3(.80,.79,.86),walk*.45);c=mix(c,vec3(.74,.73,.80),road*.55);c=mix(c,vec3(.52,.49,.57),rut*.55);
    c=mix(c,vec3(.50,.47,.54)*(.8+.35*st),show*stone*.5*smoothstep(.14,.03,gp));
    ink=show*(1.-stone)*.30*smoothstep(.07,.02,gp);
    for(int i=0;i<nprints;i++){vec2 d=segd(g,prints[i]);vec2 dir=normalize(prints[i].zw-prints[i].xy);float a=d.y,s=dot(g-prints[i].xy,vec2(-dir.y,dir.x));float k=floor(a/.36);float sd=mod(k,2.)<1.?.13:-.13;vec2 e=vec2(a-(k+.5)*.36,s-sd-.05*sin(a*.7));float L=length(prints[i].zw-prints[i].xy);float pr=step(length(e*vec2(1.,2.3)),.135)*step(.2,a)*step(a,L-.2);c=mix(c,vec3(.60,.60,.74),pr*.55);ink=max(ink,pr*smoothstep(.10,.135,length(e*vec2(1.,2.3)))*.35*smoothstep(.06,.02,gp));}
    float sp=step(.992,h1(floor(g/.09)));ink=max(ink,sp*.25*smoothstep(.03,.01,gp)*(1.-walk));
  }
  if(m==11){vec4 t=texture(pic,uv);if(t.a<.5)discard;c=t.rgb/max(t.a,.01);n=normalize(mix(normalize(vec3(toEye.x,0.,toEye.z)),vec3(0,1,0),.12));}
  o0=vec4(c,glow);o1=vec4(n,ink);o2=vec4(wp,mi.y+float(m)/32.);
}`;
const DEPTH = `#version 300 es
precision highp float;in vec2 uv;in vec3 wp;flat in vec2 mi;uniform sampler2D pic;uniform vec4 lp;out vec4 o;
void main(){if(int(mi.x+.5)==11&&texture(pic,uv).a<.5)discard;if(int(mi.x+.5)==8)discard;gl_FragDepth=lp.w>0.?length(wp-lp.xyz)/lp.w:gl_FragCoord.z;o=vec4(0);}`;
const QUAD = `#version 300 es
out vec2 t;void main(){t=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(t*2.-1.,0,1);}`;
const HEAD = `#version 300 es
precision highp float;precision highp samplerCubeShadow;precision highp sampler2DShadow;in vec2 t;out vec4 o;uniform sampler2D g0,g1,g2;${NOISE}
float wash(float x,vec2 p){float k=x*5.+(fbm(p)-.5)*1.5;return mix(x,(floor(k)+smoothstep(.25,.75,fract(k)))/5.,.62);}`;
const SKYL = `${HEAD}
uniform sampler2DShadow sh;uniform mat4 sv;uniform vec3 up,down,moon,md,eye;
void main(){vec4 a=texture(g1,t),p=texture(g2,t);if(p.w<.5){o=vec4(1);return;}vec3 n=a.xyz;
  vec3 amb=mix(down,up,.5+.5*n.y);float nl=dot(n,md);vec4 s=sv*vec4(p.xyz+n*.07,1.);vec3 q=s.xyz/s.w*.5+.5;float l=0.;
  for(int i=0;i<4;i++){vec2 j=(vec2(h1(p.xz*31.+float(i)),h1(p.zy*27.+float(i)*3.))-.5)*.0022;l+=texture(sh,vec3(q.xy+j,q.z-.0007));}l*=.25;
  if(any(greaterThan(abs(q-.5),vec3(.5))))l=1.;
  float k=smoothstep(-.02,.22,nl)*(.62+.38*smoothstep(.35,.75,nl))*l;
  // corners gather shade: a light pencil of occlusion
  float occ=0.;float d=length(p.xyz-eye);for(int i=0;i<10;i++){float w=float(i)*2.4;vec2 f=vec2(cos(w),sin(w))*(.006+.0022*float(i))*min(3.,12./d);vec3 v=texture(g2,t+f*vec2(1.,1.6)).xyz-p.xyz;float L=length(v);occ+=max(0.,dot(v/(L+.001),n)-.15)*smoothstep(1.6,.1,L);}
  if(abs(fract(p.w)*32.-11.)<.5){amb=mix(amb,vec3(dot(amb,vec3(.333))),.45)*1.5;occ=0.;} // a face never falls into the dark
  o=vec4((amb*(1.-min(.6,occ*.12))+moon*k),1.);}`;
const LAMP = `${HEAD}
uniform samplerCubeShadow cube;uniform vec4 lp;uniform vec3 lc;uniform float wrap;
void main(){vec4 a=texture(g1,t),p=texture(g2,t);if(p.w<.5)discard;vec3 v=lp.xyz-p.xyz;float d=length(v);if(d>lp.w*2.6)discard;vec3 L=v/d;float m=fract(p.w)*32.;
  float nl=dot(a.xyz,L);float k=mix(smoothstep(-.05,.28,nl)*(.66+.34*smoothstep(.3,.8,nl)),smoothstep(-.6,.6,nl),max(wrap,abs(m-11.)<.5?.85:0.));
  float x=d/lp.w,f=1./(1.+x*x*2.6)*smoothstep(2.6,1.5,x);vec3 q=-(v)-(-a.xyz)*.06;float r=(length(q)-.035)/60.,s=0.;
  for(int i=0;i<4;i++){vec3 j=(vec3(h1(p.xz*41.+float(i)),h1(p.xy*37.+float(i)),h1(p.zy*29.+float(i)))-.5)*.035*d*.35;s+=texture(cube,vec4(q+j,r));}
  o=vec4(lc*wash(f*k,p.xz*1.7+p.y)*s*.25,0.);}`;
const SPILL = `${HEAD}
uniform vec4 sp[96];uniform vec4 sn[96];uniform vec3 sc[96];uniform int n;
void main(){vec4 a=texture(g1,t),p=texture(g2,t);if(p.w<.5)discard;vec3 l=vec3(0);for(int i=0;i<n;i++){vec3 v=sp[i].xyz-p.xyz;float d=length(v);if(d>sp[i].w*2.5)continue;vec3 L=v/d;float c=smoothstep(.05,.7,dot(-L,sn[i].xyz)),x=d/sp[i].w;l+=sc[i]*sn[i].w*c*smoothstep(-.05,.4,dot(a.xyz,L))/(1.+x*x*3.)*smoothstep(2.5,1.4,x);}o=vec4(l,0.);}`;
const BLUR = `#version 300 es
precision highp float;in vec2 t;out vec4 o;uniform sampler2D a;uniform vec2 d;uniform int first;uniform sampler2D g0;
void main(){vec4 s=vec4(0);float w=0.;for(int i=-8;i<=8;i++){float k=exp(-float(i*i)/26.);vec2 q=t+d*float(i);vec4 c=texture(a,q);if(first==1){float g=texture(g0,q).a;c=vec4(c.rgb*g,1.);}s+=c*k;w+=k;}o=s/w;}`;
const COMP = `${HEAD}
uniform sampler2D li,b1,b2;uniform vec3 eye,hazeC,skyTop,skyLow,inkC;uniform vec2 res;uniform float clear,haze,inkW,hatch,old,expo,paper,hazeY;uniform mat4 iv;
vec4 G1(vec2 p){return texture(g1,p);}vec4 G2(vec2 p){return texture(g2,p);}
void main(){
  vec2 px=1./res,uvp=t*res/res.y;vec2 wob=(vec2(vn(uvp*150.),vn(uvp*150.+31.))-.5)*2.6*px*inkW;vec2 tt=t+wob*.8;
  vec4 p=G2(t),nn=G1(t),al=texture(g0,t);vec4 far=iv*vec4(t*2.-1.,1.,1.);vec3 ray=normalize(far.xyz/far.w-eye);
  float sh=smoothstep(-.06,.5,ray.y);vec3 sky=mix(skyLow,skyTop,sh)*(1.+.07*(fbm(uvp*3.+vec2(0,uvp.y*5.))-.5)*2.);
  if(old<.5&&paper<1.5){vec2 sc=uvp*46.;vec2 si=floor(sc);float sr=h1(si);vec2 so=vec2(h1(si+3.),h1(si+9.))*.7+.15;sky+=vec3(1.,.95,.85)*step(.955,sr)*smoothstep(.075*sr*(.5+h1(si+5.)),.0,length(fract(sc)-so))*smoothstep(.05,.45,ray.y)*.55*step(skyTop.r,.35);}
  vec3 c;float d=p.w<.5?999.:length(p.xyz-eye);float m=fract(p.w)*32.;bool fig=abs(m-11.)<.5&&p.w>.5;
  vec3 L=texture(li,t).rgb;
  if(p.w<.5)c=sky;else{c=al.rgb*mix(L,vec3(1.22),al.a);}
  float lum=dot(L,vec3(.3,.55,.15));
  // hatching lies on the form, in the shade only
  if(p.w>.5&&hatch>0.&&al.a<.3&&!fig){vec3 n=nn.xyz;vec3 ta=abs(n.y)>.8?vec3(.8,0,.6):normalize(vec3(-n.z,1.1,n.x));float s=dot(p.xyz,ta);float lod=pow(2.,floor(log2(max(d,.5)*.0032*1400./res.y*1.0)+.5))*2.6;float q=abs(fract(s/lod+.12*vn(p.xz*1.2+p.y))-.5)*2.;float on=smoothstep(.30,.16,q)*smoothstep(.34,.14,lum)*smoothstep(.35,.6,vn(p.xy*1.1+p.z*.9)+.15);c=mix(c,inkC,on*.20*hatch*smoothstep(60.,18.,d));}
  // ink
  float ink=p.w<.5?0.:nn.a*.8;float w=inkW*(.7+.6*vn(uvp*9.))*mix(1.,.5,smoothstep(14.,60.,d));float e=0.;vec4 p0=G2(tt);vec3 n0=G1(tt).xyz;
  for(int i=0;i<8;i++){float a=float(i)*.7854;vec2 q=tt+vec2(cos(a),sin(a))*w*px;vec4 b=G2(q);vec3 nb=G1(q).xyz;bool A=p0.w<.5,B=b.w<.5;if(A&&B)continue;if(A!=B){e=max(e,1.);continue;}
    float ma=fract(p0.w)*32.,mb=fract(b.w)*32.;if(abs(ma-11.)<.5||abs(mb-11.)<.5)continue;
    float dd=abs(dot(b.xyz-p0.xyz,n0)),dn=abs(dot(b.xyz-p0.xyz,nb));float D=length(p0.xyz-eye);
    if(abs(floor(p0.w)-floor(b.w))>.5){bool soft=(ma<1.5&&ma>.5&&mb>9.5&&mb<10.5)||(mb<1.5&&mb>.5&&ma>9.5&&ma<10.5);float firs=(abs(ma-7.)<.5&&abs(mb-7.)<.5)?.75*smoothstep(26.,7.,D):(abs(ma-7.)<.5||abs(mb-7.)<.5)&&(ma<1.5||mb<1.5)?.3:1.;e=max(e,soft?.35:(min(dd,dn)>.02*D*.05?1.:.75)*firs);}
    else if(dot(n0,nb)<.72)e=max(e,ma>9.5&&ma<10.5?0.:.7);else if(min(dd,dn)>.06+.012*D)e=max(e,.8);}
  ink=max(ink,e*smoothstep(.05,.45,e*(.55+.9*vn(uvp*26.))));
  vec3 ic=mix(inkC,inkC*.5+c*.35,.25);ink*=mix(1.,.28,smoothstep(16.,85.,d));if(al.a>.5&&p.w>.5)ink*=.8;
  c=mix(c,ic,clamp(ink,0.,1.)*.93);
  // winter air: far things take the colour of the sky
  if(p.w>.5){float h=1.-exp(-max(0.,d-10.)*haze*(1.+.5*exp(-max(0.,p.y-hazeY)*.25)));c=mix(c,hazeC,h*(1.-al.a*.55));}
  vec3 bl=texture(b1,t).rgb*.85+texture(b2,t).rgb*1.0;c+=bl*vec3(1.,.86,.66)*.42*(1.-c*.6);
  c*=expo;vec3 hi=max(c-.78,0.);c=min(c,.78)+.22*(1.-exp(-hi*2.4));
  // paper: grain, uneven wash, and a little warmth at the edges of the page
  float gr=fbm(uvp*420.)-.5,wa=fbm(uvp*5.5)-.5;c*=1.+gr*.075*paper+wa*.075*paper;vec2 v=t-.5;c*=1.-dot(v,v)*.34;
  if(old>0.){ // a memory: warm, pale, soft, and unfinished towards the edges, where only the drawing is left
    vec3 q=c;c=vec3(dot(q,vec3(.62,.20,.06))+.20,dot(q,vec3(.13,.62,.08))+.155,dot(q,vec3(.10,.20,.46))+.11);c=mix(c,dot(c,vec3(.333))*vec3(1.08,1.,.88),.25);
    vec2 e=(t-.5)*vec2(1.75,1.95);float edge=length(e)+(fbm(uvp*4.)-.5)*.42+(vn(uvp*38.)-.5)*.05,left=smoothstep(.74,.98,edge);vec3 pg=vec3(.968,.937,.878)*(1.+gr*.05);
    c=mix(c,mix(pg,vec3(.45,.33,.25),clamp(ink,0.,1.)*.55*(1.-smoothstep(.98,1.3,edge))),left*old);}
  float a=clear>0.&&p.w<.5?clamp(ink,0.,1.):1.;o=vec4(c*a,a);}`; // `clear` leaves the sky out, for plates that move as separate layers

const perspective = (f, a, n, r) => { const k = 1 / Math.tan((f * Math.PI) / 360); return [k / a, 0, 0, 0, 0, k, 0, 0, 0, 0, (r + n) / (n - r), -1, 0, 0, (2 * r * n) / (n - r), 0]; };
const ortho = (w, h, n, r) => [1 / w, 0, 0, 0, 0, 1 / h, 0, 0, 0, 0, 2 / (n - r), 0, 0, 0, (r + n) / (n - r), 1];
const look = (e, c, up = [0, 1, 0]) => { const z = norm(sub(e, c)), x = norm(cross(up, z)), y = cross(z, x); return [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, e), -dot(y, e), -dot(z, e), 1]; };
const mul = (a, b) => { const o = []; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + j] * b[i * 4 + k]; o.push(s); } return o; };
function invert(m) { const a = []; for (let r = 0; r < 4; r++) a.push([m[r], m[4 + r], m[8 + r], m[12 + r], ...[0, 1, 2, 3].map((k) => +(k === r))]); for (let i = 0; i < 4; i++) { let p = i; for (let r = i; r < 4; r++) if (Math.abs(a[r][i]) > Math.abs(a[p][i])) p = r; [a[i], a[p]] = [a[p], a[i]]; const d = a[i][i]; a[i] = a[i].map((v) => v / d); for (let r = 0; r < 4; r++) if (r !== i) { const f = a[r][i]; a[r] = a[r].map((v, k) => v - f * a[i][k]); } } const o = []; for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o.push(a[r][4 + c]); return o; }
/** The camera as numbers, also used to place labels and falling snow. */
/** The same framing with more painted above and below it. above = the part of the new picture that lies over the old one. */
const taller = (P, { tall, above }) => { const k = 1 / tall; P[5] *= k; P[9] = -(1 - 2 * above - k); return P; };
export function camera({ eye, to, fov = 40, span, up, lens }, aspect) {
  const P = span ? ortho((span * aspect) / 2, span / 2, 1, 300) : lens ? taller(perspective(fov, lens.aspect, 0.12, 300), lens) : perspective(fov, aspect, 0.12, 300), M = mul(P, look(eye, to, up));
  return { M, project: ([x, y, z]) => { const w = M[3] * x + M[7] * y + M[11] * z + M[15]; return [((M[0] * x + M[4] * y + M[8] * z + M[12]) / w) * 0.5 + 0.5, 0.5 - ((M[1] * x + M[5] * y + M[9] * z + M[13]) / w) * 0.5, w]; } };
}

export class Painter {
  constructor(canvas) {
    const gl = (this.gl = canvas.getContext("webgl2", { preserveDrawingBuffer: true, antialias: false, alpha: true })); this.canvas = canvas; if (!gl) throw new Error("WebGL2 is needed to draw the town");
    gl.getExtension("EXT_color_buffer_float"); gl.getExtension("OES_texture_float_linear");
    const prog = (v, f) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(h) + "\n" + s.split("\n").map((l, i) => i + 1 + " " + l.slice(0, 120)).slice(0, 80).join("\n")); gl.attachShader(p, h); } gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p)); const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n.replace("[0]", "")] = gl.getUniformLocation(p, n); } return { p, u }; };
    this.pg = { geo: prog(VS, GEO), depth: prog(VS, DEPTH), sky: prog(QUAD, SKYL), lamp: prog(QUAD, LAMP), spill: prog(QUAD, SPILL), blur: prog(QUAD, BLUR), comp: prog(QUAD, COMP) };
    this.draws = []; this.empty = gl.createVertexArray(); this.white = this.texture(new Uint8Array([255, 255, 255, 255]));
  }
  texture(src) { const gl = this.gl, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); if (src.length) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, src); else { gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); } gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return t; }
  /** Add a mesh. `image` is a drawn character, standing in the town as a flat figure. */
  add(mesh, image) { const gl = this.gl, vao = gl.createVertexArray(), b = gl.createBuffer(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(mesh.data), gl.STATIC_DRAW); [[0, 3, 0], [1, 3, 12], [2, 4, 24], [3, 4, 40]].forEach(([i, n, o]) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 56, o); }); const d = { vao, n: mesh.n, tex: image ? this.texture(image) : this.white, b }; this.draws.push(d); this.shadowsReady = false; return d; }
  remove(d) { this.gl.deleteBuffer(d.b); this.gl.deleteVertexArray(d.vao); if (d.tex !== this.white) this.gl.deleteTexture(d.tex); this.draws = this.draws.filter((x) => x !== d); this.shadowsReady = false; }
  paintAll(pg) { const gl = this.gl; for (const d of this.draws) { gl.bindVertexArray(d.vao); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, d.tex); gl.uniform1i(pg.u.pic, 0); gl.drawArrays(gl.TRIANGLES, 0, d.n); } }
  target(w, h, fmts, depth) { const gl = this.gl, fb = gl.createFramebuffer(), tex = fmts.map((f, i) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, f, w, h); for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, f === gl.RGBA32F ? gl.NEAREST : gl.LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.TEXTURE_2D, t, 0); return t; }); gl.drawBuffers(fmts.map((_, i) => gl.COLOR_ATTACHMENT0 + i)); let rb; if (depth) { rb = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, rb); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, rb); } return { fb, tex, w, h, rb }; }
  size(w, h) { const gl = this.gl; if (this.w === w && this.h === h) return; for (const k of ["G", "L", "B1", "B1b", "B2", "B2b"]) if (this[k]) { this[k].tex.forEach((t) => gl.deleteTexture(t)); gl.deleteFramebuffer(this[k].fb); if (this[k].rb) gl.deleteRenderbuffer(this[k].rb); } this.w = this.canvas.width = w; this.h = this.canvas.height = h; this.G = this.target(w, h, [gl.RGBA8, gl.RGBA16F, gl.RGBA32F], true); this.L = this.target(w, h, [gl.RGBA16F]); const q = (n) => [Math.ceil(w / n), Math.ceil(h / n), [gl.RGBA16F]]; this.B1 = this.target(...q(4)); this.B1b = this.target(...q(4)); this.B2 = this.target(...q(12)); this.B2b = this.target(...q(12)); }
  shadows(lights, moonDir) {
    const gl = this.gl; this.cubes?.forEach((c) => gl.deleteTexture(c)); if (this.sun) gl.deleteTexture(this.sun); const fb = (this.sfb ??= gl.createFramebuffer()), pg = this.pg.depth; gl.useProgram(pg.p); gl.enable(gl.DEPTH_TEST); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE);
    const cmp = (k) => { gl.texParameteri(k, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE); gl.texParameteri(k, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(k, gl.TEXTURE_MAG_FILTER, gl.LINEAR); for (const w of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(k, w, gl.CLAMP_TO_EDGE); };
    const N = 768, F = [[1, 0, 0, 0, -1, 0], [-1, 0, 0, 0, -1, 0], [0, 1, 0, 0, 0, 1], [0, -1, 0, 0, 0, -1], [0, 0, 1, 0, -1, 0], [0, 0, -1, 0, -1, 0]], P = perspective(90, 1, 0.06, 60);
    this.cubes = lights.map((l) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_CUBE_MAP, t); gl.texStorage2D(gl.TEXTURE_CUBE_MAP, 1, gl.DEPTH_COMPONENT24, N, N); cmp(gl.TEXTURE_CUBE_MAP); gl.viewport(0, 0, N, N); F.forEach((f, i) => { gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_CUBE_MAP_POSITIVE_X + i, t, 0); gl.clear(gl.DEPTH_BUFFER_BIT); const e = l.p; gl.uniformMatrix4fv(pg.u.V, false, mul(P, look(e, [e[0] + f[0], e[1] + f[1], e[2] + f[2]], f.slice(3)))); gl.uniform4f(pg.u.lp, ...e, 60); this.paintAll(pg); }); return t; });
    const S = 4096; this.sun = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, this.sun); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, S, S); cmp(gl.TEXTURE_2D); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, this.sun, 0); gl.viewport(0, 0, S, S); gl.clear(gl.DEPTH_BUFFER_BIT); this.sv = mul(ortho(58, 58, 1, 200), look(moonDir.map((v) => v * 100), [0, 0, 0])); gl.uniformMatrix4fv(pg.u.V, false, this.sv); gl.uniform4f(pg.u.lp, 0, 0, 0, 0); this.paintAll(pg); this.shadowsReady = true;
  }
  /** Paint one view. `mood` holds the colours of the air and how strong each kind of light is. */
  draw(view, mood, town, w, h) {
    const gl = this.gl, { pg } = this, md = norm(mood.moonDir), on = town.lights.filter((l) => (mood.power?.[l.kind] ?? 1) > 0); this.size(w, h); const key = on.length + md.join();
    if (!this.shadowsReady || this.key !== key) { this.shadows(on, md); this.key = key; } const cam = camera(view, w / h);
    const bind = (p, names) => names.forEach(([n, t, k], i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(k ?? gl.TEXTURE_2D, t); gl.uniform1i(p.u[n], i); }), full = () => { gl.bindVertexArray(this.empty); gl.drawArrays(gl.TRIANGLES, 0, 3); }, G = [["g0", this.G.tex[0]], ["g1", this.G.tex[1]], ["g2", this.G.tex[2]]], to = (T, p) => { gl.bindFramebuffer(gl.FRAMEBUFFER, T ? T.fb : null); gl.viewport(0, 0, T ? T.w : w, T ? T.h : h); gl.useProgram(p.p); };
    gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); to(this.G, pg.geo); gl.clearBufferfv(gl.COLOR, 0, [0, 0, 0, 0]); gl.clearBufferfv(gl.COLOR, 1, [0, 0, 0, 0]); gl.clearBufferfv(gl.COLOR, 2, [0, 0, 0, 0]); gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.uniformMatrix4fv(pg.geo.u.V, false, cam.M); gl.uniform3fv(pg.geo.u.eye, view.eye); gl.uniform2fv(pg.geo.u.cut, view.slice ?? [0, 1e4]); gl.uniform4fv(pg.geo.u.seg, town.paths.flatMap((p) => p.seg)); gl.uniform2fv(pg.geo.u.segw, town.paths.flatMap((p) => [p.w, p.kind === "road" ? 0 : 1])); gl.uniform1i(pg.geo.u.nseg, town.paths.length); const pr = mood.prints ?? []; gl.uniform1i(pg.geo.u.nprints, pr.length); if (pr.length) gl.uniform4fv(pg.geo.u.prints, pr.flat()); this.paintAll(pg.geo);
    gl.disable(gl.DEPTH_TEST); to(this.L, pg.sky); bind(pg.sky, [...G, ["sh", this.sun]]); gl.uniformMatrix4fv(pg.sky.u.sv, false, this.sv); for (const k of ["up", "down", "moon"]) gl.uniform3fv(pg.sky.u[k], mood[k]); gl.uniform3fv(pg.sky.u.md, md); gl.uniform3fv(pg.sky.u.eye, view.eye); full();
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); to(this.L, pg.lamp); on.forEach((l, i) => { const k = l.power * (mood.power?.[l.kind] ?? 1); bind(pg.lamp, [...G, ["cube", this.cubes[i], gl.TEXTURE_CUBE_MAP]]); gl.uniform4f(pg.lamp.u.lp, ...l.p, l.r); gl.uniform3fv(pg.lamp.u.lc, l.color.map((c) => c * k)); gl.uniform1f(pg.lamp.u.wrap, l.wrap ?? 0); full(); });
    const near = (q) => Math.hypot(q.p[0] - view.to[0], q.p[2] - view.to[2]), sp = [...town.spills].sort((a, b) => near(a) - near(b)).slice(0, 96); if (sp.length) { to(this.L, pg.spill); bind(pg.spill, G); gl.uniform4fv(pg.spill.u.sp, sp.flatMap((s) => [...s.p, s.r])); gl.uniform4fv(pg.spill.u.sn, sp.flatMap((s) => [...s.n, s.power * (mood.power?.[s.kind ?? "window"] ?? 1)])); gl.uniform3fv(pg.spill.u.sc, sp.flatMap((s) => s.color)); gl.uniform1i(pg.spill.u.n, sp.length); full(); }
    gl.disable(gl.BLEND); const blur = (src, A, B, first) => { to(B, pg.blur); bind(pg.blur, [["a", src], ["g0", this.G.tex[0]]]); gl.uniform1i(pg.blur.u.first, first); gl.uniform2f(pg.blur.u.d, 1 / B.w, 0); full(); to(A, pg.blur); bind(pg.blur, [["a", B.tex[0]], ["g0", this.G.tex[0]]]); gl.uniform1i(pg.blur.u.first, 0); gl.uniform2f(pg.blur.u.d, 0, 1 / A.h); full(); }; blur(this.G.tex[0], this.B1, this.B1b, 1); blur(this.B1.tex[0], this.B2, this.B2b, 0);
    to(null, pg.comp); bind(pg.comp, [...G, ["li", this.L.tex[0]], ["b1", this.B1.tex[0]], ["b2", this.B2.tex[0]]]); const u = pg.comp.u; gl.uniform3fv(u.eye, view.eye); gl.uniform3fv(u.hazeC, mood.haze); gl.uniform3fv(u.skyTop, mood.skyTop); gl.uniform3fv(u.skyLow, mood.skyLow); gl.uniform3fv(u.inkC, mood.ink); gl.uniform2f(u.res, w, h); gl.uniformMatrix4fv(u.iv, false, invert(cam.M));
    for (const [k, v] of Object.entries({ haze: mood.air, inkW: (view.ink ?? 1) * (h / 1350) * 1.5, hatch: mood.hatch ?? 1, old: mood.old ?? 0, clear: view.slice && !view.sky ? 1 : 0, expo: mood.expo ?? 1, paper: mood.paper ?? 1, hazeY: 2 })) if (u[k]) gl.uniform1f(u[k], v); full(); return cam;
  }
}
