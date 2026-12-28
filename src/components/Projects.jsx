import { useState, useEffect } from 'react'

const projectsData = [
  {
    id: 1,
    title: 'AR Jet Turbine',
    category: 'Augmented Reality',
    subtitle: 'Augmented Reality · Unity Development',
    status: 'COMPLETED',
    image: '/images/jetturbine.png',
    tech: ['Unity', 'AR Foundation', 'ARCore', 'C#'],
    filter: 'ar',
    about: 'An interactive AR visualization app that lets users explore a 3D jet turbine model in real-world space using mobile AR tracking.',
    contributions: [
      'Configured AR Foundation and ARCore plane/surface tracking.',
      'Implemented interactive controls to inspect the 3D turbine model.',
      'Integrated and optimized 3D assets for smooth mobile performance.',
    ],
    link: 'https://github.com/preeth-095/TURBINE_AR',
    demoVideo: 'https://drive.google.com/file/d/16a1ngRyyi6ACAC4rCh72L1lVXziHX7Jh/view?usp=sharing',
  },
  {
    id: 2,
    title: 'VR Room',
    category: 'Virtual Reality',
    subtitle: 'Virtual Reality · Unity Development',
    status: 'COMPLETED',
    image: '/images/vrroom.png',
    tech: ['Unity', 'XR Interaction Toolkit', 'C#'],
    filter: 'vr',
    about: 'An interactive virtual reality room environment created in Unity to demonstrate spatial locomotion, object manipulation, and VR interaction fundamentals.',
    contributions: [
      'Set up VR rig, locomotion, and XR Interaction Toolkit mechanics.',
      'Built interactive grabbable and physics-based objects inside the room.',
      'Designed the interior layout, lighting, and scene setup.',
    ],
    link: 'https://github.com/preeth-095/VRROOMPROJECT',
  },
  {
    id: 3,
    title: 'VR Bow and Arrow Game',
    category: 'Virtual Reality',
    subtitle: 'Virtual Reality · Unity Development',
    status: 'COMPLETED',
    image: '/images/bowandarrowgame.png',
    tech: ['Unity', 'VRIF', 'C#'],
    filter: 'vr',
    about: 'An interactive VR archery game built in Unity using VRIF, featuring physics-based bow drawing, arrow shooting, and target gameplay.',
    contributions: [
      'Configured VRIF hand interactions, grab points, and shooting mechanics.',
      'Implemented arrow physics, bowstring pull response, and target hits.',
      'Assembled the archery range environment and gameplay flow.',
    ],
    link: 'https://github.com/preeth-095/BowAndArrowVRGame',
    demoVideo: 'https://drive.google.com/file/d/1C2DWJhqo4KWEbQI08Vxg23zMAbJ_w8k9/view?usp=sharing',
  },
  {
    id: 4,
    title: 'VR Venipuncture Training',
    category: 'Virtual Reality',
    subtitle: 'Virtual Reality · Unity Development',
    status: 'COMPLETED',
    image: '/images/vrvenipunture.png',
    tech: ['Unity', 'VRIF', 'C#'],
    filter: 'vr',
    about: 'A VR medical training simulation developed in Unity to practice venipuncture procedure steps in a safe, repeatable virtual environment.',
    contributions: [
      'Implemented VRIF tool grabbing and step-by-step procedural interactions.',
      'Built interactive training logic and user guidance in C#.',
      'Integrated clinical scene assets and optimized for VR playback.',
    ],
    link: 'https://github.com/preeth-095/VRVenipunture',
    demoVideo: 'https://drive.google.com/file/d/19XPXpde7klCDdDIsiZr7wEjnlqRpo327/view?usp=sharing',
  },
  {
    id: 5,
    title: 'VR Space Scraper Game',
    category: 'Virtual Reality',
    subtitle: 'Virtual Reality · Unity Development',
    status: 'COMPLETED',
    image: '/images/vrspacescraper.png',
    tech: ['Unity', 'XR Interaction Toolkit', 'C#', 'Shader Graph'],
    filter: 'vr',
    about: 'A stylized VR game set in space combining XR interactions with custom Shader Graph visuals and fast-paced gameplay mechanics.',
    contributions: [
      'Developed core VR gameplay and interaction logic using XR Interaction Toolkit.',
      'Created custom visual shaders with Unity Shader Graph.',
      'Configured scene lighting, spatial layout, and performance tuning.',
    ],
    link: 'https://github.com/preeth-095/VRSpaceScraper',
  },
  {
    id: 6,
    title: 'VR PEC CSE Block',
    category: 'Virtual Reality',
    subtitle: 'Virtual Reality · Architectural Visualization',
    status: 'COMPLETED',
    image: '/images/peccseblock.png',
    tech: ['Blender', 'Unity', 'C#', 'VRIF'],
    filter: 'vr',
    about: 'A virtual reality walkthrough of the Panimalar Engineering College CSE Block, combining detailed Blender modeling with interactive VR exploration.',
    contributions: [
      'Modeled and textured the 3D architectural layout in Blender.',
      'Imported and assembled the environment in Unity with realistic lighting.',
      'Added VRIF locomotion and exploration controls for VR walkthroughs.',
    ],
    demoVideo: 'https://drive.google.com/file/d/1SCmIrP4Zt-3Ip4YlzkkwQLbzH-KuvlA7/view?usp=sharing',
  },
  {
    id: 7,
    title: 'DMC Room PEC',
    category: '3D Modeling',
    subtitle: '3D Modeling · Blender',
    status: 'COMPLETED',
    image: '/images/dmcroom.png',
    tech: ['Blender'],
    filter: '3d-modeling',
    about: 'A detailed 3D interior model of the DMC Room at PEC created in Blender, focused on accurate room proportions, furniture assets, and lighting.',
    contributions: [
      'Modeled the room structure, props, and interior layout in Blender.',
      'Applied materials, textures, and surface shading.',
      'Set up lighting and camera framing for presentation renders.',
    ],
  },
  {
    id: 8,
    title: 'Tea Shop',
    category: '3D Modeling',
    subtitle: '3D Modeling · Blender',
    status: 'COMPLETED',
    image: '/images/tea.jpg',
    tech: ['Blender'],
    filter: '3d-modeling',
    about: 'A stylized 3D tea shop scene modeled in Blender showcasing custom prop design, texturing, and cozy environment composition.',
    contributions: [
      'Modeled the tea shop structure and small environment props in Blender.',
      'Created materials, textures, and color composition.',
      'Configured scene lighting and rendered final showcase visuals.',
    ],
  },
  {
    id: 10,
    title: 'VR Smart Home Automation',
    category: 'Virtual Reality',
    subtitle: 'Virtual Reality · Unity Development',
    status: 'COMPLETED',
    image: '/images/vrhomeautomation.png',
    tech: ['Unity', 'C#', 'VRIF'],
    filter: 'vr',
    about: 'An interactive VR smart home simulation allowing users to control home appliances and room systems virtually inside an immersive 3D environment.',
    contributions: [
      'Built VRIF-based interactive switches, controls, and appliance states.',
      'Scripted smart home automation behavior and UI feedback in C#.',
      'Set up the virtual home scene, lighting, and object interactions.',
    ],
    link: 'https://github.com/preeth-095/HomeAutomationVR',
    demoVideo: 'https://drive.google.com/file/d/1ur0BxJHfI7Kgt3NTf7D5x8jR6niOTa9U/view?usp=sharing',
  },
  {
    id: 11,
    title: 'CuBuild AR',
    category: 'Augmented Reality',
    subtitle: 'Augmented Reality · Unity Development',
    status: 'COMPLETED',
    image: '/images/cubuildar.png',
    tech: ['Unity', 'C#', 'AR Foundation', 'ARCore'],
    filter: 'ar',
    about: 'An augmented reality building and placement experience built with Unity that lets users construct and visualize 3D structures directly in their physical environment.',
    contributions: [
      'Implemented AR plane detection and real-world object placement logic.',
      'Built interactive placement and manipulation controls in C#.',
      'Designed and integrated the AR scene and UI flow.',
    ],
    link: 'https://github.com/preeth-095/CuBuild_AR',
  },
  {
    id: 12,
    title: 'AR Face Filter',
    category: 'Augmented Reality',
    subtitle: 'Augmented Reality · Unity Development',
    status: 'COMPLETED',
    image: '/images/arfacefilter.png',
    tech: ['Unity', 'AR Foundation', 'ARCore', 'C#', 'Visual Scripting'],
    filter: 'ar',
    about: 'A real-time AR face tracking and filter experience developed in Unity using AR Foundation and ARCore facial landmark detection.',
    contributions: [
      'Set up AR face mesh tracking and facial anchor alignment.',
      'Created and attached interactive visual filter elements.',
      'Implemented filter logic using C# and Visual Scripting.',
    ],
    link: 'https://github.com/preeth-095/AR_FOUNDATION',
  },
  {
    id: 13,
    title: 'AR UFO Game',
    category: 'Augmented Reality',
    subtitle: 'Augmented Reality · Unity Development',
    status: 'COMPLETED',
    image: '/images/arufo.png',
    tech: ['Unity', 'AR Foundation', 'ARCore', 'C#', 'Visual Scripting'],
    filter: 'ar',
    about: 'An interactive mobile AR game where players engage with a 3D UFO placed in their real-world surroundings through touch-based gameplay.',
    contributions: [
      'Built AR surface tracking and UFO spawning/movement mechanics.',
      'Implemented gameplay interactions with C# and Visual Scripting.',
      'Integrated visual effects, UI elements, and mobile build optimization.',
    ],
    link: 'https://github.com/preeth-095/UFO_AR',
    demoVideo: 'https://drive.google.com/file/d/1e9GDWnp5zYmF9fU6bl89kBdjw4Z45GGa/view?usp=sharing',
  },
  {
    id: 14,
    title: 'Doomed Campus',
    category: 'Game Development',
    subtitle: 'Game Development · Unity',
    status: 'ON GOING',
    image: '/images/doomedcampus.jpg',
    tech: ['Unity', 'C#', 'Blender', 'AI'],
    filter: 'games',
    about: 'An ongoing horror-themed 3D game built in Unity, centered around an eerie abandoned campus environment, atmospheric tension, and interactive gameplay.',
    contributions: [
      'Gameplay mechanics and core interaction setup.',
      '3D environment modeling and scene integration using Blender.',
      'AI behavior design and implementation for in-game entities.',
    ],
  },
  {
    id: 15,
    title: 'Tamil Chaos',
    category: 'Game Development',
    subtitle: 'Game Development · Unity',
    status: 'ON GOING',
    image: '/images/tamilchaos.jpg',
    tech: ['Unity', 'C#', 'Blender', 'AI'],
    filter: 'games',
    about: 'An ongoing action-focused 3D game developed in Unity, blending original stylized visuals, dynamic gameplay mechanics, and AI-driven encounters.',
    contributions: [
      'Core gameplay systems and player controls in C#.',
      '3D asset creation, environment setup, and scene lighting.',
      'AI system implementation and gameplay tuning.',
    ],
  },
]

