import { Link } from 'react-router-dom';
import RevealOnScroll from '../components/RevealOnScroll';
import ProjectSection from '../components/ProjectSection';
import YouTubeEmbed from '../components/YouTubeEmbed';
import ImageGallery from '../components/ImageGallery';
import LazyImage from '../components/LazyImage';

const WEEBLY_BASE = 'https://harish-portfolio.weebly.com';

export default function Home() {
  return (
    <main>
      {/* ===== HERO ===== */}
      <section
        className="hero"
        style={{
          backgroundImage: `url('/hero-bg.webp')`,
        }}
      >
        <div className="hero-content">
          <h1>HARISH KUMAR</h1>
          <div className="hero-divider"></div>
          <p className="hero-subtitle">3D GAME ARTIST</p>

          <div className="hero-tags">
            <span>CHARACTERS, PROPS &amp; ENVIRONMENTS</span>
            <span>•</span>
            <span>UNITY</span>
            <span>•</span>
            <span>UE5</span>
            <span>•</span>
            <span>SUBSTANCE PAINTER</span>
            <span>•</span>
            <span>SHADER GRAPH</span>
            <span>•</span>
            <span>COMFYUI</span>
          </div>

          <div className="hero-actions">
            <a href="#featured-projects" className="hero-btn-primary">
              View Work
            </a>
            <Link to="/about#social-impact" className="hero-btn-secondary">
              Social Impact
            </Link>
            <Link to="/contact" className="hero-btn-secondary">
              Contact Me
            </Link>
          </div>
        </div>

        <a href="#about-me" className="hero-scroll-indicator" aria-label="Scroll to about me section">
          <span>Scroll</span>
          <div className="scroll-arrow">↓</div>
        </a>
      </section>

      {/* ===== ABOUT ME ===== */}
      <section className="about-me-section" id="about-me">
        <div className="container">
          <RevealOnScroll>
            <h2>ABOUT&nbsp;ME</h2>
            <p className="about-text">
              3D Game Artist with 5 years of hands-on experience shipping game-ready characters, props, and real-time environments in Unity (URP/HDRP) and Unreal Engine 5. Expert in the complete game art pipeline — blockout to final in-engine implementation, PBR texturing, procedural materials, shader authoring, character integration, and cinematic sequencing — with a proven track record of optimizing for constrained mobile and standalone hardware.
            </p>
            <div style={{ display: 'flex', gap: '24px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '32px', textAlign: 'center' }}>
              <div><strong style={{ fontSize: '1.6rem' }}>72+ FPS</strong><br />Standalone Quest 3</div>
              <div><strong style={{ fontSize: '1.6rem' }}>60%</strong><br />Package size reduction</div>
              <div><strong style={{ fontSize: '1.6rem' }}>5 km</strong><br />Real-time city simulation</div>
              <div><strong style={{ fontSize: '1.6rem' }}>2×2 km</strong><br />UE5.6 historical world</div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* ===== PROJECTS HEADER ===== */}
      <section className="section section-dark" id="featured-projects" style={{ paddingBottom: 0 }}>
        <div className="container">
          <RevealOnScroll>
            <h2 className="project-section-title">
              Featured Projects
            </h2>
          </RevealOnScroll>
        </div>
      </section>

      {/* ===== 1. KADAMBAVANAM RESORT & RESTAURANT (WIP) ===== */}
      <ProjectSection
        bgClass="section-alt"
        title="KADAMBAVANAM RESORT &amp; RESTAURANT (WIP)"
        subtitle="Real-World Digital Twin — UE5 · Cesium · CAD Contours · PCG · AI Agents"
        bullets={[
          'Built a geo-referenced Digital Twin of Kadambavanam Resort & Restaurant (Madurai) in Unreal Engine 5, combining real-world Cesium terrain/surrounding Madurai hills with accurate CAD contour data for true site grading.',
          'Engineered modular UE5 Blueprint (BP) cottage and building systems paired with Procedural Content Generation (PCG) for rapid vegetation, tree, and landscape population across the resort campus.',
          'Accelerated white-boxing, blockout layout, and PCG setup using AI Agents + Blender MCP, mixing on-site photography with architectural CAD drawings to build this full campus digital twin.',
          'Designed for real-time walkthroughs, stakeholder site reviews, and architectural visualization — with modular Blueprint and PCG assets structured for rapid iteration and scalable updates.',
        ]}
        image="/kadambavanam/00_hero_aerial_cottages.webp"
        galleryCols={3}
        galleryImages={[
          { thumb: '/kadambavanam/04_topdown_masterplan_thumb.webp', full: '/kadambavanam/04_topdown_masterplan.webp', alt: 'UE5 top-down masterplan view' },
          { thumb: '/kadambavanam/01_cottage_pathway_thumb.webp', full: '/kadambavanam/01_cottage_pathway.webp', alt: 'UE5 modular cottages and pathway' },
          { thumb: '/kadambavanam/02_entrance_signage_thumb.webp', full: '/kadambavanam/02_entrance_signage.webp', alt: 'UE5 Kadambavanam entrance signage' },
          { thumb: '/kadambavanam/05_cad_dwg_thumb.webp', full: '/kadambavanam/05_cad_dwg.webp', alt: 'AutoCAD site layout & contours' },
          { thumb: '/kadambavanam/06_source_contours_sheet_thumb.webp', full: '/kadambavanam/06_source_contours_sheet.webp', alt: 'Elevation & terrain sources' },
          { thumb: '/kadambavanam/07_site_photos_collage_thumb.webp', full: '/kadambavanam/07_site_photos_collage.webp', alt: 'Actual site photography' },
        ]}
      />

      {/* ===== 2. MADURAI 1658 ===== */}
      <ProjectSection
        bgClass="section-dark"
        title="MADURAI 1658 (UE5)"
        subtitle="Game-Ready Environment &amp; Character Pipeline – Unreal Engine 5.6"
        bullets={[
          'Built the 17th-century Madurai Theppakulam in UE5.6 from blockout to final lighting using historical and on-site references.',
          'Modeled modular temple assets in Blender with clean UVs, LODs, Substance Painter PBR materials, and custom foliage/water shaders.',
          'Implemented Blueprints for procedural placement, vertex wind, and ambient fish AI while balancing draw calls and real-time framerates.',
          'Created a game-ready Pandiyan warrior on MetaHuman with armor with ZBrush (working knowledge) support, Marvelous Designer clothing, Substance Painter PBR, and skin weighting.',
        ]}
        image={`${WEEBLY_BASE}/uploads/1/4/8/4/148408434/published/screenshot-2025-10-14-235714.png?1760555097`}
        youtubeId="kIIVA94g4rM"
        galleryImages={[
          {
            thumb: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/img-20251004-130205-881.png`,
            full: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/img-20251004-130205-881_orig.png`,
          },
          {
            thumb: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/photo-2025-10-16-01-02-37.jpg`,
            full: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/photo-2025-10-16-01-02-37_orig.jpg`,
          },
          {
            thumb: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2025-07-23-184017-2.png`,
            full: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2025-07-23-184017-2_orig.png`,
          },
          {
            thumb: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2025-07-23-184109-2.png`,
            full: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2025-07-23-184109-2_orig.png`,
          },
          {
            thumb: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2025-07-23-185009-2.png`,
            full: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2025-07-23-185009-2_orig.png`,
          },
          {
            thumb: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/inshot-20251016-011218842.jpg`,
            full: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/inshot-20251016-011218842_orig.jpg`,
          },
          {
            thumb: '/madurai_references.png',
            full: '/madurai_references.png',
          },
        ]}
      />

      {/* ===== 3. DENSO VEHICLE DRIVING ===== */}
      <ProjectSection
        bgClass="section-alt"
        title="DENSO: VEHICLE DRIVING (5KM OPEN WORLD)"
        subtitle="5 km Open-World Car &amp; Bike Driving — PCVR &amp; Desktop"
        bullets={[
          'Designed and built a 5 km open-world Bangalore street environment from scratch — modular city blocks, storefronts, vehicles, auto-rickshaws, signage, and roadside props.',
          'Authored custom PBR shaders and materials for worn asphalt, road markings, weathered concrete, and regional details across PCVR and desktop targets.',
          'Engineered the full LOD hierarchy, texture atlasing, and draw-call optimization pipeline to keep framerates stable across a dense 5 km world.',
          'Integrated dual hardware controls (steering wheel & custom IoT motorcycle handlebars) and session telemetry alongside full 3D environment ownership.',
        ]}
        image="/denso_bike_2.png"
        youtubeId="7clGrV4JmJ8"
        galleryCols={2}
        galleryImages={[
          {
            thumb: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2025-10-15-120026.png`,
            full: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2025-10-15-120026_orig.png`,
          },
          {
            thumb: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2025-10-15-115938.png`,
            full: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2025-10-15-115938_orig.png`,
          },
          {
            thumb: '/denso_bike_1.png',
            full: '/denso_bike_1.png',
          },
          {
            thumb: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2025-10-15-122053.png`,
            full: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2025-10-15-122053_orig.png`,
          },
        ]}
      />

      {/* ===== 4. AI-TO-3D PRODUCTION PIPELINE (COMFYUI) ===== */}
      <ProjectSection
        bgClass="section-darker"
        title="AI-TO-3D PRODUCTION PIPELINE (COMFYUI)"
        subtitle="Reusable Local Workflow: Single Concept → Game-Ready PBR Assets (Hunyuan3D + Custom Python Nodes)"
        bullets={[
          'Built a 100% offline, reusable 65-node ComfyUI workflow (11 groups, 84 links) replacing cloud tools like Meshy AI and Tripo for NDA-safe, zero-credit studio asset generation on an 8 GB RTX 4060 GPU.',
          'Validated realistic and stylized game targets from clean studio references (Octree 320, 30 paint steps, 1024² normal bake): Bronze Warrior Bust (520K → 35,000 tris, 93.3% cut) and Stylized Treasure Chest (821K → 12,000 tris, 98.5% cut), both watertight and single-component.',
          'Authored custom node packs (Clean3D_Resilient, Clean3D_Template, Clean3D_AssetZip) for raw high-poly archival, linear .cube 3D LUT material presets, and packed glTF metallic-roughness exports.',
          'Benchmarked unmodified AI output transparently alongside an early flash-photo baseline — flagging unstructured decimation triangles, xatlas UVs, and final Blender / Substance Painter / Unity URP polish steps (re-UV, hinged lid pivot, LOD0–LOD2).',
        ]}
        image="/ai_3d_pipeline/master_showcase.webp"
        galleryCols={2}
        galleryImages={[
          { thumb: '/ai_3d_pipeline/bust_complete_thumb.webp', full: '/ai_3d_pipeline/bust_complete.webp' },
          { thumb: '/ai_3d_pipeline/chest_complete_thumb.webp', full: '/ai_3d_pipeline/chest_complete.webp' },
          { thumb: '/ai_3d_pipeline/workflow_graph_clean_thumb.webp', full: '/ai_3d_pipeline/workflow_graph_clean.webp' },
          { thumb: '/ai_3d_pipeline/comfyui_shape_cleanup_thumb.webp', full: '/ai_3d_pipeline/comfyui_shape_cleanup.webp' },
        ]}
      />

      {/* ===== 5. UNITY SHADERS ===== */}
      <ProjectSection
        bgClass="section-dark"
        title="UNITY SHADERS"
        subtitle="Procedural vs Image Textures – Unity Visual Shader"
        bullets={[
          'Built two complete scenes in Unity: one using image textures and the other using a large procedural shader covering concrete, brick, stone, steel, rust, and dust overlays.',
          'Compared visual fidelity while analyzing draw calls, material instancing, and performance suitability for real-time mobile and game targets.',
          'Focused on package size, build size, GPU usage, and exposed shader parameters to achieve scalable visuals with stable runtime framerates.',
          'Recorded package and build sizes: Procedural – 182 MB package | 386 MB build; Image Texture – 461 MB package | 386 MB build.',
        ]}
        image={`${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2025-06-07-163624-4_orig.png`}
        galleryImages={[
          {
            thumb: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/photo-2025-10-17-01-48-37.jpg`,
            full: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/photo-2025-10-17-01-48-37_orig.jpg`,
          },
          {
            thumb: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/photo-2025-10-17-01-48-41.jpg`,
            full: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/photo-2025-10-17-01-48-41_orig.jpg`,
          },
          {
            thumb: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/photo-2025-10-17-01-48-23.jpg`,
            full: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/photo-2025-10-17-01-48-23_orig.jpg`,
          },
        ]}
      />

      {/* ===== 6. AUTISM VR + RESEARCH ===== */}
      <section className="section section-alt project-section">
        <div className="container">
          <RevealOnScroll>
            <div className="project-block">
              <div className="project-info">
                <h3>Autism VR (UmayAssist)</h3>
                <p className="project-subtitle">Standalone VR Environment &amp; Asset Optimization — UmayAssist (Unity URP)</p>
                <ul>
                  <li>Utilized Unity's URP, adaptive light probes, and strict Level of Detail (LOD) budgets to maintain stutter-free performance with dynamic AI crowd behaviors.</li>
                  <li>Scripted custom edge-based JSON telemetry to monitor memory allocation and stabilize framerates under heavy computational loads.</li>
                  <li>Modeled and textured custom 3D assets from scratch—including regional FMCG products and transit interfaces—utilizing strict poly-count optimization, efficient UV packing, and custom materials tailored for standalone VR performance.</li>
                </ul>
              </div>
              <div className="project-image">
                <LazyImage src={`${WEEBLY_BASE}/uploads/1/4/8/4/148408434/published/d.png?1780599927`} alt="Autism VR" />
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll>
            <div className="media-row">
              <div>
                <YouTubeEmbed videoId="l_hPLftcF4k" />
              </div>
              <div>
                <ImageGallery images={[
                  { thumb: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2026-06-04-184708.png`, full: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2026-06-04-184708_orig.png` },
                  { thumb: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2026-06-04-191537.png`, full: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2026-06-04-191537_orig.png` },
                  { thumb: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2026-06-04-184723.png`, full: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2026-06-04-184723_orig.png` },
                  { thumb: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2026-06-04-184737.png`, full: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2026-06-04-184737_orig.png` },
                ]} cols={2} />
              </div>
            </div>
          </RevealOnScroll>

          {/* Research Paper — seamless continuation */}
          <RevealOnScroll>
            <div className="research-container">
              <h3 className="research-section-title">
                Published Research & Telemetry Architecture
              </h3>

              <div className="research-grid">
                {/* Left: Real Live System Demonstration Photograph */}
                <div className="research-image-wrapper">
                  <LazyImage src="/autism_vr_demo.jpg" alt="Live VR Hardware & Telemetry Demonstration" />
                </div>

                {/* Right: Dark Academic Citation Card */}
                <div className="research-card">
                  <div>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '8px', fontWeight: 500 }}>
                      Harish Kumar Senthilkumar (Submitted August 2026)
                    </p>
                    <h4 style={{ color: 'var(--text-white)', fontSize: '1.05rem', lineHeight: 1.4, marginBottom: '8px', fontWeight: 700 }}>
                      "Standalone VR for Behavioral Observation of Neurodivergent Children in Stress-Inducing Civic Environments: A Wizard-of-Oz LAN Architecture with Edge Telemetry"
                    </h4>
                    <p style={{ color: 'var(--accent-blue)', fontWeight: 600, fontSize: '0.85rem', marginBottom: '14px' }}>
                      Under Peer Review — Virtual Reality Journal (Springer Nature) | Zenodo Preprint
                    </p>
                    <p style={{ color: 'var(--text-light)', fontSize: '0.85rem', lineHeight: 1.65, marginBottom: '18px' }}>
                      Conceptualized, designed, built, and authored an independent research paper on standalone VR telemetry. Developed a Wizard-of-Oz (WoZ) LAN architecture for real-time remote scaffolding and edge telemetry logging. Deployed to N=13 pediatric participants; logged 394 discrete interaction events with zero critical failures. Currently undergoing formal peer review at Virtual Reality (Springer Nature).
                    </p>
                  </div>

                  <div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '16px' }}>
                      {['Standalone VR', 'Edge Telemetry', 'LAN Architecture', 'Spatial Audio', 'Neurodivergent Research', 'Wizard-of-Oz'].map(tag => (
                        <span key={tag} style={{
                          padding: '4px 10px', fontSize: '0.7rem', fontWeight: 500,
                          border: '1px solid var(--border-subtle)', borderRadius: '4px', color: 'var(--text-light)', background: 'rgba(255, 255, 255, 0.04)',
                        }}>{tag}</span>
                      ))}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
                      <a href="https://doi.org/10.5281/zenodo.21624128" target="_blank" rel="noopener noreferrer"
                        style={{ color: 'var(--accent-blue)', fontSize: '0.85rem', fontWeight: 600, textDecoration: 'none' }}>
                        DOI: 10.5281/zenodo.21624128 →
                      </a>
                      <img src="https://zenodo.org/badge/DOI/10.5281/zenodo.21624128.svg" alt="Zenodo DOI Badge" style={{ height: '20px' }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* ===== 6. DENSO PEDESTRIAN ===== */}
      <ProjectSection
        bgClass="section-alt2"
        title="DENSO: PEDESTRIAN"
        subtitle="Room-Scale VR Street Crossing (8 Scenes) – Denso"
        bullets={[
          'Sole artist and developer — built 8 real-time street scenes from blockout through final lighting, asset optimization, and standalone Meta Quest deployment.',
          'Modeled and textured modular urban props, road crossings, and environmental assets tuned for strict standalone mobile/Quest frame budgets.',
          'Engineered a true 40-foot room-scale traversal space where players physically walk to cross streets and navigate real-time traffic.',
          'Handled end-to-end C# gameplay scripting and session analytics integration alongside complete 3D production.',
        ]}
        image={`${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2025-10-15-191652_orig.png`}
        youtubeId="Qs8EYUKYsRM"
        galleryCols={2}
        galleryImages={[
          {
            thumb: '/ped_vr/ped_vr_5.png',
            full: '/ped_vr/ped_vr_5.png',
          },
          {
            thumb: '/ped_vr/ped_vr_6.png',
            full: '/ped_vr/ped_vr_6.png',
          },
          {
            thumb: '/ped_vr/ped_vr_3.jpg',
            full: '/ped_vr/ped_vr_3.jpg',
          },
          {
            thumb: '/ped_vr/ped_vr_4.jpg',
            full: '/ped_vr/ped_vr_4.jpg',
          },
        ]}
      />

      {/* ===== 7. WEAPONS, HERO PROPS & UE5 CINEMATICS ===== */}
      <section className="section section-alt project-section">
        <div className="container">
          <RevealOnScroll>
            <div className="project-block">
              <div className="project-info">
                <h3>WEAPONS, HERO PROPS &amp; UE5 CINEMATICS</h3>
                <p className="project-subtitle">Hard-Surface Props, PBR Texturing &amp; Real-Time Sequences</p>
                <ul>
                  <li>3D Weapon &amp; Hero Prop Assets: Modeled futuristic weapons and hard-surface props in Blender with clean topology, UV packing, and realistic PBR materials in Substance Painter.</li>
                  <li>ISRO Launch Recreation (UE5): Built a real-time rocket launch sequence in Unreal Engine 5 with atmospheric sky lighting, VFX, and dynamic camera motion.</li>
                  <li>Woods – Mathikettan Solai (UE5): Crafted a real-time environment showcase featuring character animation, lighting, and immersive environmental storytelling.</li>
                </ul>
              </div>
              <div className="project-image">
                <LazyImage
                  src={`${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2024-12-17-182911.png`}
                  alt="WEAPONS, HERO PROPS & UE5 CINEMATICS"
                />
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll>
            <div className="media-row media-row-3">
              <div>
                <YouTubeEmbed videoId="jPNUL_kHXDM" />
              </div>
              <div>
                <YouTubeEmbed videoId="qtHk8_H44FA" />
              </div>
              <div>
                <YouTubeEmbed videoId="vbzdpo2OK5o" />
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll>
            <div style={{ marginTop: '30px' }}>
              <ImageGallery
                cols={3}
                images={[
                  {
                    thumb: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/3-4.jpg`,
                    full: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/3-4_orig.jpg`,
                  },
                  {
                    thumb: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/1-6.jpg`,
                    full: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/1-6_orig.jpg`,
                  },
                  {
                    thumb: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/5.jpg`,
                    full: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/5_orig.jpg`,
                  },
                ]}
              />
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* ===== 8. AK RACING ===== */}
      <ProjectSection
        bgClass="section-dark"
        title="AK RACING"
        subtitle="Hard-Surface Vehicle &amp; Real-Time Look-Dev – Unreal Engine 5"
        bullets={[
          "Modeled Ajithkumar's racing car with clean hard-surface topology, efficient UV layout, and detailed PBR materials & decals in Substance Painter.",
          "Authored custom UE5 shaders, real-time lighting setups, and post-processing for grounded material response across paint, carbon fiber, and wear.",
          "Produced dynamic vehicle motion and camera sequences in Unreal Engine's Sequencer for real-time showcase.",
        ]}
        image={`${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2025-01-27-231718_orig.png`}
        youtubeId="8p6TowUeHWQ"
        galleryCols={2}
        galleryImages={[
          {
            thumb: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2025-01-28-230857.png`,
            full: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2025-01-28-230857_orig.png`,
          },
          {
            thumb: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2025-01-29-202736-orig.png`,
            full: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2025-01-29-202736-orig_orig.png`,
          },
          {
            thumb: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2025-10-16-022039.png`,
            full: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2025-10-16-022039_orig.png`,
          },
          {
            thumb: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2025-05-29-214543.png`,
            full: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2025-05-29-214543_orig.png`,
          },
        ]}
      />

      {/* ===== 9. APOLLO TYRES ===== */}
      <ProjectSection
        bgClass="section-darker"
        title="APOLLO TYRES"
        subtitle="Factory Digital Twin &amp; Real-Time Logistics – Apollo Tyres"
        bullets={[
          "Currently developing a real-time digital twin of Apollo's Chennai factory in Unity, showcasing live machine operations and logistics flow.",
          'Conducted on-site visits to gather measurements and process data for accurate replication.',
          'Focusing on asset optimization, baked lighting, and custom shaders to achieve realistic visuals with stable runtime performance.',
        ]}
        image={`${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2025-09-23-105610-2_orig.png`}
        galleryImages={[
          {
            thumb: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2025-09-24-121118-2.png`,
            full: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2025-09-24-121118-2_orig.png`,
          },
          {
            thumb: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2025-09-24-121715-2.png`,
            full: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2025-09-24-121715-2_orig.png`,
          },
          {
            thumb: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2025-09-24-120729-2.png`,
            full: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2025-09-24-120729-2_orig.png`,
          },
          {
            thumb: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2025-09-23-105610-2.png`,
            full: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2025-09-23-105610-2_orig.png`,
          },
          {
            thumb: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2025-09-23-105703-2.png`,
            full: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2025-09-23-105703-2_orig.png`,
          },
          {
            thumb: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2025-09-23-105456-2.png`,
            full: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2025-09-23-105456-2_orig.png`,
          },
        ]}
      />

      {/* ===== 10. KARTHICK COTTAGE (hidden) =====
      <ProjectSection
        bgClass="section-alt"
        title="KARTHICK COTTAGE"
        subtitle="VR Interior Walkthrough – Karthick Cottage"
        bullets={[
          'Designed and developed a real-time VR interior walkthrough based on 2D architectural plans, optimized for both desktop and mobile platforms.',
          'Modeled the complete interior with efficient light builds and asset optimization for smooth performance.',
          'Collaborated with the XR integration team to implement interactive features and ensure cross-platform stability.',
        ]}
        image={`${WEEBLY_BASE}/uploads/1/4/8/4/148408434/published/screenshot-2025-10-16-011902.png?1760557822`}
        youtubeId="io6MFmHkcdg"
        galleryImages={[
          {
            thumb: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2025-10-15-232222.png`,
            full: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2025-10-15-232222_orig.png`,
          },
          {
            thumb: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2025-10-15-232250.png`,
            full: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2025-10-15-232250_orig.png`,
          },
          {
            thumb: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2025-10-15-232312.png`,
            full: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2025-10-15-232312_orig.png`,
          },
          {
            thumb: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2025-10-15-232341.png`,
            full: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2025-10-15-232341_orig.png`,
          },
          {
            thumb: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2025-10-15-232407.png`,
            full: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2025-10-15-232407_orig.png`,
          },
          {
            thumb: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2025-10-16-011711.png`,
            full: `${WEEBLY_BASE}/uploads/1/4/8/4/148408434/screenshot-2025-10-16-011711_orig.png`,
          },
        ]}
      />
      */}

      {/* ===== SOCIAL IMPACT CTA ===== */}
      <section className="section section-darker" style={{
        padding: '100px 0',
        textAlign: 'center',
        position: 'relative',
        backgroundImage: `linear-gradient(rgba(10, 10, 10, 0.75), rgba(10, 10, 10, 0.95)), url('/social/amar_seva_1.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        borderTop: '1px solid rgba(255, 255, 255, 0.05)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.05)'
      }}>
        <div className="container">
          <RevealOnScroll>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.5rem', color: 'var(--text-white)', marginBottom: '20px', letterSpacing: '2px' }}>
              Real-World Experience
            </h2>
            <p style={{ color: 'var(--text-light)', fontSize: '1.1rem', maxWidth: '800px', margin: '0 auto 40px', lineHeight: '1.8' }}>
              Explore my dedication to bridging the gap between interactive technology and human experience, from leading real-world VR playtesting to mentoring the next generation of 3D artists and developers.
            </p>
            <Link to="/about#social-impact" className="hero-btn-primary" style={{ display: 'inline-block' }}>
              View Real-World Impact
            </Link>
          </RevealOnScroll>
        </div>
      </section>

      {/* ===== SOFTWARES ===== */}
      <section className="software-section">
        <div className="container">
          <RevealOnScroll>
            <h2>SOFTWARES</h2>
            <p>
              <span className="highlight">UNREAL ENGINE</span> |{' '}
              <span className="highlight">UNITY</span> |{' '}
              <span className="highlight">BLENDER</span> |{' '}
              <span className="highlight">SUBSTANCE PAINTER</span> |{' '}
              <span className="highlight">PHOTOSHOP</span> |{' '}
              <span className="highlight">COMFYUI</span> |{' '}
              <span className="highlight">MCP (UNITY · UE5 · BLENDER)</span>
              <br />
              SUBSTANCE DESIGNER | HLSL | AMPLIFY SHADER EDITOR | 3DS MAX | MESHY | CHARACTER CREATOR 5 | ICLONE 8<br />
              Working knowledge: MAYA | ZBRUSH
            </p>
          </RevealOnScroll>
        </div>
      </section>
    </main>
  );
}
