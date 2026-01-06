import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { gsap } from 'gsap'

const ThreeJSText = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<THREE.Scene | null>(null)
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null)
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null)
  const textMeshRef = useRef<THREE.Group | null>(null)
  const animationFrameRef = useRef<number>()

  useEffect(() => {
    if (!containerRef.current) return

    const container = containerRef.current

    // Scene setup
    const scene = new THREE.Scene()
    sceneRef.current = scene

    const camera = new THREE.PerspectiveCamera(
      75,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    )
    camera.position.z = 5
    cameraRef.current = camera

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setSize(container.clientWidth, container.clientHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)
    rendererRef.current = renderer

    // Create 3D text using canvas texture
    const canvas = document.createElement('canvas')
    canvas.width = 1024
    canvas.height = 256
    const context = canvas.getContext('2d')
    if (context) {
      context.fillStyle = '#1be6ff'
      context.font = 'bold 120px Orbitron, monospace'
      context.textAlign = 'center'
      context.textBaseline = 'middle'
      context.fillText('JAZARI SOLUTION', canvas.width / 2, canvas.height / 2)
    }

    const texture = new THREE.CanvasTexture(canvas)
    texture.needsUpdate = true

    const group = new THREE.Group()

    // Main text plane
    const textGeometry = new THREE.PlaneGeometry(6, 1.5)
    const textMaterial = new THREE.MeshPhysicalMaterial({
      map: texture,
      transparent: true,
      emissive: 0x1be6ff,
      emissiveIntensity: 0.5,
      roughness: 0.1,
      metalness: 0.8,
      clearcoat: 1,
      clearcoatRoughness: 0.1
    })

    const textPlane = new THREE.Mesh(textGeometry, textMaterial)
    group.add(textPlane)

    // Glowing outline
    const outlineGeometry = new THREE.PlaneGeometry(6.2, 1.7)
    const outlineMaterial = new THREE.MeshBasicMaterial({
      color: 0x1be6ff,
      transparent: true,
      opacity: 0.2,
      side: THREE.DoubleSide
    })
    const outline = new THREE.Mesh(outlineGeometry, outlineMaterial)
    outline.position.z = -0.05
    group.add(outline)

    // Depth layers
    for (let i = 1; i <= 3; i++) {
      const depthPlane = new THREE.Mesh(
        new THREE.PlaneGeometry(6 - i * 0.1, 1.5 - i * 0.1),
        new THREE.MeshBasicMaterial({
          color: 0x1be6ff,
          transparent: true,
          opacity: 0.1 - i * 0.02,
          side: THREE.DoubleSide
        })
      )
      depthPlane.position.z = -i * 0.1
      group.add(depthPlane)
    }

    // Rotating glow rings
    for (let i = 0; i < 2; i++) {
      const ringGeometry = new THREE.TorusGeometry(1.2 + i * 0.4, 0.03, 8, 50)
      const ringMaterial = new THREE.MeshBasicMaterial({
        color: 0x1be6ff,
        transparent: true,
        opacity: 0.3 - i * 0.1
      })
      const ring = new THREE.Mesh(ringGeometry, ringMaterial)
      ring.rotation.x = Math.PI / 2
      ring.position.z = -0.5 - i * 0.2
      ring.position.y = -0.3
      group.add(ring)
    }

    // Particle glow
    const particleCount = 50
    const particleGeometry = new THREE.BufferGeometry()
    const particlePositions = new Float32Array(particleCount * 3)

    for (let i = 0; i < particleCount * 3; i += 3) {
      const angle = (i / 3) * (Math.PI * 2 / particleCount)
      const radius = 1.5
      particlePositions[i] = Math.cos(angle) * radius
      particlePositions[i + 1] = Math.sin(angle) * radius * 0.3
      particlePositions[i + 2] = (Math.random() - 0.5) * 0.5
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3))
    const particleMaterial = new THREE.PointsMaterial({
      color: 0x1be6ff,
      size: 0.05,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending
    })
    const particles = new THREE.Points(particleGeometry, particleMaterial)
    group.add(particles)

    scene.add(group)
    textMeshRef.current = group

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x1be6ff, 0.5)
    scene.add(ambientLight)

    const pointLight1 = new THREE.PointLight(0x1be6ff, 1, 100)
    pointLight1.position.set(5, 5, 5)
    scene.add(pointLight1)

    const pointLight2 = new THREE.PointLight(0x1be6ff, 0.5, 100)
    pointLight2.position.set(-5, -5, 5)
    scene.add(pointLight2)

    // Fade in animation
    gsap.to(container, {
      opacity: 1,
      scale: 1,
      duration: 1.5,
      ease: 'power3.out',
      delay: 0.5
    })

    // Animation loop
    const animate = () => {
      animationFrameRef.current = requestAnimationFrame(animate)

      if (textMeshRef.current) {
        textMeshRef.current.rotation.y += 0.005
        textMeshRef.current.rotation.x = Math.sin(Date.now() * 0.0005) * 0.05

        textMeshRef.current.children.forEach((child, index) => {
          if (child instanceof THREE.Mesh) {
            if (child.geometry instanceof THREE.TorusGeometry) {
              child.rotation.z += 0.01
              const material = child.material as THREE.MeshBasicMaterial
              if (material.opacity !== undefined) {
                material.opacity = 0.3 + Math.sin(Date.now() * 0.002 + index) * 0.2
              }
            }
            if (child instanceof THREE.Points) {
              child.rotation.y += 0.002
            }
          }
        })
      }

      if (rendererRef.current && sceneRef.current && cameraRef.current) {
        rendererRef.current.render(sceneRef.current, cameraRef.current)
      }
    }
    animate()

    // Handle resize
    const handleResize = () => {
      if (!container || !cameraRef.current || !rendererRef.current) return
      cameraRef.current.aspect = container.clientWidth / container.clientHeight
      cameraRef.current.updateProjectionMatrix()
      rendererRef.current.setSize(container.clientWidth, container.clientHeight)
    }
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
      if (rendererRef.current && container.contains(rendererRef.current.domElement)) {
        container.removeChild(rendererRef.current.domElement)
      }
      rendererRef.current?.dispose()
    }
  }, [])

  return <div ref={containerRef} className="w-full h-full opacity-0 scale-90" />
}

export default ThreeJSText

