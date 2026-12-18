import * as THREE from 'https://unpkg.com/three@0.170.0/build/three.module.js';
const canvas=document.querySelector('#nexus-canvas');
if(canvas){
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.8));
 const scene=new THREE.Scene();
 const camera=new THREE.PerspectiveCamera(45,1,.1,100);camera.position.set(0,0,8.4);
 const group=new THREE.Group();scene.add(group);
 const nodes=[];const positions=[];
 const rings=[{count:7,radius:1.15,z:.55},{count:11,radius:2.05,z:0},{count:15,radius:2.95,z:-.65}];
 rings.forEach((ring,ri)=>{for(let i=0;i<ring.count;i++){const a=(i/ring.count)*Math.PI*2+ri*.35;const p=new THREE.Vector3(Math.cos(a)*ring.radius,Math.sin(a)*ring.radius*.72,ring.z+Math.sin(a*2)*.22);nodes.push(p);positions.push(p.x,p.y,p.z);}});
 const core=new THREE.Mesh(new THREE.IcosahedronGeometry(.72,2),new THREE.MeshPhysicalMaterial({color:0x3b82f6,metalness:.25,roughness:.16,clearcoat:1,transparent:true,opacity:.92}));group.add(core);
 const wire=new THREE.Mesh(new THREE.IcosahedronGeometry(1.02,1),new THREE.MeshBasicMaterial({color:0x7dd3fc,wireframe:true,transparent:true,opacity:.42}));group.add(wire);
 const nodeGeo=new THREE.BufferGeometry();nodeGeo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
 const points=new THREE.Points(nodeGeo,new THREE.PointsMaterial({color:0x93c5fd,size:.105,transparent:true,opacity:.95}));group.add(points);
 const linePositions=[];
 nodes.forEach((p,i)=>{nodes.forEach((q,j)=>{if(j>i&&p.distanceTo(q)<1.55)linePositions.push(p.x,p.y,p.z,q.x,q.y,q.z);});});
 const lineGeo=new THREE.BufferGeometry();lineGeo.setAttribute('position',new THREE.Float32BufferAttribute(linePositions,3));
 group.add(new THREE.LineSegments(lineGeo,new THREE.LineBasicMaterial({color:0x3b82f6,transparent:true,opacity:.34})));
 scene.add(new THREE.AmbientLight(0xffffff,1.5));
 const light=new THREE.PointLight(0x3b82f6,45);light.position.set(4,3,5);scene.add(light);
 let tx=0,ty=0;
 addEventListener('pointermove',e=>{tx=(e.clientX/innerWidth-.5)*.55;ty=(e.clientY/innerHeight-.5)*.38;},{passive:true});
 function resize(){const r=canvas.parentElement.getBoundingClientRect();renderer.setSize(r.width,r.height,false);camera.aspect=r.width/r.height;camera.updateProjectionMatrix();}
 resize();addEventListener('resize',resize);
 const clock=new THREE.Clock();
 function tick(){const t=clock.getElapsedTime();core.rotation.y=t*.32;core.rotation.x=Math.sin(t*.5)*.18;wire.rotation.y=-t*.18;wire.rotation.z=t*.11;group.rotation.y+=((reduce?0:tx)-group.rotation.y)*.045;group.rotation.x+=((reduce?0:ty)-group.rotation.x)*.045;group.position.y=Math.sin(t*.8)*.08;renderer.render(scene,camera);requestAnimationFrame(tick);}
 tick();
}