const filters = [
  { key: 'all', label: 'All Projects' },
  { key: 'games', label: 'Games' },
  { key: 'vr', label: 'VR' },
  { key: 'ar', label: 'AR' },
  { key: '3d-modeling', label: '3D Modeling' },
]

function getStatusLabel(status) {
  return status === 'COMPLETED' ? 'Completed' : 'Ongoing'
}

function getEmbedUrl(url) {
  // Convert Google Drive share link → embed preview URL
  // e.g. https://drive.google.com/file/d/FILE_ID/view?usp=sharing
  //   → https://drive.google.com/file/d/FILE_ID/preview
  if (!url) return null
  const driveMatch = url.match(/drive\.google\.com\/file\/d\/([^/]+)/)
  if (driveMatch) {
    return `https://drive.google.com/file/d/${driveMatch[1]}/preview`
  }
  return url // regular video URL — use as-is
}

function ProjectDetailModal({ project, onClose, onWatchDemo }) {
  if (!project) return null

  const statusClass = project.status.replace(' ', '').toLowerCase()
  const hasActions = Boolean(project.demoVideo || project.link)

  return (
    <div
      className="project-modal__backdrop"
      onClick={onClose}
      id="project-modal-backdrop"
    >
      <div
        className="project-modal__container"
        onClick={e => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} details`}
      >
        <div className="project-modal__media">
          <img
            src={project.image}
            alt={project.title}
            className="project-modal__image"
          />
          <button
            className="project-modal__close"
            onClick={onClose}
            aria-label="Close project details"
            id="project-modal-close"
          >
            ✕
          </button>
        </div>

        <div className="project-modal__body">
          <div className="project-modal__header">
            <div>
              <h3 className="project-modal__title">{project.title}</h3>
              <p className="project-modal__subtitle">
                {project.subtitle || project.category}
              </p>
            </div>
            <span className={`project-card__status project-card__status--${statusClass}`}>
              {getStatusLabel(project.status)}
            </span>
          </div>

          <div className="project-modal__section">
            <h4 className="project-modal__section-title">About the project</h4>
            <p className="project-modal__text">{project.about}</p>
          </div>

          <div className="project-modal__section">
            <h4 className="project-modal__section-title">Technologies</h4>
            <div className="project-modal__tags">
              {project.tech.map((t, i) => (
                <span className="project-modal__tag" key={i}>{t}</span>
              ))}
            </div>
          </div>

          {project.contributions?.length > 0 && (
            <div className="project-modal__section">
              <h4 className="project-modal__section-title">My contribution</h4>
              <ul className="project-modal__list">
                {project.contributions.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {hasActions && (
            <div className="project-modal__actions">
              {project.demoVideo && (
                <button
                  className="project-modal__btn project-modal__btn--primary"
                  onClick={() => onWatchDemo(project)}
                  id="project-modal-demo-btn"
                >
                  View Demo
                </button>
              )}
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-modal__btn project-modal__btn--secondary"
                  id="project-modal-repo-btn"
                >
                  GitHub Repository
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function VideoModal({ project, onClose }) {
  if (!project) return null

  const embedUrl = getEmbedUrl(project.demoVideo)
  const isDrive = project.demoVideo && project.demoVideo.includes('drive.google.com')

  return (
    <div className="demo-modal__backdrop" onClick={onClose} id="demo-modal-backdrop">
      <div
        className="demo-modal__container"
        onClick={e => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} Demo`}
      >
        {/* Header — always visible */}
        <div className="demo-modal__header">
          <div>
            <span className="demo-modal__label">Demo</span>
            <h3 className="demo-modal__title">{project.title}</h3>
          </div>
          <button
            className="demo-modal__close"
            onClick={onClose}
            aria-label="Close demo"
            id="demo-modal-close"
          >
            ✕
          </button>
        </div>

        {/* Video body */}
        <div className="demo-modal__body">
          {embedUrl && isDrive ? (
            <div className="demo-modal__iframe-wrapper">
              {/* Floating close button on top of video */}
              <button
                className="demo-modal__float-close"
                onClick={onClose}
                aria-label="Close demo"
              >
                ✕
              </button>
              <iframe
                className="demo-modal__iframe"
                src={embedUrl}
                width="100%"
                height="100%"
                allow="autoplay; fullscreen"
                allowFullScreen
                title={`${project.title} Demo`}
              />
            </div>
          ) : embedUrl ? (
            <div className="demo-modal__iframe-wrapper">
              <button
                className="demo-modal__float-close"
                onClick={onClose}
                aria-label="Close demo"
              >
                ✕
              </button>
              <video
                className="demo-modal__iframe"
                src={embedUrl}
                controls
                autoPlay
                playsInline
              />
            </div>
          ) : (
            <div className="demo-modal__placeholder">
              <span className="demo-modal__placeholder-icon">🎬</span>
              <p>Demo video coming soon</p>
            </div>
          )}
        </div>

        {isDrive && project.demoVideo && (
          <div className="demo-modal__footer">
            <a
              href={project.demoVideo}
              target="_blank"
              rel="noopener noreferrer"
              className="demo-modal__external-link"
              id="demo-modal-external-link"
            >
              Open in Google Drive ↗
            </a>
          </div>
        )}
      </div>
    </div>
  )
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedProject, setSelectedProject] = useState(null)
  const [demoProject, setDemoProject] = useState(null)

  useEffect(() => {
    const isModalOpen = Boolean(selectedProject || demoProject)
    if (!isModalOpen) return

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (demoProject) {
          setDemoProject(null)
        } else if (selectedProject) {
          setSelectedProject(null)
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedProject, demoProject])

  const filteredProjects = activeFilter === 'all'
    ? projectsData
    : projectsData.filter(p => p.filter === activeFilter)

  const sortedProjects = [...filteredProjects].sort((a, b) => {
    // 1. Sort by domain/category (Games -> AR -> VR -> 3D Modeling)
    const categoryOrder = { 'games': 1, 'ar': 2, 'vr': 3, '3d-modeling': 4 }
    const orderA = categoryOrder[a.filter] || 99
    const orderB = categoryOrder[b.filter] || 99

    if (orderA !== orderB) {
      return orderA - orderB
    }

    // 2. Within the same category, show COMPLETED before ON GOING
    if (a.status !== b.status) {
      return a.status === 'COMPLETED' ? -1 : 1
    }

    return 0
  })

  return (
    <>
      <section className="projects section" id="projects">
        <div className="container">
          <div className="projects__header">
            <div>
              <span className="section-label">Portfolio</span>
              <h2 className="section-title">
                Featured <span className="gradient-text">XR Projects</span>
              </h2>
            </div>

            <div className="projects__filters">
              {filters.map(f => (
                <button
                  key={f.key}
                  className={`projects__filter ${activeFilter === f.key ? 'projects__filter--active' : ''}`}
                  onClick={() => setActiveFilter(f.key)}
                  id={`filter-${f.key}`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="projects__grid">
            {sortedProjects.map(project => (
              <article
                className="project-card"
                key={project.id}
                id={`project-${project.id}`}
                role="button"
                tabIndex={0}
                onClick={() => setSelectedProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setSelectedProject(project)
                  }
                }}
              >
                <div className="project-card__image">
                  <img src={project.image} alt={project.title} />
                </div>

                <div className="project-card__content">
                  <div className="project-card__header">
                    <span className="project-card__category">{project.category}</span>
                    <div className="project-card__badges">
                      {'demoVideo' in project && (
                        <button
                          className="project-card__demo-btn"
                          onClick={(e) => {
                            e.stopPropagation()
                            setDemoProject(project)
                          }}
                          id={`demo-btn-${project.id}`}
                          aria-label={`Watch ${project.title} demo`}
                        >
                          <span className="project-card__demo-icon">▶</span>
                          Demo
                        </button>
                      )}
                      {project.status && (
                        <span className={`project-card__status project-card__status--${project.status.replace(' ', '').toLowerCase()}`}>
                          {project.status}
                        </span>
                      )}
                    </div>
                  </div>
                  <h3 className="project-card__title">{project.title}</h3>
                  <div className="project-card__tech">
                    {project.tech.map((t, i) => (
                      <span className="project-card__tech-tag" key={i}>{t}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {selectedProject && (
        <ProjectDetailModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onWatchDemo={(project) => setDemoProject(project)}
        />
      )}

      {demoProject && (
        <VideoModal
          project={demoProject}
          onClose={() => setDemoProject(null)}
        />
      )}
    </>
  )
}
