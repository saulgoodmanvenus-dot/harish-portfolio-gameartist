import RevealOnScroll from '../components/RevealOnScroll';
import LazyImage from '../components/LazyImage';
import SocialImpactSection from '../components/SocialImpactSection';

export default function About() {
  const skills = [
    {
      title: 'Game Engines',
      description: 'Unity (URP/HDRP, XR Toolkit, Timeline), Unreal Engine 5 (Blueprints, Sequencer, Nanite, Lumen)',
    },
    {
      title: '3D Art Pipeline',
      description: 'Blender, 3ds Max, Substance Painter, Substance Designer, Photoshop, Maya (working knowledge), ZBrush (working knowledge), Retopology, Modular Environments, PBR Workflows',
    },
    {
      title: 'Shaders & Materials',
      description: 'Shader Graph (Unity), HLSL, Amplify Shader Editor, Material Editor (UE5), Substance Designer, Procedural Materials, Texture Atlasing, UV Packing, Texture Baking',
    },
    {
      title: 'Character & Animation',
      description: 'MetaHuman, CC5, Mixamo, Marvelous Designer, Skeletal Animation, Skin Weighting, Facial Animation, Lip-sync',
    },
    {
      title: 'Scripting & Tools',
      description: 'C# (OOP, state machines, gameplay), Python (tooling), ComfyUI (Flux / SD / ControlNet), MCP (Unity · UE5 · Blender), Meshy, Node.js, Custom Pipeline Tools',
    },
    {
      title: 'Optimization & Profiling',
      description: 'Draw Call Reduction, LOD Management, Occlusion Culling, Memory Profiling, GPU Profiling, Performance Budgeting',
    },
  ];

  return (
    <main>
      {/* ===== PAGE HERO ===== */}
      <section
        className="page-hero"
        style={{
          backgroundImage: `url('/autism_vr_demo.jpg')`,
          backgroundPosition: 'center',
          backgroundSize: 'cover',
        }}
      >
        <div className="page-hero-content">
          <p className="breadcrumb">GET TO KNOW ME</p>
          <h1>About</h1>
        </div>
      </section>

      {/* ===== ABOUT CONTENT ===== */}
      <section className="section section-dark about-content-section">
        <div className="container">
          <RevealOnScroll>
            <div className="about-details" style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
              <h2>Harish Kumar</h2>
              <p className="role">3D Game Artist</p>
              <p>
                3D Game Artist with 5 years of hands-on experience shipping game-ready characters, props, and interactive real-time environments in Unity (URP/HDRP) and Unreal Engine 5.
              </p>
              <p>
                Expert in the complete game art pipeline — environment modeling, procedural materials, shader authoring, particle effects, character integration, and cinematic sequencing.
              </p>
              <p>
                Proven track record of optimizing for severely constrained mobile/standalone hardware. Strong C# gameplay scripting and profiling skills; experienced in bridging art and engineering teams to optimize draw calls, memory budgets, and GPU performance.
              </p>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* ===== SKILLS ===== */}
      <section className="section section-alt skills-section">
        <div className="container">
          <RevealOnScroll>
            <h2 className="section-title" style={{ marginBottom: '48px' }}>
              Skills & Expertise
            </h2>
          </RevealOnScroll>
          <div className="skills-grid">
            {skills.map((skill, i) => (
              <RevealOnScroll key={i}>
                <div className="skill-card">
                  <h3>{skill.title}</h3>
                  <p>{skill.description}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ===== EXPERIENCE ===== */}
      <section className="section section-dark">
        <div className="container">
          <RevealOnScroll>
            <h2 className="section-title" style={{ marginBottom: '48px' }}>
              Professional Experience
            </h2>
          </RevealOnScroll>
          <RevealOnScroll>
            <div className="skill-card" style={{ maxWidth: '800px', margin: '0 auto 24px' }}>
              <h3>Quexi Technologies — Lead 3D &amp; Technical Artist</h3>
              <p style={{ color: 'var(--accent-blue)', marginBottom: '12px', fontWeight: 600 }}>
                April 2026 – Present
              </p>
              <p>
                Modeling and texturing game-ready environments and props in Blender and 3ds Max with PBR workflows, procedural materials, and clean UV packing. Building reusable ComfyUI/Flux/ControlNet and MCP workflows for concept, material, and blockout generation before manual retopology, while optimizing standalone Unity URP environments, animated CC4 characters, lighting, LODs, and draw-call budgets.
              </p>
            </div>

            <div className="skill-card" style={{ maxWidth: '800px', margin: '0 auto 24px' }}>
              <h3>Marlion Technologies — Senior 3D Generalist</h3>
              <p style={{ color: 'var(--accent-blue)', marginBottom: '12px', fontWeight: 600 }}>
                April 2023 – March 2026
              </p>
              <p>
                Led the end-to-end multimedia and VR design pipeline for enterprise digital twins and immersive training environments. Designed and deployed real-scale VR car and pedestrian simulations for Denso, and an enterprise 3D onboarding digital twin for Apollo Tyres. Architected URP rendering pipelines and real-time performance optimization for standalone mobile hardware.
              </p>
            </div>
            
            <div className="skill-card" style={{ maxWidth: '800px', margin: '0 auto 24px' }}>
              <h3>Harji Lab Systems — Junior Draftsman & 3D Visualizer</h3>
              <p style={{ color: 'var(--accent-blue)', marginBottom: '12px', fontWeight: 600 }}>
                Nov 2021 – Feb 2023
              </p>
              <p>
                Delivered photorealistic renders, 360-degree product views, and interactive walkthroughs for client design validation. Produced 2D site layouts, elevations, and detailed working drawings.
              </p>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* ===== SOCIAL IMPACT ===== */}
      <SocialImpactSection />
    </main>
  );
}
