import * as THREE from "three";
import { D, LONGUEUR, N, points, reperes } from "./parcours";

/** Valeurs communes à toute l'eau de la scène. `zones` : textes à l'écran, où aucune eau ne passe. */
export function uniformesEau(eau: string) {
  // La courbe du tuyau est lue par la carte graphique : les filets en épousent les virages.
  const donnees = new Float32Array((N + 1) * 3 * 4);
  [points, reperes.normals, reperes.binormals].forEach((ligne, r) =>
    ligne.forEach((v, i) => v.toArray(donnees, (r * (N + 1) + i) * 4)));
  const courbe = new THREE.DataTexture(donnees, N + 1, 3, THREE.RGBAFormat, THREE.FloatType);
  courbe.needsUpdate = true;
  return {
    t: { value: 0 }, d: { value: 0 }, etire: { value: 0 }, densite: { value: 0 },
    eau: { value: new THREE.Color(eau) },
    zones: { value: [new THREE.Vector4(), new THREE.Vector4()] },
    courbe: { value: courbe },
  };
}
export type UniformesEau = ReturnType<typeof uniformesEau>;

export const MASQUE = /* glsl */ `
  uniform vec4 zones[2];
  float masque(){
    float m=1.;
    for(int i=0;i<2;i++){
      vec4 z=zones[i]; vec2 q=max(z.xy-gl_FragCoord.xy,gl_FragCoord.xy-z.zw);
      m*=smoothstep(0.,70.,max(q.x,q.y));
    }
    return m;
  }`;

const LIRE = /* glsl */ `
  uniform highp sampler2D courbe; uniform float t,d,densite;
  vec3 lire(float s,int r){
    float f=clamp(s/${LONGUEUR.toFixed(4)},0.,1.)*${N}.; int i=min(int(f),${N - 1});
    return mix(texelFetch(courbe,ivec2(i,r),0).xyz,texelFetch(courbe,ivec2(i+1,r),0).xyz,f-float(i));
  }
  float large(float s){
    return 1.+5.2*smoothstep(${D.ballonEntree.toFixed(3)},${(D.ballonEntree + 5).toFixed(3)},s)*(1.-smoothstep(${(D.ballonSortie - 5).toFixed(3)},${D.ballonSortie.toFixed(3)},s));
  }
  float bouts(float s){ return smoothstep(${D.bouche.toFixed(3)},${(D.bouche + 1.5).toFixed(3)},s)*(1.-smoothstep(${(D.pomme - 1.5).toFixed(3)},${D.pomme.toFixed(3)},s)); }
  vec3 dans(float s,float a,float r){ return lire(s,0)+(lire(s,1)*cos(a)+lire(s,2)*sin(a))*r; }`;

const instancier = (base: THREE.BufferGeometry, graines: number[][], noms: string[]) => {
  const g = new THREE.InstancedBufferGeometry();
  g.index = base.index;
  g.setAttribute("position", base.attributes.position);
  g.instanceCount = graines.length;
  noms.forEach((nom, k) => g.setAttribute(nom, new THREE.InstancedBufferAttribute(new Float32Array(graines.flatMap((l) => l.slice(k * 4, k * 4 + 4))), 4)));
  return g;
};
const maille = (g: THREE.BufferGeometry, m: THREE.Material, ordre: number) => {
  const o = new THREE.Mesh(g, m);
  o.frustumCulled = false;
  o.renderOrder = ordre;
  return o;
};

