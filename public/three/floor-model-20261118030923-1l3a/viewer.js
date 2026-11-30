import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { KTX2Loader } from 'three/addons/loaders/KTX2Loader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { createRooms } from './rooms.js';
import { createHostBridge, indexObjectIds, getRuntimeConfig } from './integration.js';

const $=id=>document.getElementById(id),viewport=$('viewport'),params=new URL(location.href).searchParams;
const scene=new THREE.Scene();scene.background=new THREE.Color(0xe9eee7);
const camera=new THREE.PerspectiveCamera(40,1,.01,10000);
const renderer=new THREE.WebGLRenderer({antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,1));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=.95;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;viewport.append(renderer.domElement);
const pmrem=new THREE.PMREMGenerator(renderer),environment=new RoomEnvironment();scene.environment=pmrem.fromScene(environment,.04).texture;scene.environmentIntensity=.55;environment.dispose();pmrem.dispose();
const hemi=new THREE.HemisphereLight(0xffffff,0x83927c,.7);scene.add(hemi);const sun=new THREE.DirectionalLight(0xfff7ea,1.7);sun.position.set(-20,45,15);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);scene.add(sun);
const controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.dampingFactor=.09;controls.maxPolarAngle=Math.PI*.96;
const loader=new GLTFLoader(),draco=new DRACOLoader();draco.setDecoderPath('./vendor/three/examples/jsm/libs/draco/gltf/');loader.setDRACOLoader(draco);const ktx=new KTX2Loader();ktx.setTranscoderPath('./vendor/three/examples/jsm/libs/basis/').detectSupport(renderer);loader.setKTX2Loader(ktx);loader.setMeshoptDecoder(MeshoptDecoder);
let root=null,bounds=null,currentView='perspective';

