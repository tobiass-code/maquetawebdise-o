// Achica un modelo 3D de Magnific (.glb) al formato del globo: pocos triángulos y el color en cada punto, sin textura.
// Uso: CARPETA=<donde está nombre.glb> node monumentos.js nombre [triángulos] → CARPETA/sale/nombre.bin. Pide @gltf-transform/core, @gltf-transform/extensions, meshoptimizer y sharp.
const {NodeIO}=require('@gltf-transform/core');const {ALL_EXTENSIONS}=require('@gltf-transform/extensions');const {MeshoptSimplifier:S}=require('meshoptimizer');const sharp=require('sharp');const fs=require('fs');
const [,,k,caras='14000']=process.argv,M=process.env.CARPETA+'/';
(async()=>{await S.ready;const r=(await new NodeIO().registerExtensions(ALL_EXTENSIONS).read(M+k+'.glb')).getRoot(),p=r.listMeshes()[0].listPrimitives()[0];
const P0=p.getAttribute('POSITION').getArray(),U=p.getAttribute('TEXCOORD_0').getArray(),I0=p.getIndices().getArray(),n0=P0.length/3;
const {data:tx,info}=await sharp(Buffer.from(r.listMaterials()[0].getBaseColorTexture().getImage())).removeAlpha().raw().toBuffer({resolveWithObject:true});
// une los puntos repetidos y suma el color de todos
const cap=1<<Math.ceil(Math.log2(n0*2)),tab=new Int32Array(cap).fill(-1),re=new Uint32Array(n0),P=new Float32Array(n0*3),C=new Float32Array(n0*3),W=new Float32Array(n0);let n=0;const q=x=>Math.round(x*2e5);
const lin=Float32Array.from({length:256},(_,i)=>{i/=255;return i<=.04045?i/12.92:((i+.055)/1.055)**2.4});
for(let i=0;i<n0;i++){const x=q(P0[i*3]),y=q(P0[i*3+1]),z=q(P0[i*3+2]);let h=(Math.imul(x,73856093)^Math.imul(y,19349663)^Math.imul(z,83492791));h=(h^h>>>15)&cap-1;let v;while((v=tab[h])>=0&&!(q(P[v*3])===x&&q(P[v*3+1])===y&&q(P[v*3+2])===z))h=h+1&cap-1;if(v<0){v=tab[h]=n++;P.set([P0[i*3],P0[i*3+1],P0[i*3+2]],v*3)}re[i]=v;
const a=Math.min(info.width-1,Math.max(0,U[i*2]*info.width|0)),b=Math.min(info.height-1,Math.max(0,U[i*2+1]*info.height|0)),t=(b*info.width+a)*3;for(let c=0;c<3;c++)C[v*3+c]+=lin[tx[t+c]];W[v]++}
for(let i=0;i<n;i++)for(let c=0;c<3;c++)C[i*3+c]/=W[i];
let I=new Uint32Array(I0.length),m=0;for(let i=0;i<I0.length;i+=3){const a=re[I0[i]],b=re[I0[i+1]],c=re[I0[i+2]];if(a!==b&&b!==c&&a!==c){I[m++]=a;I[m++]=b;I[m++]=c}}I=I.slice(0,m);
const Pd=P.slice(0,n*3),Cr=Float32Array.from(C.slice(0,n*3),x=>Math.sqrt(x));let e=0,J=I;
if(I.length>caras*18){const x=S.simplify(J,Pd,3,caras*18,.05);J=x[0]}
{let x=S.simplifyWithAttributes(J,Pd,3,Cr,3,[.25,.25,.25],null,caras*3,.2);if(x[0].length>caras*4||!x[0].length){x=S.simplify(J,Pd,3,caras*3,.1,['Prune'])}J=x[0];e=x[1]}
const mapa=new Map(),ix=new Uint16Array(J.length),vs=[];for(let i=0;i<J.length;i++){let v=mapa.get(J[i]);if(v===undefined){v=vs.length;mapa.set(J[i],v);vs.push(J[i])}ix[i]=v}
if(vs.length>65535)throw 'muchos vertices '+vs.length;
// color de cada punto: promedio de los puntos del modelo grande que le quedan cerca (así no titila)
let a=[1e9,1e9,1e9],b=[-1e9,-1e9,-1e9];for(const v of vs)for(let c=0;c<3;c++){a[c]=Math.min(a[c],Pd[v*3+c]);b[c]=Math.max(b[c],Pd[v*3+c])}
const T=Math.max(...b.map((x,c)=>x-a[c])),cx=(a[0]+b[0])/2,cz=(a[2]+b[2])/2,R=T*.006,cel=new Map(),key=(x,y,z)=>(x+512)*1048576+(y+512)*1024+z+512,ce=x=>Math.floor(x/R);
vs.forEach((v,i)=>{const h=key(ce(Pd[v*3]),ce(Pd[v*3+1]),ce(Pd[v*3+2]));(cel.get(h)||cel.set(h,[]).get(h)).push(i)});const col=new Float64Array(vs.length*4);vs.forEach((v,i)=>{for(let c=0;c<3;c++)col[i*4+c]=C[v*3+c]*.01;col[i*4+3]=.01});
for(let i=0;i<n;i++){const X=Pd[i*3],Y=Pd[i*3+1],Z=Pd[i*3+2],x=ce(X),y=ce(Y),z=ce(Z);for(let u=-1;u<2;u++)for(let v=-1;v<2;v++)for(let w=-1;w<2;w++){const l=cel.get(key(x+u,y+v,z+w));if(l)for(const j of l){const g=vs[j]*3,d=(Pd[g]-X)**2+(Pd[g+1]-Y)**2+(Pd[g+2]-Z)**2;if(d<R*R){const pe=1-d/(R*R);col[j*4]+=C[i*3]*pe;col[j*4+1]+=C[i*3+1]*pe;col[j*4+2]+=C[i*3+2]*pe;col[j*4+3]+=pe}}}}
const po=new Int16Array(vs.length*3),co=new Uint8Array(vs.length*3),srgb=x=>Math.round(255*(x<=.0031308?x*12.92:1.055*x**(1/2.4)-.055));
vs.forEach((v,i)=>{po[i*3]=(Pd[v*3]-cx)/T*32767;po[i*3+1]=(Pd[v*3+1]-a[1])/T*32767;po[i*3+2]=(Pd[v*3+2]-cz)/T*32767;for(let c=0;c<3;c++)co[i*3+c]=srgb(Math.min(1,col[i*4+c]/col[i*4+3]))});
fs.mkdirSync(M+'sale',{recursive:true});const B=x=>Buffer.from(x.buffer,x.byteOffset,x.byteLength);const out=Buffer.concat([B(new Uint32Array([vs.length,ix.length])),B(po),B(ix),B(co)]);fs.writeFileSync(M+'sale/'+k+'.bin',out);
console.log(k,n0,n,I.length/3,'->',J.length/3,'v',vs.length,'err',e.toFixed(4),out.length,'gz',require('zlib').gzipSync(out).length)})().catch(e=>{console.log(k,'ERR',e);process.exit(1)});