/** Le courant : des filets fins et doux, et quelques bulles rondes. */
export function creerCourant(u: UniformesEau, rnd: () => number, leger: boolean) {
  const commun = { uniforms: u, transparent: true, depthWrite: false };
  const graine = () => [rnd() * 30, rnd() * 6.2832, 0.16 + Math.sqrt(rnd()) * 0.68, 0.6 + rnd() * 0.9];
  const filets = maille(
    instancier(new THREE.PlaneGeometry(2, 1, 1, 14), Array.from({ length: leger ? 70 : 130 }, () => [...graine(), 0.4 + Math.pow(rnd(), 2) * 3.4, 0.012 + rnd() * 0.026, 0.45 + rnd() * 0.55, 0]), ["g1", "g2"]),
    new THREE.ShaderMaterial({
      ...commun, side: THREE.DoubleSide,
      vertexShader: /* glsl */ `
        ${LIRE}
        attribute vec4 g1,g2; uniform float etire; varying vec2 q; varying float a;
        vec3 trace(float s){ return dans(s,g1.y+t*.12+sin(s*.8+g1.x)*.22,(g1.z+sin(s*1.7+g1.x*3.)*.035)*large(s)); }
        void main(){
          q=vec2(position.x,position.y*2.);
          float s0=d-1.+mod(g1.x+t*g1.w*2.4-d,30.);
          float s=s0+position.y*g2.x*(.8+etire);
          vec3 p=trace(s), tan=normalize(trace(s+.06)-p), vue=cameraPosition-p;
          float l=length(vue);
          p+=normalize(cross(tan,vue))*position.x*g2.y*mix(1.,2.4,step(1.5,large(s)));
          a=g2.z*bouts(s)*smoothstep(1.2,3.2,l)*(1.-smoothstep(15.,27.,l))*exp(-pow(densite*l*.6,2.));
          gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
        }`,
      fragmentShader: /* glsl */ `
        ${MASQUE}
        uniform vec3 eau; varying vec2 q; varying float a;
        void main(){
          float bord=pow(max(0.,1.-q.x*q.x),2.), bout=pow(max(0.,1.-q.y*q.y),1.5);
          float coeur=exp(-pow((q.x+.25)*4.,2.));
          gl_FragColor=vec4(mix(eau,vec3(1.),coeur*.45),a*bord*bout*(.42+coeur*.4)*masque());
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    }), 2);
  const bulles = maille(
    instancier(new THREE.PlaneGeometry(2, 2), Array.from({ length: leger ? 22 : 40 }, () => [...graine(), 0.012 + Math.pow(rnd(), 2) * 0.03, rnd() * 6, 0, 0]), ["g1", "g2"]),
    new THREE.ShaderMaterial({
      ...commun,
      vertexShader: /* glsl */ `
        ${LIRE}
        attribute vec4 g1,g2; varying vec2 q; varying float a;
        void main(){
          q=position.xy;
          float s=d-1.+mod(g1.x+t*g1.w*1.7-d,30.);
          vec3 p=dans(s,g1.y+sin(t*.9+g2.y)*.16,g1.z*large(s));
          vec4 v=viewMatrix*vec4(p,1.); float l=length(v.xyz);
          v.xy+=q*g2.x*mix(1.,2.6,step(1.5,large(s)));
          a=bouts(s)*smoothstep(1.1,2.8,l)*(1.-smoothstep(12.,22.,l))*exp(-pow(densite*l,2.));
          gl_Position=projectionMatrix*v;
        }`,
      fragmentShader: /* glsl */ `
        ${MASQUE}
        uniform vec3 eau; varying vec2 q; varying float a;
        void main(){
          float r=length(q), w=fwidth(r);
          float disque=1.-smoothstep(1.-w*1.5,1.,r);
          float anneau=smoothstep(.45,.95,r);
          float reflet=exp(-dot(q-vec2(-.36,.4),q-vec2(-.36,.4))*26.);
          gl_FragColor=vec4(mix(eau,vec3(1.),reflet),disque*a*(.06+anneau*.5+reflet*.9)*masque());
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    }), 3);
  return { filets, bulles };
}

/** Repère le long du tube, pour animer l'eau sur sa paroi sans couture. */
export function preparerParoi(g: THREE.TubeGeometry, depart: number, longueur: number) {
  const { tubularSegments: s, radialSegments: r } = g.parameters;
  const long = new Float32Array((s + 1) * (r + 1) * 4);
  for (let i = 0, k = 0; i <= s; i++)
    for (let j = 0; j <= r; j++, k += 4) {
      g.tangents[i].toArray(long, k);
      long[k + 3] = depart + (i / s) * longueur;
    }
  g.setAttribute("aLong", new THREE.BufferAttribute(long, 4));
  return g;
}

/** Une pellicule d'eau ondule sur le métal : elle déforme ses reflets et y projette des caustiques. */
export function mouiller(m: THREE.MeshStandardMaterial, u: UniformesEau, lampe: { value: THREE.Vector3 }) {
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { t: u.t, eauP: u.eau, lampeP: lampe });
    s.vertexShader = s.vertexShader
      .replace("#include <common>", "#include <common>\nattribute vec4 aLong; varying vec3 vLong,vMonde; varying vec2 vTube;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvTube=vec2(aLong.w,uv.y); vLong=(viewMatrix*vec4(aLong.xyz,0.)).xyz; vMonde=(modelMatrix*vec4(position,1.)).xyz;");
    s.fragmentShader = s.fragmentShader
      .replace("#include <common>", /* glsl */ `#include <common>
        varying vec3 vLong,vMonde; varying vec2 vTube; uniform float t; uniform vec3 eauP,lampeP;
        vec2 pente(vec2 q){
          float a=q.y*6.28318, s=q.x; vec2 g=vec2(0.);
          g+=vec2(2.1,3.)*cos(s*2.1+a*3.-t*1.5);
          g+=vec2(3.4,-2.)*cos(s*3.4-a*2.-t*2.1)*.7;
          g+=vec2(5.3,7.)*cos(s*5.3+a*7.-t*2.7+sin(s*1.3))*.32;
          g+=vec2(8.7,-9.)*cos(s*8.7-a*9.-t*3.3+sin(a*2.))*.2;
          return g;
        }
        float caustique(vec2 q){
          vec2 p=mod(q*6.28318,6.28318)-250., i=p; float c=1.;
          for(int n=0;n<3;n++){
            float k=t*.45*(1.-3.5/float(n+1));
            i=p+vec2(cos(k-i.x)+sin(k+i.y),sin(k-i.y)+cos(k+i.x));
            c+=1./length(vec2(p.x/(sin(i.x+k)/.005),p.y/(cos(i.y+k)/.005)));
          }
          c=1.17-pow(c/3.,1.4);
          return pow(abs(c),8.);
        }`)
      // Une lampe éteinte ne coûte rien.
      .replace("#include <lights_fragment_begin>", THREE.ShaderChunk.lights_fragment_begin.replace(/RE_Direct\(/g, "if(dot(directLight.color,directLight.color)>1e-7) RE_Direct("))
      .replace("#include <normal_fragment_maps>", /* glsl */ `#include <normal_fragment_maps>
        float loin=length(vViewPosition);
        vec2 pt=pente(vTube)*.02/(1.+loin*.12);
        vec3 lo=normalize(vLong);
        normal=normalize(normal-lo*pt.x-normalize(cross(normal,lo))*pt.y);`)
      .replace("#include <emissivemap_fragment>", /* glsl */ `#include <emissivemap_fragment>
        float pres=1./(1.+.16*dot(vMonde-lampeP,vMonde-lampeP));
        float ca=min(caustique(vec2(vTube.x*.3-t*.05,vTube.y*3.)),1.6);
        float rasant=pow(1.-abs(dot(normalize(normal),normalize(vViewPosition))),3.);
        totalEmissiveRadiance+=eauP*(ca*(.04+.42*pres)+rasant*(.012+.12*pres));`);
  };
  return m;
}

