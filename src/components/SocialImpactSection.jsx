import RevealOnScroll from './RevealOnScroll';
import LazyImage from './LazyImage';

const activities = [
  {
    id: 'amar-seva',
    title: 'Real-World Playtesting & Accessibility',
    organization: 'Amar Seva Sangam, Ayikudi',
    role: 'Lead UX Testing Facilitator',
    description:
      'Conducted real-world usability and accessibility testing of immersive VR applications with users at Amar Seva Sangam. Facilitated hands-on VR sessions to observe how users navigate spatial environments, gathering critical feedback to inform UX design and accessible control schemes for interactive experiences.',
    impact: [
      'Analyzed player behavior and interaction patterns in real-time VR environments',
      'Gathered critical feedback to optimize accessibility and control schemes for diverse users',
      'Bridged the gap between experimental tech and practical user experience',
    ],
    images: [
      { src: '/social/amar_seva_1.jpg', alt: 'User experiencing interactive VR technology at Amar Seva Sangam' },
      { src: '/social/amar_seva_2.jpg', alt: 'Harish explaining interaction mechanics to staff and users at Amar Seva Sangam' },
    ],
    accent: 'rgba(99, 179, 237, 0.6)',
  },
  {
    id: 'marlion',
    title: 'Art Pipeline Mentorship & Team Leadership',
    organization: 'Marlion Technologies',
    role: 'Lead Technical Artist & Mentor',
    description:
      'Led a cross-functional team of 3D artists and developers, mentoring junior members in game art pipelines, shader authoring, and performance optimization. Championed a culture of knowledge-sharing by conducting internal workshops on Unity best practices, draw-call reduction, and asset creation.',
    impact: [
      'Mentored 5+ junior artists and developers in end-to-end 3D production pipelines',
      'Established standardized documentation for art onboarding and version control',
      'Directed internal reviews and optimization passes for high-fidelity interactive projects',
    ],
    images: [
      { src: '/social/marlion_mentorship.jpg', alt: 'Harish leading an optimization workshop and mentoring team at Marlion Technologies' },
    ],
    accent: 'rgba(183, 148, 244, 0.6)',
  },
  {
    id: 'tce-outreach',
    title: 'Game Tech Evangelism & Knowledge Transfer',
    organization: 'TCE Madurai | Kamaraj College of Engg | GCE Tirunelveli',
    role: 'Guest Speaker & Workshop Facilitator',
    description:
      'Conducted technical deep-dive workshops on real-time rendering and game engines across multiple engineering institutions. Exposed hundreds of students to the practical applications of Unity, Unreal Engine 5, and real-time 3D pipelines through live demonstrations and interactive case studies.',
    impact: [
      'Delivered hands-on game engine demos to hundreds of engineering students',
      'Introduced students to real-time rendering pipelines, shader graphs, and technical art concepts',
      'Sparked interest in technical art — multiple students initiated real-time 3D final year projects',
    ],
    images: [
      { src: '/social/tce_workshop_1.jpg', alt: 'Students experiencing real-time interactive demo at TCE workshop conducted by Harish' },
      { src: '/social/tce_workshop_2.jpg', alt: 'Harish conducting real-time technology workshop at Thiagarajar College of Engineering' },
    ],
    accent: 'rgba(129, 230, 217, 0.6)',
  },
];

export default function SocialImpactSection() {
  return (
    <section className="section section-alt social-impact-section" id="social-impact">
      <div className="container">
        <RevealOnScroll>
          <div className="social-impact-header">
            <span className="social-impact-label">Beyond the Code</span>
            <h2 className="section-title" style={{ marginBottom: '12px' }}>
              Real-World Playtesting & Mentorship
            </h2>
            <p className="social-impact-subtitle">
              Applying game design principles and real-time technology to solve real-world problems and mentor the next generation of developers.
            </p>
          </div>
        </RevealOnScroll>

        <div className="social-impact-activities">
          {activities.map((activity, index) => (
            <RevealOnScroll key={activity.id}>
              <div
                className={`social-impact-card ${index % 2 !== 0 ? 'reversed' : ''}`}
              >
                {/* Image Side */}
                <div className="social-impact-media">
                  {activity.images.length === 1 ? (
                    <div className="social-impact-single-image">
                      <LazyImage
                        src={activity.images[0].src}
                        alt={activity.images[0].alt}
                        aspectRatio="16/10"
                        style={{ borderRadius: '12px' }}
                      />
                    </div>
                  ) : (
                    <div className="social-impact-gallery">
                      {activity.images.map((img, i) => (
                        <LazyImage
                          key={i}
                          src={img.src}
                          alt={img.alt}
                          aspectRatio="4/3"
                          style={{ borderRadius: '10px' }}
                        />
                      ))}
                    </div>
                  )}
                </div>

                {/* Text Side */}
                <div className="social-impact-info">
                  <div className="social-impact-info-inner">
                    <span
                      className="social-impact-role-badge"
                      style={{ borderColor: activity.accent }}
                    >
                      {activity.role}
                    </span>
                    <h3>{activity.title}</h3>
                    <p className="social-impact-org">{activity.organization}</p>
                    <p className="social-impact-desc">{activity.description}</p>
                    <div className="social-impact-highlights">
                      <h4>Key Impact</h4>
                      <ul>
                        {activity.impact.map((point, i) => (
                          <li key={i}>
                            <span className="impact-bullet" style={{ background: activity.accent }} />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
