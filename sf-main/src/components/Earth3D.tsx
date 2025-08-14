
import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { useIsMobile } from '@/hooks/use-mobile';

interface DisasterHotspot {
  lat: number;
  lng: number;
  type: string;
}

interface Earth3DProps {
  hotspots?: DisasterHotspot[];
}

const Earth3D: React.FC<Earth3DProps> = ({ hotspots = [] }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isWebGLAvailable, setIsWebGLAvailable] = useState(true);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const earthRef = useRef<THREE.Mesh | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const frameIdRef = useRef<number | null>(null);
  const isMobile = useIsMobile();

  // Check if WebGL is available
  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      setIsWebGLAvailable(!!gl);
    } catch (e) {
      setIsWebGLAvailable(false);
      console.error('WebGL not supported');
    }
  }, []);

  // Convert latitude and longitude to 3D coordinates
  const latLngToVector3 = (lat: number, lng: number, radius: number): THREE.Vector3 => {
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lng + 180) * (Math.PI / 180);
    const x = -radius * Math.sin(phi) * Math.cos(theta);
    const z = radius * Math.sin(phi) * Math.sin(theta);
    const y = radius * Math.cos(phi);
    return new THREE.Vector3(x, y, z);
  };

  // Initial setup
  useEffect(() => {
    if (!isWebGLAvailable || !containerRef.current) return;

    // Setup scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Setup camera - adjust for mobile
    const camera = new THREE.PerspectiveCamera(
      45,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.z = isMobile ? 8 : 6; // Move camera back on mobile
    cameraRef.current = camera;

    // Setup renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Create earth - adjust size for mobile
    const earthGeometry = new THREE.SphereGeometry(isMobile ? 1.8 : 2, 64, 64);
    
    // Earth texture
    const textureLoader = new THREE.TextureLoader();
    const earthTexture = textureLoader.load('/earth-texture.jpg', undefined, undefined, (err) => {
      // Fallback if texture fails to load
      console.error('Error loading texture:', err);
      if (earthRef.current) {
        const material = new THREE.MeshBasicMaterial({ color: 0x14213D });
        earthRef.current.material = material;
      }
    });
    
    const earthMaterial = new THREE.MeshPhongMaterial({ 
      color: 0x14213D, // Use a base color in case texture doesn't load
      bumpScale: 0.05,
      specular: new THREE.Color('grey')
    });
    
    const earth = new THREE.Mesh(earthGeometry, earthMaterial);
    earthRef.current = earth;
    scene.add(earth);

    // Try to set texture if it loads
    textureLoader.load('/earth-texture.jpg', (texture) => {
      if (earthRef.current) {
        const material = new THREE.MeshPhongMaterial({ 
          map: texture,
          bumpScale: 0.05,
          specular: new THREE.Color('grey')
        });
        earthRef.current.material = material;
      }
    });

    // Add ambient light
    const ambientLight = new THREE.AmbientLight(0x404040, 1);
    scene.add(ambientLight);

    // Add directional light for shadow
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(5, 3, 5);
    scene.add(directionalLight);

    // Add stars background
    const starGeometry = new THREE.BufferGeometry();
    const starCount = 1000;
    const starPositions = new Float32Array(starCount * 3);
    
    for (let i = 0; i < starCount * 3; i += 3) {
      starPositions[i] = (Math.random() - 0.5) * 100;
      starPositions[i + 1] = (Math.random() - 0.5) * 100;
      starPositions[i + 2] = (Math.random() - 0.5) * 100;
    }
    
    starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMaterial = new THREE.PointsMaterial({ color: 0xffffff, size: 0.1 });
    const stars = new THREE.Points(starGeometry, starMaterial);
    scene.add(stars);

    // Add orbit controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.rotateSpeed = 0.5;
    controls.enableZoom = true;
    controls.minDistance = 3;
    controls.maxDistance = 10;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.5;
    controlsRef.current = controls;

    // Animation function
    const animate = () => {
      frameIdRef.current = requestAnimationFrame(animate);
      
      if (controlsRef.current) {
        controlsRef.current.update();
      }
      
      if (rendererRef.current && sceneRef.current && cameraRef.current) {
        rendererRef.current.render(sceneRef.current, cameraRef.current);
      }
    };
    
    animate();

    // Handle window resize
    const handleResize = () => {
      if (containerRef.current && cameraRef.current && rendererRef.current) {
        const width = containerRef.current.clientWidth;
        const height = containerRef.current.clientHeight;
        
        cameraRef.current.aspect = width / height;
        cameraRef.current.updateProjectionMatrix();
        
        rendererRef.current.setSize(width, height);
      }
    };
    
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      if (frameIdRef.current !== null) {
        cancelAnimationFrame(frameIdRef.current);
      }
      
      window.removeEventListener('resize', handleResize);
      
      if (rendererRef.current && containerRef.current) {
        containerRef.current.removeChild(rendererRef.current.domElement);
      }
      
      if (controlsRef.current) {
        controlsRef.current.dispose();
      }
    };
  }, [isWebGLAvailable, isMobile]);

  // Add hotspots
  useEffect(() => {
    if (!isWebGLAvailable || !sceneRef.current || !earthRef.current) return;

    // Remove existing hotspots
    sceneRef.current.children.forEach(child => {
      if (child.userData.isHotspot) {
        sceneRef.current?.remove(child);
      }
    });

    // Add new hotspots
    hotspots.forEach(spot => {
      const position = latLngToVector3(spot.lat, spot.lng, isMobile ? 1.85 : 2.05);
      
      // Create hotspot
      const hotspotGeometry = new THREE.SphereGeometry(0.05, 16, 16);
      const hotspotMaterial = new THREE.MeshBasicMaterial({ color: 0xFCA311 });
      const hotspot = new THREE.Mesh(hotspotGeometry, hotspotMaterial);
      
      hotspot.position.copy(position);
      hotspot.userData.isHotspot = true;
      hotspot.userData.type = spot.type;
      
      sceneRef.current?.add(hotspot);

      // Add glow effect
      const glowGeometry = new THREE.SphereGeometry(0.08, 16, 16);
      const glowMaterial = new THREE.MeshBasicMaterial({ 
        color: 0xFCA311, 
        transparent: true,
        opacity: 0.4
      });
      const glow = new THREE.Mesh(glowGeometry, glowMaterial);
      
      glow.position.copy(position);
      glow.userData.isHotspot = true;
      
      sceneRef.current?.add(glow);
    });
  }, [hotspots, isWebGLAvailable, isMobile]);

  // Render fallback SVG map if WebGL is not available
  if (!isWebGLAvailable) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-oxford-blue rounded-lg p-4">
        <div className="text-center">
          <svg className="w-full max-w-md mx-auto" viewBox="0 0 1000 500">
            <path fill="#14213D" stroke="#E5E5E5" strokeWidth="1" d="M730.3,213.4c1.1,17.9-0.9,35.9-5.6,53.3c-3.2,8.3-6.9,16.4-11.2,24.2c-19.3-5.8-39.1-10.1-59.1-12.8 c-15.6-2.4-31.3-3.5-47.1-3.3c1.3-14.3,2.2-28.7,2.8-43.1c0.5-19.9,0.5-39.7-0.2-59.6c-0.8-22.5-2.3-44.9-4.3-67.2 c0.6-0.1,1.1-0.2,1.6-0.3c20-4.6,39.4-11.7,57.8-20.9c23.7,5.6,47.9,10.2,71.6,13.8c-3,26.9-7.2,53.6-12.7,80 c7.3,4.7,14.1,10.2,20.1,16.4c-4.9,6.6-10.3,12.9-16.2,18.8C731.9,213.1,731.1,213.2,730.3,213.4z"/>
            <path fill="#14213D" stroke="#E5E5E5" strokeWidth="1" d="M307.6,225.7c7.8-12.7,16.8-24.7,26.7-35.8c3,0.5,6,1.2,8.9,2.1c3.4,1.1,6.6,2.5,9.7,4.3 c13,7.5,22.8,20,26.3,34.6c10.1-3.8,20.1-7.9,29.7-12.8c-2.1-28.1-5.7-56-11-83.5c-15.5-25.8-32.1-51-49.8-75.3 c-43.7,37.1-81.2,80.3-111.7,128.2c-10.8,17-20.6,34.6-29.6,52.8c25.4-1.1,50.9-2,76.3-2.6c1.9-6,4.5-11.8,8-17.1 C296.5,211.8,306.4,217.5,307.6,225.7z"/>
            <path fill="#14213D" stroke="#E5E5E5" strokeWidth="1" d="M477.4,106.3c-58.9-5.5-117.7-11.3-176.4-17.8c0,0.2,0,0.4,0,0.6c12.3,17.9,23.8,36.3,34.4,55.3 c1.8,0,3.6,0.2,5.3,0.5c4.3,0.8,8.4,2.5,12.1,4.9c7.3,4.8,13,11.8,16.2,19.8c1.1,2.8,2,5.7,2.4,8.7c0.2,1.3,0.3,2.7,0.3,4 c42.2,0,84.3,0.8,126.5,2.5c-0.5-25.1-1.6-50.2-3.4-75.2C487.3,108.1,480,106.9,477.4,106.3z"/>
            <path fill="#14213D" stroke="#E5E5E5" strokeWidth="1" d="M538.6,44.2c-28.4-31.2-53.2-27.5-82.3-8.1c-29.9,19.9-54.9,46.5-73.2,77.6 c52.7,5.4,105.6,8.4,158.7,9.2c1.7-21.3,2.6-42.6,2.6-64"/>
            <path fill="#14213D" stroke="#E5E5E5" strokeWidth="1" d="M560.6,341.3c32.7,19.9,67.2,36.9,103,50.5c19.3,7.3,38.9,13.6,58.8,18.9c11.4-51.7,6.5-73.8-38.1-114.3 c-0.9-0.9-1.9-1.7-3-2.4c-27.9-18.2-63.4,0.3-94.2,9c-6.6,1.9-13.1,3.9-19.5,6.3C564.9,319.9,562.5,330.6,560.6,341.3z"/>
            <path fill="#14213D" stroke="#E5E5E5" strokeWidth="1" d="M421.8,294.8c-5.4,21.5-9.5,43.3-12.2,65.2c-0.8,6.9-1.5,13.9-2,20.8c-0.1,1.2-0.2,2.3-0.3,3.5 c6-0.1,12-0.1,18-0.2c35.5-0.3,71.1-0.2,106.6,0.5c8.5-38.3,21.4-75.4,38.4-110.4c-46-1.6-91.9-1.3-137.8,0.9 C429.2,281.2,425.6,288.1,421.8,294.8z"/>
            <path fill="#14213D" stroke="#E5E5E5" strokeWidth="1" d="M258.2,253.5c-43.2,1.1-86.3,3.1-129.4,5.9c-0.1,1.2-0.2,2.4-0.2,3.6c-0.3,16.8,3.3,33.5,10.3,48.7 c23.3,51.9,40.4,56.5,93.1,76.3c18.7-20.2,40.6-37.5,65-51c18.7-10.3,38.5-18.5,59.1-24.4c1.1-0.3,2.2-0.6,3.3-0.9 c-1.4-11.5-2.7-23-3.9-34.4c-28.3-9.7-58.9-16.8-90.1-20.8C263.2,255.2,260.7,254.4,258.2,253.5z"/>
            <path fill="#14213D" stroke="#E5E5E5" strokeWidth="1" d="M396.5,307c-16.8,3.9-33.1,9.5-48.7,16.7c-22.1,10.2-42.6,23.5-60.6,39.5c-6.6,5.9-12.9,12.2-18.7,18.8 c0.5,0.9,1,1.8,1.5,2.7c26.7,49.4,63.7,91.3,111.1,122.3c10.9-25.7,21.7-51.4,32.2-77.3c1.4-3.4,2.7-6.8,4.1-10.2 c0.3-0.8,0.6-1.7,0.9-2.5c0.8-2.3,1.6-4.6,2.5-6.9c6.2-18.2,11.7-36.6,16.2-55.3c-13.7,0.5-27.4,1.1-41.1,1.9 C396.1,337.8,396.3,322.4,396.5,307z"/>
            <circle cx="680" cy="180" r="8" fill="#FCA311" />
            <circle cx="350" cy="320" r="8" fill="#FCA311" />
            <circle cx="520" cy="250" r="8" fill="#FCA311" />
          </svg>
          <p className="text-platinum mt-4">WebGL is not supported in your browser. Using static map instead.</p>
        </div>
      </div>
    );
  }

  return <div ref={containerRef} className="earth-container w-full h-full" />;
};

export default Earth3D;
