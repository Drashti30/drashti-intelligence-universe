"use client";

import {
  useEffect,
  useRef,
} from "react";

import * as THREE from "three";

import { OrbitControls } from "three/addons/controls/OrbitControls.js";

import {
  identity,
  type DisciplineId,
} from "@/config/identity";


/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Immersive Three-Dimensional Intelligence Engine
   Version: 1.0

   Real WebGL geometry.
   Interactive camera navigation.
   Adaptive rendering.
   Accessible interaction.
   Resource lifecycle management.
   ========================================================= */


/* =========================================================
   01 — SCENE TYPES
   ========================================================= */

export type UniverseAction =
  | "reset"
  | "zoom-in"
  | "zoom-out"
  | "rotate-left"
  | "rotate-right";


export type UniverseCommand = {

  action: UniverseAction;

  sequence: number;

};


type UniverseSceneProps = {

  selectedId: DisciplineId | null;

  rotating: boolean;

  command: UniverseCommand;

  onSelect: (id: DisciplineId) => void;

  onReady: () => void;

  onError: () => void;

};


type DisciplineNode = {

  id: DisciplineId;

  mesh: THREE.Mesh<
    THREE.SphereGeometry,
    THREE.MeshStandardMaterial
  >;

  halo: THREE.Mesh<
    THREE.SphereGeometry,
    THREE.MeshBasicMaterial
  >;

  baseColor: THREE.Color;

};


type SceneController = {

  select: (id: DisciplineId | null) => void;

  setRotation: (enabled: boolean) => void;

  execute: (action: UniverseAction) => void;

};


/* =========================================================
   02 — SPATIAL DESIGN CONFIGURATION
   ========================================================= */

const disciplineColors = [

  "#D1AE73",

  "#729CE2",

  "#64BA91",

  "#65B8B0",

  "#B29ADD",

  "#899BD5",

  "#D4BB83",

  "#DE9588",

] as const;


const CAMERA_POSITION =
  new THREE.Vector3(0, 3.5, 10.5);


const ORBIT_RADIUS = 3.15;


/* =========================================================
   03 — DETERMINISTIC PARTICLE GENERATOR
   ========================================================= */

function seededRandom(seed: number) {

  let state = seed >>> 0;

  return () => {

    state = (

      Math.imul(1664525, state) +
      1013904223

    ) >>> 0;

    return state / 4294967296;

  };

}


/* =========================================================
   04 — ORBITAL GEOMETRY
   ========================================================= */

function createOrbit(

  radius: number,

  color: THREE.ColorRepresentation,

  opacity: number,

) {

  const points: THREE.Vector3[] = [];

  const segments = 160;

  for (
    let index = 0;
    index < segments;
    index++
  ) {

    const angle =
      index / segments * Math.PI * 2;

    points.push(

      new THREE.Vector3(

        Math.cos(angle) * radius,

        Math.sin(angle) * radius,

        0,

      )

    );

  }

  const geometry =
    new THREE.BufferGeometry()
      .setFromPoints(points);

  const material =
    new THREE.LineBasicMaterial({

      color,

      transparent: true,

      opacity,

      depthWrite: false,

    });

  return new THREE.LineLoop(

    geometry,

    material,

  );

}


/* =========================================================
   05 — STAR FIELD
   ========================================================= */

function createStarField(count: number) {

  const random = seededRandom(42);

  const positions =
    new Float32Array(count * 3);

  for (
    let index = 0;
    index < count;
    index++
  ) {

    const radius =
      5 + random() * 10;

    const theta =
      random() * Math.PI * 2;

    const phi =
      Math.acos(2 * random() - 1);

    positions[index * 3] =

      radius *
      Math.sin(phi) *
      Math.cos(theta);

    positions[index * 3 + 1] =

      radius *
      Math.sin(phi) *
      Math.sin(theta);

    positions[index * 3 + 2] =

      radius *
      Math.cos(phi);

  }

  const geometry =
    new THREE.BufferGeometry();

  geometry.setAttribute(

    "position",

    new THREE.BufferAttribute(
      positions,
      3
    ),

  );

  const material =
    new THREE.PointsMaterial({

      color: "#91A5C8",

      size: 0.025,

      transparent: true,

      opacity: 0.55,

      sizeAttenuation: true,

      depthWrite: false,

    });

  return new THREE.Points(

    geometry,

    material,

  );

}