function resize(){const {width,height}=viewport.getBoundingClientRect();renderer.setSize(width,height);camera.aspect=width/height;camera.updateProjectionMatrix()}
new ResizeObserver(resize).observe(viewport);resize();
let frame=0,lastRender=0,inViewport=true;
function animate(time){frame=0;if(document.hidden||!inViewport)return;if(time-lastRender>=32){lastRender=time;controls.update();renderer.render(scene,camera)}frame=requestAnimationFrame(animate)}
function wake(){if(inViewport&&!document.hidden&&!frame){lastRender=0;frame=requestAnimationFrame(animate)}}
function sleep(){if(frame){cancelAnimationFrame(frame);frame=0}}
new IntersectionObserver(([entry])=>{inViewport=entry.isIntersecting;if(inViewport)wake();else sleep()}).observe(viewport);
document.addEventListener('visibilitychange',()=>{if(document.hidden)sleep();else wake()});
wake();
function setProgress(value,text){$('progress').style.width=Math.max(3,Math.min(100,value))+'%';if(text)$('loadingText').textContent=text}
function fit(view='perspective'){if(!bounds||bounds.isEmpty())return;currentView=view;const size=bounds.getSize(new THREE.Vector3()),center=bounds.getCenter(new THREE.Vector3()),max=Math.max(size.x,size.y,size.z,.2);let direction=view==='top'?new THREE.Vector3(0,1,.0001):new THREE.Vector3(.14,1.1,1);const vfov=THREE.MathUtils.degToRad(camera.fov),hfov=2*Math.atan(Math.tan(vfov/2)*camera.aspect),distance=max/(2*Math.tan(Math.min(vfov,hfov)/2))*1.15;camera.position.copy(center).add(direction.normalize().multiplyScalar(distance));controls.target.copy(center);camera.near=Math.max(max/10000,.001);camera.far=Math.max(1000,max*100);controls.minDistance=max*.005;controls.maxDistance=max*20;camera.updateProjectionMatrix();controls.update()}
function applyTransform(object,definition){if(Array.isArray(definition.position))object.position.fromArray(definition.position);if(Array.isArray(definition.rotation))object.rotation.fromArray([...definition.rotation,'XYZ']);if(Array.isArray(definition.scale))object.scale.fromArray(definition.scale)}
async function applyBackground(settings){if(settings.backgroundMode==='sky'){try{const texture=await new THREE.TextureLoader().loadAsync('./assets/sky-blue-clouds.png');texture.mapping=THREE.EquirectangularReflectionMapping;texture.colorSpace=THREE.SRGBColorSpace;scene.background=texture;return}catch(error){console.warn('天空背景加载失败，已回退纯色背景',error)}}scene.background=new THREE.Color(/^#[0-9a-f]{6}$/i.test(settings.background||'')?settings.background:'#e9eee7')}
async function openScene(){try{const manifestUrl=new URL(params.get('scene')||'./scene-manifest.json',location.href),response=await fetch(manifestUrl,{cache:'no-store'});if(!response.ok)throw Error(`场景配置读取失败（${response.status}）`);const manifest=await response.json();if(manifest.format!=='spatial-scene-manifest'||!Array.isArray(manifest.models))throw Error('场景配置格式无效');root=new THREE.Group();root.name=manifest.name||'Floor';for(let i=0;i<manifest.models.length;i++){const definition=manifest.models[i],url=new URL(definition.url,manifestUrl).href;setProgress(i/manifest.models.length*85,`加载模型 ${i+1} / ${manifest.models.length}`);const gltf=await loader.loadAsync(url,event=>{const ratio=event.total?event.loaded/event.total:.4;setProgress((i+ratio)/manifest.models.length*85,`已读取 ${(event.loaded/1048576).toFixed(1)} MB`)});applyTransform(gltf.scene,definition);root.add(gltf.scene)}if(params.get('ceiling')!=='1')root.traverse(o=>{if(o.name==='Ceilings')o.visible=false});let saved;root.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}if(o.userData.viewerOptimization&&!saved)saved=o.userData.viewerOptimization});scene.add(root);root.updateMatrixWorld(true);bounds=new THREE.Box3().setFromObject(root);const settings=saved?.settings||{};renderer.toneMappingExposure=Number.isFinite(settings.exposure)?settings.exposure:.9;scene.environmentIntensity=Number.isFinite(settings.environment)?settings.environment:.55;hemi.intensity=Number.isFinite(settings.ambient)?settings.ambient:.65;sun.intensity=Number.isFinite(settings.sun)?settings.sun:1.8;sun.color.set(/^#[0-9a-f]{6}$/i.test(settings.lightColor||'')?settings.lightColor:'#fff5e6');await applyBackground(settings);fit(params.get('view')==='top'?'top':'perspective');setProgress(100,'模型加载完成');$('status').textContent=manifest.name||'模型已加载';document.title=manifest.name||document.title;setTimeout(()=>$('loading').hidden=true,180)}catch(error){console.error(error);$('loading').classList.add('error');$('loading').querySelector('strong').textContent='模型加载失败';$('loadingText').textContent=error.message;$('status').textContent='加载失败'}}
document.addEventListener('keydown',async event=>{const key=event.key.toLowerCase();if(key==='r')fit(currentView);if(key==='1')fit('perspective');if(key==='2')fit('top');if(key==='f'){if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}});
const rooms=createRooms({scene,camera,controls,renderer,showRoomLabels:false,getModel:()=>root,emit:(event,payload)=>bridge.emit(event,payload)});
let ready=false,selectedBox=null,down=null;
let objectIds=new Map(),selectedObject=null;
const config=getRuntimeConfig();
const bridge=createHostBridge({config,getState:()=>({ready,rooms:rooms.list(),selected:objectPayload(selectedObject)}),onCommand:async(command,payload)=>{if(!ready)throw Error('场景尚未加载完成');switch(command){case 'get-rooms':return rooms.list();case 'focus-room':return rooms.focus(payload.roomId,payload);case 'select-object':return selectById(payload);case 'reset-view':selectObject(null);rooms.reset();return {reset:true};case 'reload':location.reload();return {reloading:true};default:throw Error('未知命令：'+command)}}});
function clearSelected(){if(selectedBox){scene.remove(selectedBox);selectedBox.geometry.dispose();selectedBox.material.dispose();selectedBox=null}}
function objectPayload(object){
 if(!object)return null;
 const data=object.userData;
 return {id:data.business_id||data.source_id||object.name,uniqueId:data.viewerObjectId,name:data.business_name||object.name,roomId:data.room_id||null};
}
function selectObject(object){
 clearSelected();selectedObject=object;
 if(object){selectedBox=new THREE.BoxHelper(object,0x27bdb1);scene.add(selectedBox)}
 const payload=objectPayload(object);
 bridge.emit('selection-changed',payload);
 return payload;
}
function selectById(payload){
 const key=String(payload.uniqueId??payload.id??'');
 const object=objectIds.get(key);
 if(!object)throw Error('未找到对象唯一 ID：'+key);
 for(let node=object;node;node=node.parent)if(!node.visible)throw Error('目标对象当前已隐藏');
 if(payload.focus!==false)rooms.focusBox(new THREE.Box3().setFromObject(object));
 return selectObject(object);
}
function pickObject(event){const rect=renderer.domElement.getBoundingClientRect(),ray=new THREE.Raycaster();ray.setFromCamera(new THREE.Vector2((event.clientX-rect.left)/rect.width*2-1,-(event.clientY-rect.top)/rect.height*2+1),camera);const hit=root&&ray.intersectObject(root,true).find(h=>{for(let p=h.object;p;p=p.parent)if(!p.visible)return false;return h.object.isMesh});if(!hit)return null;for(let p=hit.object;p&&p!==root;p=p.parent)if(p.userData.business_id||['Content','Door'].includes(p.userData.source_type))return p;return hit.object}
renderer.domElement.addEventListener('pointerdown',e=>down={x:e.clientX,y:e.clientY});
renderer.domElement.addEventListener('pointerup',e=>{if(e.button!==0||!down||Math.hypot(e.clientX-down.x,e.clientY-down.y)>5)return;selectObject(pickObject(e))});
renderer.domElement.addEventListener('click',e=>rooms.selectAt(e));
renderer.domElement.addEventListener('dblclick',e=>{const object=pickObject(e);if(object)rooms.focusBox(new THREE.Box3().setFromObject(object))});
openScene().then(()=>{if(!root||!bounds)return;objectIds=indexObjectIds(root);rooms.load();ready=true;bridge.emit('ready',{protocol:bridge.protocol,rooms:rooms.list()});if(config.roomId){try{rooms.focus(config.roomId)}catch(error){bridge.emit('error',{message:error.message})}}});
