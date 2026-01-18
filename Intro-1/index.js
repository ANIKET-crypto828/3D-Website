import * as THREE from "three";
import gsap from "gsap";


const scene = new THREE.Scene();

const geometry = new THREE.BoxGeometry(2, 2, 2);
const materil = new THREE.MeshBasicMaterial({ color : "red" });

const box = new THREE.Mesh(geometry, materil);
scene.add(box);

const size = {
  width: 700,
  height: 500
};

const camera = new THREE.PerspectiveCamera( 75, size.width / size.height);
camera.position.z = 4;
camera.position.x = 2;

scene.add(camera);

//rendering
const target = document.querySelector(".wbgl");
const renderer = new THREE.WebGLRenderer({ canvas: canvas, });

renderer.setSize(size.width, size.height);

//let time = Date.now();

let clock = new THREE.Clock();

gsap.to(mesh.position);


const tick = () => {
  // const currentTime = Date.now();
  // const delta = currentTime - time;
  // time = currentTime;

  const elapsedTime = clock.getElapsedTime();
  
  camera.position.y = Math.sin(elapsedTime);
  camera.position.x = Math.cos(elapsedTime);
  camera.lookAt(THREE.Mesh.position);

  renderer.render(scene, camera);
  window.requestAnimationFrame(tick);
}
tick();