/* =========================================================
   06 — MAIN SCENE COMPONENT
   ========================================================= */

export default function UniverseScene({

  selectedId,

  rotating,

  command,

  onSelect,

  onReady,

  onError,

}: UniverseSceneProps) {

  const containerRef =
    useRef<HTMLDivElement>(null);

  const controllerRef =
    useRef<SceneController | null>(null);

  const callbacksRef = useRef({

    onSelect,

    onReady,

    onError,

  });


  useEffect(() => {

    callbacksRef.current = {

      onSelect,

      onReady,

      onError,

    };

  }, [onSelect, onReady, onError]);


  /* =======================================================
     SCENE INITIALIZATION
     ======================================================= */

  useEffect(() => {

    const container =
      containerRef.current;

    if (!container) {

      return;

    }

    let renderer: THREE.WebGLRenderer;

    try {

      renderer =
        new THREE.WebGLRenderer({

          antialias: true,

          alpha: true,

          powerPreference:
            "low-power",

        });

    } catch {

      callbacksRef.current.onError();

      return;

    }


    /* =====================================================
       RENDERER CONFIGURATION
       ===================================================== */

    renderer.setPixelRatio(

      Math.min(
        window.devicePixelRatio || 1,
        1.75
      )

    );

    renderer.outputColorSpace =
      THREE.SRGBColorSpace;

    renderer.setClearColor(
      0x000000,
      0
    );

    renderer.domElement.setAttribute(

      "aria-hidden",

      "true",

    );

    container.appendChild(
      renderer.domElement
    );


    /* =====================================================
       SCENE & CAMERA
       ===================================================== */

    const scene =
      new THREE.Scene();

    const camera =
      new THREE.PerspectiveCamera(

        43,

        1,

        0.1,

        100,

      );

    camera.position.copy(
      CAMERA_POSITION
    );

    const controls =
      new OrbitControls(

        camera,

        renderer.domElement,

      );

    controls.enableDamping = true;

    controls.dampingFactor = 0.07;

    controls.enablePan = false;

    controls.enableZoom = true;

    controls.minDistance = 5;

    controls.maxDistance = 19;

    controls.rotateSpeed = 0.6;

    controls.zoomSpeed = 0.75;

    controls.target.set(0, 0, 0);

    controls.update();

    controls.saveState();


    /* =====================================================
       LIGHTING
       ===================================================== */

    const ambientLight =
      new THREE.AmbientLight(

        "#DCE8FF",

        1.7,

      );

    scene.add(ambientLight);

    const mainLight =
      new THREE.DirectionalLight(

        "#FFF2D8",

        3,

      );

    mainLight.position.set(
      5,
      7,
      8
    );

    scene.add(mainLight);

    const accentLight =
      new THREE.PointLight(

        "#7A91E0",

        15,

        20,

      );

    accentLight.position.set(

      -5,

      -2,

      4,

    );

    scene.add(accentLight);


    /* =====================================================
       MAIN INTELLIGENCE GROUP
       ===================================================== */

    const universe =
      new THREE.Group();

    scene.add(universe);


    /* =====================================================
       CENTRAL INTELLIGENCE CORE
       ===================================================== */

    const coreGeometry =
      new THREE.IcosahedronGeometry(

        0.78,

        2,

      );

    const coreMaterial =
      new THREE.MeshStandardMaterial({

        color: "#D1AE73",

        emissive: "#7A4C19",

        emissiveIntensity: 0.22,

        metalness: 0.65,

        roughness: 0.28,

      });

    const core =
      new THREE.Mesh(

        coreGeometry,

        coreMaterial,

      );

    universe.add(core);


    /* Outer wireframe shell */

    const shell =
      new THREE.Mesh(

        new THREE.IcosahedronGeometry(
          1.02,
          1
        ),

        new THREE.MeshBasicMaterial({

          color: "#D1AE73",

          wireframe: true,

          transparent: true,

          opacity: 0.36,

        }),

      );

    universe.add(shell);


    /* =====================================================
       INTERCONNECTED ORBITAL STRUCTURE
       ===================================================== */

    for (
      let index = 0;
      index < 5;
      index++
    ) {

      const orbit =
        createOrbit(

          ORBIT_RADIUS +
            index * 0.055,

          "#D1AE73",

          0.24,

        );

      orbit.rotation.x =

        Math.PI * index / 5;

      orbit.rotation.y =

        Math.PI * index / 7;

      universe.add(orbit);

    }


    /* =====================================================
       PROFESSIONAL DISCIPLINE NODES
       ===================================================== */

    const nodes: DisciplineNode[] = [];

    const connectionPoints:
      THREE.Vector3[] = [];

    const nodeGeometry =
      new THREE.SphereGeometry(

        0.22,

        24,

        18,

      );

    const haloGeometry =
      new THREE.SphereGeometry(

        0.36,

        18,

        12,

      );

    identity.disciplines.forEach(

      (discipline, index) => {

        const angle =

          index /
          identity.disciplines.length *
          Math.PI *
          2;

        const position =
          new THREE.Vector3(

            Math.cos(angle) *
              ORBIT_RADIUS,

            Math.sin(angle) *
              ORBIT_RADIUS * 0.8,

            Math.sin(angle * 2) *
              0.95,

          );

        const color =
          new THREE.Color(

            disciplineColors[index],

          );

        const material =
          new THREE.MeshStandardMaterial({

            color,

            emissive: color,

            emissiveIntensity: 0.3,

            metalness: 0.3,

            roughness: 0.35,

          });

        const mesh =
          new THREE.Mesh(

            nodeGeometry,

            material,

          );

        mesh.position.copy(position);

        mesh.userData.disciplineId =
          discipline.id;

        universe.add(mesh);

        const halo =
          new THREE.Mesh(

            haloGeometry,

            new THREE.MeshBasicMaterial({

              color,

              transparent: true,

              opacity: 0.12,

              depthWrite: false,

            }),

          );

        halo.position.copy(position);

        universe.add(halo);

        nodes.push({

          id: discipline.id,

          mesh,

          halo,

          baseColor: color,

        });


        /* Core-to-node connection */

        connectionPoints.push(

          new THREE.Vector3(0, 0, 0),

          position.clone(),

        );

      }

    );


    /* Neighbor connections */

    nodes.forEach((node, index) => {

      const next =

        nodes[
          (index + 1) %
          nodes.length
        ];

      connectionPoints.push(

        node.mesh.position.clone(),

        next.mesh.position.clone(),

      );

    });

    const connectionGeometry =
      new THREE.BufferGeometry()
        .setFromPoints(
          connectionPoints
        );

    const connectionMaterial =
      new THREE.LineBasicMaterial({

        color: "#8A9EBB",

        transparent: true,

        opacity: 0.32,

        depthWrite: false,

      });

    universe.add(

      new THREE.LineSegments(

        connectionGeometry,

        connectionMaterial,

      )

    );


    /* =====================================================
       BACKGROUND PARTICLES
       ===================================================== */

    const starField =
      createStarField(650);

    scene.add(starField);


    /* =====================================================
       INTERACTION STATE
       ===================================================== */

    let activeNode:
      DisciplineId | null = null;

    let rotationEnabled = false;

    let inViewport = true;

    let disposed = false;

    let contextLost = false;

    let animationFrame = 0;

    let previousTime = 0;

    const motionPreference =
      window.matchMedia(

        "(prefers-reduced-motion: reduce)"

      );


    /* =====================================================
       THEME SYNCHRONIZATION
       ===================================================== */

    function updateTheme() {

      const root =
        document.documentElement;

      const style =
        getComputedStyle(root);

      const accent =
        style
          .getPropertyValue("--accent")
          .trim();

      if (accent) {

        coreMaterial.color.set(accent);

      }

      const foreground =
        style
          .getPropertyValue("--foreground")
          .trim();

      if (foreground) {

        connectionMaterial.color.set(
          foreground
        );

      }

    }

    const themeObserver =
      new MutationObserver(updateTheme);

    themeObserver.observe(

      document.documentElement,

      {

        attributes: true,

        attributeFilter: [

          "class",

          "data-theme",

          "style",

        ],

      },

    );

    updateTheme();


    /* =====================================================
       ADAPTIVE VIEWPORT SIZING
       ===================================================== */

    function resize() {

      if (!container || disposed) {

        return;

      }

      const width =
        Math.max(container.clientWidth, 1);

      const height =
        Math.max(container.clientHeight, 1);

      renderer.setSize(

        width,

        height,

        false,

      );

      camera.aspect =
        width / height;

      camera.fov =

        width / height < 1

          ? 55

          : 43;

      camera.updateProjectionMatrix();

      renderer.render(scene, camera);

    }

    const resizeObserver =
      new ResizeObserver(resize);

    resizeObserver.observe(container);

    resize();


    /* =====================================================
       DISCIPLINE SELECTION
       ===================================================== */

    function selectNode(

      id: DisciplineId | null

    ) {

      activeNode = id;

      nodes.forEach((node) => {

        const selected =
          node.id === id;

        node.mesh.scale.setScalar(

          selected ? 1.5 : 1

        );

        node.halo.scale.setScalar(

          selected ? 1.6 : 1

        );

        node.mesh.material
          .emissiveIntensity =

            selected ? 1.1 : 0.3;

        node.halo.material.opacity =

          selected ? 0.3 : 0.12;

      });

    }


    /* =====================================================
       POINTER RAYCASTING
       ===================================================== */

    const raycaster =
      new THREE.Raycaster();

    const pointer =
      new THREE.Vector2();

    let pointerStartX = 0;

    let pointerStartY = 0;

    function handlePointerDown(

      event: PointerEvent

    ) {

      pointerStartX =
        event.clientX;

      pointerStartY =
        event.clientY;

    }

    function handlePointerUp(

      event: PointerEvent

    ) {

      const movement =
        Math.hypot(

          event.clientX -
            pointerStartX,

          event.clientY -
            pointerStartY,

        );

      if (movement > 7) {

        return;

      }

      const bounds =
        renderer.domElement
          .getBoundingClientRect();

      pointer.x =

        (
          (event.clientX - bounds.left) /
          bounds.width
        ) * 2 - 1;

      pointer.y =

        -(
          (event.clientY - bounds.top) /
          bounds.height
        ) * 2 + 1;

      raycaster.setFromCamera(

        pointer,

        camera,

      );

      const intersections =
        raycaster.intersectObjects(

          nodes.map(
            (node) => node.mesh
          ),

          false,

        );

      const hit =
        intersections[0]?.object;

      if (!hit) {

        return;

      }

      const id =
        hit.userData
          .disciplineId as DisciplineId;

      selectNode(id);

      callbacksRef.current.onSelect(id);

    }

    renderer.domElement.addEventListener(

      "pointerdown",

      handlePointerDown,

    );

    renderer.domElement.addEventListener(

      "pointerup",

      handlePointerUp,

    );


    /* =====================================================
       ACCESSIBLE CAMERA COMMANDS
       ===================================================== */

    function executeCommand(

      action: UniverseAction

    ) {

      if (action === "reset") {

        controls.reset();

        universe.rotation.set(

          0,

          0,

          0,

        );

      }

      if (

        action === "zoom-in" ||

        action === "zoom-out"

      ) {

        const offset =
          camera.position.clone()
            .sub(controls.target);

        const factor =

          action === "zoom-in"

            ? 0.82

            : 1.22;

        const distance =
          THREE.MathUtils.clamp(

            offset.length() * factor,

            controls.minDistance,

            controls.maxDistance,

          );

        offset.setLength(distance);

        camera.position.copy(

          controls.target.clone()
            .add(offset)

        );

      }

      if (

        action === "rotate-left" ||

        action === "rotate-right"

      ) {

        universe.rotation.y +=

          action === "rotate-left"

            ? -Math.PI / 8

            : Math.PI / 8;

      }

      controls.update();

      renderer.render(

        scene,

        camera,

      );

    }

    controllerRef.current = {

      select: selectNode,

      setRotation: (enabled) => {

        rotationEnabled = enabled;

      },

      execute: executeCommand,

    };


    /* =====================================================
       RENDERING VISIBILITY MANAGEMENT
       ===================================================== */

    const visibilityObserver =
      new IntersectionObserver(

        ([entry]) => {

          inViewport =
            entry.isIntersecting;

        },

        {

          threshold: 0.01,

        },

      );

    visibilityObserver.observe(

      container

    );


    /* =====================================================
       WEBGL CONTEXT FAILURE
       ===================================================== */

    function handleContextLost(

      event: Event

    ) {

      event.preventDefault();

      contextLost = true;

      callbacksRef.current.onError();

    }

    renderer.domElement.addEventListener(

      "webglcontextlost",

      handleContextLost,

    );


    /* =====================================================
       ANIMATION LOOP
       ===================================================== */

    function animate(time: number) {

      if (disposed || contextLost) {

        return;

      }

      animationFrame =
        requestAnimationFrame(animate);

      const delta = previousTime

        ? Math.min(
            (time - previousTime) /
              1000,
            0.05
          )

        : 0;

      previousTime = time;

      if (

        !inViewport ||

        document.hidden

      ) {

        return;

      }

      if (

        rotationEnabled &&

        !motionPreference.matches

      ) {

        universe.rotation.y +=
          delta * 0.16;

        universe.rotation.x =
          Math.sin(time * 0.0002) *
          0.12;

        core.rotation.y +=
          delta * 0.2;

        shell.rotation.z -=
          delta * 0.1;

        starField.rotation.y +=
          delta * 0.015;

        nodes.forEach((node) => {

          if (
            node.id !== activeNode
          ) {

            return;

          }

          const pulse =

            1.6 +

            Math.sin(time * 0.003) *
              0.12;

          node.halo.scale.setScalar(

            pulse

          );

        });

      }

      controls.update();

      renderer.render(

        scene,

        camera,

      );

    }

    animationFrame =
      requestAnimationFrame(animate);

    callbacksRef.current.onReady();


    /* =====================================================
       COMPLETE RESOURCE CLEANUP
       ===================================================== */

    return () => {

      disposed = true;

      controllerRef.current = null;

      cancelAnimationFrame(

        animationFrame

      );

      resizeObserver.disconnect();

      visibilityObserver.disconnect();

      themeObserver.disconnect();

      controls.dispose();

      renderer.domElement.removeEventListener(

        "pointerdown",

        handlePointerDown,

      );

      renderer.domElement.removeEventListener(

        "pointerup",

        handlePointerUp,

      );

      renderer.domElement.removeEventListener(

        "webglcontextlost",

        handleContextLost,

      );

      const geometries =
        new Set<THREE.BufferGeometry>();

      const materials =
        new Set<THREE.Material>();

      scene.traverse((object) => {

        if (

          object instanceof THREE.Mesh ||

          object instanceof THREE.Line ||

          object instanceof THREE.Points

        ) {

          geometries.add(

            object.geometry

          );

          if (

            Array.isArray(object.material)

          ) {

            object.material.forEach(

              (material: THREE.Material) =>

                materials.add(material)

            );

          } else {

            materials.add(

              object.material

            );

          }

        }

      });

      geometries.forEach(

        (geometry) => geometry.dispose()

      );

      materials.forEach(

        (material) => material.dispose()

      );

      renderer.dispose();

      renderer.forceContextLoss();

      renderer.domElement.remove();

      scene.clear();

    };

  }, []);


  /* =======================================================
     EXTERNAL CONTROL SYNCHRONIZATION
     ======================================================= */

  useEffect(() => {

    controllerRef.current?.select(

      selectedId

    );

  }, [selectedId]);


  useEffect(() => {

    controllerRef.current?.setRotation(

      rotating

    );

  }, [rotating]);


  useEffect(() => {

    if (command.sequence > 0) {

      controllerRef.current?.execute(

        command.action

      );

    }

  }, [command]);


  /* =======================================================
     CANVAS CONTAINER
     ======================================================= */

  return (

    <div

      ref={containerRef}

      className="dm-universe-canvas"

      aria-hidden="true"

    />

  );

}


/* =========================================================
   END — IMMERSIVE INTELLIGENCE ENGINE V1.0
   ========================================================= */