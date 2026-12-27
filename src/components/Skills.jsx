const skillsData = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M22.1 11.2h-3.4l-3-5.2 2.6-1.5 3.8 6.7zM15 4.6l-2.6-1.5-3 5.2H6L12 18.7l6-10.4h-3.4l-3-5.2zM5.3 11.2H1.9l3.8-6.7 2.6 1.5-3 5.2z" />
      </svg>
    ),
    title: 'Unity Game Development',
    description: 'Building interactive gameplay systems, physics-driven mechanics, and real-time 3D experiences in Unity 6.',
    tags: ['C#', 'Unity 6', 'Game Mechanics', 'Player Controllers', 'Physics', 'Animation', 'UI Systems', 'Scene Management', 'URP'],
  },
  {
    icon: '📱',
    title: 'Augmented Reality Development',
    description: 'Developing marker-based and markerless AR experiences that blend digital content with real-world environments.',
    tags: ['Vuforia Engine', 'AR Foundation', 'ARCore', 'Image Tracking', 'Ground Plane Tracking', 'Mid-Air Tracking', 'Interactive AR'],
  },
  {
    icon: '🥽',
    title: 'Virtual Reality Development',
    description: 'Creating immersive Meta Quest VR applications with intuitive locomotion, ray/direct interactions, and spatial UI.',
    tags: ['XR Interaction Toolkit', 'OpenXR', 'Meta XR SDK', 'VR Locomotion', 'Ray Interaction', 'Direct Interaction', 'Teleportation', 'Meta Quest'],
  },
  {
    icon: '🌐',
    title: 'Extended Reality (XR)',
    description: 'Designing spatial computing solutions, simulations, and real-time architectural visualizations across AR, VR, and MR.',
    tags: ['Spatial Interaction', 'Immersive Environments', 'VR Simulation', 'Architectural Visualization', 'Mixed Reality Concepts'],
  },
  {
    icon: '🧊',
    title: '3D Modeling & Design',
    description: 'Crafting optimized 3D assets, textured environments, and architectural models for real-time XR and game engines.',
    tags: ['Blender', '3D Asset Creation', 'Environment Modeling', 'Texturing', '3D Architecture'],
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    title: 'Programming & Tools',
    description: 'Writing clean scripts and managing version control across game development, AR/VR, and general software workflows.',
    tags: ['C#', 'C', 'Python', 'Visual Studio', 'Git', 'GitHub', 'Vuforia'],
  },
]

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <span className="section-label">Expertise</span>
        <h2 className="section-title">
          Skills & <span className="gradient-text">Technologies</span>
        </h2>

        <div className="skills__grid">
          {skillsData.map((skill, index) => (
            <div
              className="skill-card"
              key={skill.title}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="skill-card__icon">{skill.icon}</div>
              <h3 className="skill-card__title">{skill.title}</h3>
              <p className="skill-card__description">{skill.description}</p>
              <div className="skill-card__tags">
                {skill.tags.map((tag, i) => (
                  <span className="skill-card__tag" key={i}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