/** Fuite : un jet continu qui se perle, se sépare en gouttelettes et laisse une fine brume. */
export function creerJet(u: UniformesEau, origine: THREE.Vector3, rnd: () => number, leger: boolean) {
  const uniforms = { ...u, o: { value: origine }, v0: { value: new THREE.Vector3() }, f: { value: 0 } };
  const TRAJET = /* glsl */ `
    uniform vec3 o,v0; uniform float t,f;
    const vec3 G=vec3(0.,-9.2,0.); const float T=1.26;
    vec3 vol(vec3 v,float s){ return o+v*s+.5*G*s*s; }`;
  const commun = { uniforms, transparent: true, depthWrite: false };
  const corps = maille(new THREE.PlaneGeometry(1, 1, leger ? 90 : 150, leger ? 14 : 20).translate(0.5, 0.5, 0), new THREE.ShaderMaterial({
    ...commun, side: THREE.DoubleSide,
    vertexShader: /* glsl */ `
      ${TRAJET}
      varying vec3 n,vue; varying float k,ph;
      void main(){
        k=position.x; float s=k*T, a=position.y*6.28318, age=t-s;
        vec3 v=v0+G*s, tan=normalize(v), A=normalize(vec3(0.,0.,1.)-tan*tan.z), B=cross(tan,A);
        float nappe=1.-smoothstep(0.,.26,k);
        // Les perles voyagent avec l'eau, puis se détachent.
        float perle=.7*sin(age*74.)+.5*sin(age*47.+1.7);
        float r=max(0.,1.+perle*mix(.06,1.15,smoothstep(.42,.86,k)))*(1.-smoothstep(.8,1.,k));
        float ride=1.+.14*sin(a*3.+age*23.)+.1*sin(a*5.-age*37.);
        vec2 e=vec2(mix(.085,.36,nappe*nappe),mix(.085,.05,nappe))*r*ride*(.4+.6*f);
        vec3 c=vol(v0,s)+(A*sin(age*7.)+B*cos(age*5.3))*.05*k;
        vec3 p=c+A*cos(a)*e.x+B*sin(a)*e.y;
        n=normalize(A*cos(a)*e.y+B*sin(a)*e.x+tan*.25*cos(age*31.)*smoothstep(.2,.6,k)*.03);
        ph=age; vue=cameraPosition-p;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,
    fragmentShader: /* glsl */ `
      ${MASQUE}
      uniform vec3 eau; uniform float f; varying vec3 n,vue; varying float k,ph;
      void main(){
        vec3 m=normalize(n), w=normalize(vue); if(dot(m,w)<0.) m=-m;
        float bord=pow(1.-dot(m,w),2.2);
        float eclat=pow(max(dot(reflect(-w,m),normalize(vec3(.35,.85,.4))),0.),22.);
        float fil=.5+.5*sin(ph*46.+m.y*9.);
        float al=.2+bord*.6+eclat*.8+fil*fil*fil*.2;
        gl_FragColor=vec4(mix(eau,vec3(1.),clamp(eclat+bord*.35,0.,1.)),al*f*smoothstep(0.,.008,k)*masque());
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }), 4);
  const nG = leger ? 90 : 170, nB = leger ? 8 : 14;
  const gouttes = maille(
    instancier(new THREE.PlaneGeometry(2, 2), Array.from({ length: nG + nB }, (_, i) => {
      const b = i >= nG, l = b ? 0.5 : 0.62;
      return [rnd(), b ? 0.22 + rnd() * 0.24 : 0.008 + Math.pow(rnd(), 2.2) * 0.04, b ? 1 : 0, 0.3 + rnd() * 0.35, (rnd() - 0.5) * l, (rnd() - 0.4) * l, (rnd() - 0.5) * l, 0];
    }), ["g1", "g2"]),
    new THREE.ShaderMaterial({
      ...commun,
      vertexShader: /* glsl */ `
        ${TRAJET}
        attribute vec4 g1,g2; varying vec2 q; varying float a,brume;
        void main(){
          q=position.xy; brume=g1.z;
          float s=mod(t+g1.x*T,T), k=s/T; vec3 v=v0+g2.xyz*(1.+brume*.3);
          float s2=s*mix(1.,.72,brume);
          vec4 c=viewMatrix*vec4(vol(v,s2),1.);
          vec2 dir=normalize((viewMatrix*vec4(v+G*s2,0.)).xy+1e-4);
          vec2 d2=vec2(q.x,q.y*mix(1.35,1.,brume))*g1.y*mix(1.,.5+k,brume);
          c.xy+=dir*d2.y+vec2(dir.y,-dir.x)*d2.x;
          a=smoothstep(g1.w*(1.-brume),g1.w+.14,k)*(1.-smoothstep(.78,1.,k))*f;
          gl_Position=projectionMatrix*c;
        }`,
      fragmentShader: /* glsl */ `
        ${MASQUE}
        uniform vec3 eau; varying vec2 q; varying float a,brume;
        void main(){
          float r=length(q); if(r>1.) discard;
          float w=fwidth(r), disque=1.-smoothstep(1.-w*1.6,1.,r);
          float reflet=exp(-dot(q-vec2(-.3,.35),q-vec2(-.3,.35))*16.);
          float perle=disque*(.22+.55*pow(r,3.)+reflet*.9);
          float voile=pow(1.-r*r,2.)*.1;
          gl_FragColor=vec4(mix(eau,vec3(1.),mix(clamp(reflet+.2,0.,1.),.5,brume)),mix(perle,voile,brume)*a*masque());
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    }), 5);
  return { corps, gouttes, v0: uniforms.v0.value, f: uniforms.f };
}

/** Eau de la douche : des traits doux et translucides, effacés près de la caméra et sous le texte. */
export const matierePluie = (u: UniformesEau) => new THREE.ShaderMaterial({
  uniforms: u, transparent: true, depthWrite: false,
  vertexShader: /* glsl */ `
    varying vec3 n,v; varying float a,k;
    void main(){
      mat4 m=viewMatrix*modelMatrix*instanceMatrix; vec4 p=m*vec4(position,1.);
      n=normalize(mat3(viewMatrix*modelMatrix)*(mat3(instanceMatrix)*(normal/vec3(dot(instanceMatrix[0].xyz,instanceMatrix[0].xyz),dot(instanceMatrix[1].xyz,instanceMatrix[1].xyz),dot(instanceMatrix[2].xyz,instanceMatrix[2].xyz)))));
      v=normalize(-p.xyz); k=position.z; a=smoothstep(2.5,8.,length(p.xyz)); gl_Position=projectionMatrix*p;
    }`,
  fragmentShader: /* glsl */ `
    ${MASQUE}
    varying vec3 n,v; varying float a,k;
    void main(){
      float c=max(dot(normalize(n),normalize(v)),0.);
      gl_FragColor=vec4(mix(vec3(.55,.85,.92),vec3(1.),pow(c,8.)*.6),a*pow(c,1.4)*(1.-smoothstep(.35,1.,abs(k)))*.62*masque());
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
});

/** Fissure : une fente sombre et irrégulière, aux lèvres de métal qui accrochent la lumière. */
export function creerFissure(angle: number, longueur: number, rnd: () => number) {
  const n = 64, pos: number[] = [], col: number[] = [], idx: number[] = [];
  const levre = new THREE.Color("#ffc79a"), coeur = new THREE.Color("#02070a");
  let y = 0, but = 0;
  for (let i = 0; i <= n; i++) {
    const k = i / n;
    if (i % 5 === 0) but = (rnd() - 0.5) * 0.15;
    y += (but - y) * 0.3;
    const e = Math.pow(Math.sin(Math.PI * k), 0.7) * (0.036 + rnd() * 0.022) + 0.002;
    const bord = Math.pow(Math.sin(Math.PI * k), 0.5) * 0.022;
    [-e - bord, -e, -e * 0.8, e * 0.8, e, e + bord].forEach((d, j) => {
      const a = angle + y + d;
      pos.push(Math.cos(a), Math.sin(a), (k - 0.5) * longueur);
      const c = j === 2 || j === 3 ? coeur : levre;
      col.push(c.r, c.g, c.b, j === 0 || j === 5 ? 0 : 1);
    });
    if (i < n) for (let j = 0; j < 5; j++) { const b = i * 6 + j; idx.push(b, b + 1, b + 6, b + 1, b + 7, b + 6); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 4));
  g.setIndex(idx);
  return g;
}

/** Goutte transparente : elle réfracte l'image déjà dessinée derrière elle, renversée comme dans une lentille. */
export function creerGoutte(u: UniformesEau, geometrie: THREE.BufferGeometry, cuivre: string, leger: boolean) {
  const COPIE = leger ? 256 : 512; // toujours plus petite que le canvas, même en définition réduite
  const fond = new THREE.FramebufferTexture(COPIE, COPIE);
  fond.minFilter = fond.magFilter = THREE.LinearFilter;
  const coin = new THREE.Vector2(), taille = new THREE.Vector2(), c = new THREE.Vector3(), b = new THREE.Vector3();
  const uniforms = {
    t: u.t, eau: u.eau, zones: u.zones, cuivre: { value: new THREE.Color(cuivre).convertLinearToSRGB() },
    fond: { value: fond }, coin: { value: coin }, rayon: { value: 40 }, tremble: { value: 0 }, tunnel: { value: 0 },
  };
  const o = new THREE.Mesh(geometrie, new THREE.ShaderMaterial({
    uniforms, transparent: true,
    vertexShader: /* glsl */ `
      uniform float t,tremble; varying vec3 n,v,w;
      void main(){
        vec3 q=position; float bas=smoothstep(1.35,-1.,q.y);
        q.x+=sin(t*13.+q.y*3.)*tremble*bas; q.y+=sin(t*17.)*tremble*.6*bas; q.z+=cos(t*11.+q.y*2.6)*tremble*bas;
        vec4 p=modelViewMatrix*vec4(q,1.); n=normalize(normalMatrix*normal); v=normalize(-p.xyz);
        w=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*p;
      }`,
    // L'image copiée est déjà en couleurs d'écran : tout le calcul reste dans cet espace.
    fragmentShader: /* glsl */ `
      ${MASQUE}
      uniform sampler2D fond; uniform vec2 coin; uniform float rayon,tunnel; uniform vec3 eau,cuivre; varying vec3 n,v,w;
      vec3 vu(vec2 d){ return texture2D(fond,clamp((gl_FragCoord.xy+d-coin)/${COPIE}.,.004,.996)).rgb; }
      void main(){
        vec3 m=normalize(n); float cs=max(dot(m,normalize(v)),0.), f=pow(1.-cs,3.);
        vec2 d=-m.xy*min(rayon*(2.3+2.2*f),${(COPIE * 0.42).toFixed(1)});
        vec3 teinte=sqrt(eau);
        vec3 k=vec3(vu(d*.96).r,vu(d).g,vu(d*1.04).b)*mix(vec3(1.),teinte,.35)*1.08;
        // Lumière concentrée au bas de la goutte, liseré clair, reflets du cuivre et des lampes.
        k+=teinte*(.05+.3*pow(max(dot(m,normalize(vec3(.38,-.7,.45))),0.),5.));
        k+=mix(teinte,vec3(1.),.35)*f*.62;
        k+=cuivre*(smoothstep(.45,.9,w.y)*.55*(1.-tunnel)+tunnel*.4*smoothstep(.55,.95,abs(m.y))*(1.-f));
        k+=cuivre*.5*smoothstep(.13,.02,abs(m.x-.66))*smoothstep(.8,.2,abs(m.y));
        k+=vec3(1.)*smoothstep(.955,.98,dot(m,normalize(vec3(-.45,.38,.8))));
        k+=vec3(1.)*.35*smoothstep(.985,.995,dot(m,normalize(vec3(.4,-.35,.85))));
        gl_FragColor=vec4(k,masque());
      }`,
  }));
  o.renderOrder = 6;
  o.onBeforeRender = (gl, _, camera) => {
    gl.getDrawingBufferSize(taille);
    if (taille.x < COPIE || taille.y < COPIE) return;
    c.setFromMatrixPosition(o.matrixWorld);
    const r = o.scale.x;
    b.set(r, 0, 0).applyQuaternion(camera.quaternion).add(c).project(camera);
    c.project(camera);
    const x = (c.x * 0.5 + 0.5) * taille.x, y = (c.y * 0.5 + 0.5) * taille.y;
    uniforms.rayon.value = Math.abs(b.x - c.x) * 0.5 * taille.x;
    coin.set(
      THREE.MathUtils.clamp(Math.round(x - COPIE / 2), 0, taille.x - COPIE),
      THREE.MathUtils.clamp(Math.round(y - COPIE / 2), 0, taille.y - COPIE),
    );
    gl.copyFramebufferToTexture(fond, coin);
  };
  return { corps: o, tremble: uniforms.tremble, tunnel: uniforms.tunnel, liberer: () => fond.dispose() };
}
