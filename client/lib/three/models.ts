import * as THREE from "three";
import type { ModelKind } from "@/data/artifacts";

const wood = new THREE.MeshStandardMaterial({ color: 0x8a6a4f, roughness: 0.75 });
const sail = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.9, side: THREE.DoubleSide });
const metal = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.6, roughness: 0.35 });
const emerald = new THREE.MeshStandardMaterial({ color: 0x34d399, roughness: 0.5 });
const blue = new THREE.MeshStandardMaterial({ color: 0x60a5fa, roughness: 0.5 });
const stone = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.95 });

function sailboat() {
  const group = new THREE.Group();

  const hull = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.4, 0.7), wood);
  hull.position.y = -0.3;
  const bow = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.8, 4), wood);
  bow.rotation.z = -Math.PI / 2;
  bow.position.set(1.5, -0.3, 0);

  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.4, 8), wood);
  mast.position.set(-0.1, 1.0, 0);

  const sailShape = new THREE.Shape();
  sailShape.moveTo(0, 0);
  sailShape.lineTo(0, 1.8);
  sailShape.lineTo(1.0, 0.1);
  sailShape.lineTo(0, 0);
  const mainSail = new THREE.Mesh(new THREE.ShapeGeometry(sailShape), sail);
  mainSail.position.set(-0.1, -0.1, 0.02);

  group.add(hull, bow, mast, mainSail);
  return group;
}

function compass() {
  const group = new THREE.Group();

  const disc = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 0.12, 64), metal);
  disc.rotation.x = Math.PI / 2;

  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.02, 0.05, 16, 96), emerald);

  const needleNorth = new THREE.Mesh(new THREE.ConeGeometry(0.12, 1.5, 3), emerald);
  needleNorth.position.y = 0.72;
  const needleSouth = new THREE.Mesh(new THREE.ConeGeometry(0.12, 1.5, 3), blue);
  needleSouth.position.y = -0.72;
  needleSouth.rotation.z = Math.PI;
  needleNorth.position.z = 0.08;
  needleSouth.position.z = 0.08;

  group.add(disc, ring, needleNorth, needleSouth);
  return group;
}

function sextant() {
  const group = new THREE.Group();

  const arc = new THREE.Mesh(new THREE.TorusGeometry(1, 0.05, 12, 64, Math.PI / 2), metal);
  arc.rotation.z = Math.PI / 2;

  const pivot = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 16), emerald);

  const arm = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.06, 0.06), wood);
  arm.position.set(0.5, 0.5, 0);
  arm.rotation.z = -Math.PI / 4;

  const sight = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.9, 12), metal);
  sight.rotation.z = Math.PI / 2;
  sight.position.set(0.2, -0.45, 0);

  group.add(arc, pivot, arm, sight);
  group.position.y = -0.2;
  return group;
}

function marker() {
  const group = new THREE.Group();

  const base = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.25, 1.8), stone);
  base.position.y = -1.2;

  const stele = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.5, 2.2, 4), stone);
  stele.rotation.y = Math.PI / 4;
  stele.position.y = 0.05;

  const band = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.12, 0.9), blue);
  band.position.y = 0.5;
  band.rotation.y = Math.PI / 4;

  group.add(base, stele, band);
  return group;
}

const builders: Record<ModelKind, () => THREE.Group> = {
  sailboat,
  compass,
  sextant,
  marker,
};

export function buildModel(kind: ModelKind) {
  return builders[kind]();
}

export function disposeObject(object: THREE.Object3D) {
  object.traverse((child) => {
    if (child instanceof THREE.Mesh) child.geometry.dispose();
  });
}
