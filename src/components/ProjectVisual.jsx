import React, { memo, useState, useEffect } from 'react';
import { withBaseUrl } from '../utils/cmsSync';

function BrowserBar({ url }) {
  return (
    <div className="mockup-browser-bar">
      <span className="browser-dot dot-red" />
      <span className="browser-dot dot-yellow" />
      <span className="browser-dot dot-green" />
      <span className="mockup-url-pill">{url}</span>
    </div>
  );
}

export const ProjectVisual = memo(function ProjectVisual({ project, eager = false }) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [project?.coverImage]);

  if (!project) return null;

  if (project.coverImage && !imgFailed) {
    return (
      <div className="project-mockup-frame project-cover-frame">
        <img
          src={withBaseUrl(project.coverImage)}
          alt={`${project.title} cover preview`}
          className="project-cover-img"
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setImgFailed(true)}
        />
        <div className="project-cover-vignette" aria-hidden="true" />
      </div>
    );
  }

  if (project.id === 'vp-clothing') {
    return (
      <div className="project-mockup-frame" style={{ background: 'linear-gradient(135deg, #0B0B0C 0%, #10243E 58%, #093E78 100%)' }}>
        <BrowserBar url="vpclothing.brand" />
        <div className="mockup-canvas-content generic-preview">
          <div style={{ fontSize: 10, fontWeight: 700, color: '#C7F52E', letterSpacing: '0.16em', marginBottom: 6 }}>APPAREL · CREATIVE DIRECTION</div>
          <div className="generic-project-title-art" style={{ letterSpacing: '0.12em' }}>VP CLOTHING</div>
          <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
            <span style={{ fontSize: 10, background: 'rgba(199, 245, 46, 0.14)', color: '#C7F52E', padding: '2px 9px', borderRadius: 9999 }}>Lookbook &apos;26</span>
            <span style={{ fontSize: 10, background: 'rgba(9, 62, 120, 0.45)', color: '#CBD5E1', padding: '2px 9px', borderRadius: 9999 }}>Brand Identity</span>
          </div>
        </div>
      </div>
    );
  }

  if (project.id === 'amazon-kdp') {
    return (
      <div className="project-mockup-frame" style={{ background: 'linear-gradient(135deg, #0B0B0C 0%, #0E1F38 62%, #093E78 100%)' }}>
        <BrowserBar url="kdp.amazon.com" />
        <div className="mockup-canvas-content generic-preview">
          <div style={{ fontSize: 10, fontWeight: 700, color: '#C7F52E', letterSpacing: '0.14em', marginBottom: 6 }}>DIGITAL PUBLISHING</div>
          <div className="generic-project-title-art">Amazon KDP</div>
          <div style={{ fontSize: 10.5, color: 'rgba(248,250,252,0.72)', marginTop: 6 }}>eBook Cover · Formatting · Metadata</div>
        </div>
      </div>
    );
  }

  if (project.id === 'inkwell') {
    return (
      <div className="project-mockup-frame" style={{ background: 'linear-gradient(135deg, #081326 0%, #093E78 65%, #0B0B0C 100%)' }}>
        <BrowserBar url="inkwell.app" />
        <div className="mockup-canvas-content generic-preview">
          <div style={{ fontSize: 10, fontWeight: 700, color: '#C7F52E', letterSpacing: '0.14em', marginBottom: 6 }}>DIGITAL DIARY APP</div>
          <div className="generic-project-title-art">Inkwell</div>
          <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
            <span style={{ fontSize: 10, background: 'rgba(199, 245, 46, 0.14)', color: '#C7F52E', padding: '2px 9px', borderRadius: 9999 }}>Focused Writing</span>
            <span style={{ fontSize: 10, background: 'rgba(255,255,255,0.08)', color: '#E2E8F0', padding: '2px 9px', borderRadius: 9999 }}>v2 Concept</span>
          </div>
        </div>
      </div>
    );
  }

  if (project.id === 'artinex') {
    return (
      <div className="project-mockup-frame" style={{ background: 'linear-gradient(135deg, #093E78 0%, #0C1A30 55%, #0B0B0C 100%)' }}>
        <BrowserBar url="artinex.studio" />
        <div className="mockup-canvas-content generic-preview">
          <div style={{ fontSize: 10, fontWeight: 700, color: '#C7F52E', letterSpacing: '0.18em', marginBottom: 6 }}>CREATIVE AGENCY &amp; WEB</div>
          <div className="generic-project-title-art" style={{ letterSpacing: '0.14em' }}>ARTINEX</div>
          <div style={{ fontSize: 10.5, color: 'rgba(248,250,252,0.72)', marginTop: 6 }}>Brand System · Web Showcase</div>
        </div>
      </div>
    );
  }

  if (project.id === 'craftiva') {
    return (
      <div className="project-mockup-frame" style={{ background: 'linear-gradient(135deg, #0B0B0C 0%, #102542 52%, #093E78 100%)' }}>
        <BrowserBar url="craftiva.brand" />
        <div className="mockup-canvas-content generic-preview">
          <div style={{ fontSize: 10, fontWeight: 700, color: '#C7F52E', letterSpacing: '0.16em', marginBottom: 6 }}>TRADEMARK &amp; IDENTITY</div>
          <div className="generic-project-title-art">Craftiva™</div>
          <div style={{ fontSize: 10.5, color: 'rgba(248,250,252,0.72)', marginTop: 6 }}>Wordmark · Positioning · Guidelines</div>
        </div>
      </div>
    );
  }

  if (project.id === 'root-and-rise') {
    return (
      <div className="project-mockup-frame mockup-fashion">
        <BrowserBar url="rootandrise.store" />
        <div className="mockup-canvas-content fashion-preview">
          <div className="fashion-ambient-glow" />
          <div className="fashion-badge-floating">NEW SEASON · &apos;26</div>
          <div className="fashion-mockup-center">
            <span className="fashion-brand-logo">R&amp;R</span>
            <span className="fashion-sub-text">MINIMAL LUXURY APPAREL</span>
          </div>
          <div className="fashion-cart-indicator">
            <span>🛒 Bag (3) · $240</span>
            <span className="cart-pill-tag">100% Linen</span>
          </div>
        </div>
      </div>
    );
  }

  if (project.id === 'mymind-portfolio') {
    return (
      <div className="project-mockup-frame mockup-threejs">
        <BrowserBar url="naveen.design/3d" />
        <div className="mockup-canvas-content threejs-preview">
          <div className="threejs-ambient-sphere" />
          <div className="threejs-fps-badge">
            <span className="fps-dot" /> 60 FPS · WebGL
          </div>
          <div className="threejs-wireframe-grid">
            <div className="wireframe-ring ring-1" />
            <div className="wireframe-ring ring-2" />
            <div className="wireframe-core-orb" />
          </div>
          <div className="threejs-tech-label">GSAP TIMELINE CHOREOGRAPHY</div>
        </div>
      </div>
    );
  }

  if (project.id === 'nids') {
    return (
      <div className="project-mockup-frame mockup-ai">
        <BrowserBar url="nids.ai/telemetry" />
        <div className="mockup-canvas-content ai-preview">
          <div className="ai-ambient-grid" />
          <div className="ai-status-badge">
            <span className="pulse-live-dot" /> LIVE PACKET MONITOR
          </div>
          <div className="ai-neural-graph">
            <div className="ai-node node-a" />
            <div className="ai-node node-b" />
            <div className="ai-node node-c" />
            <div className="ai-vector-line line-ab" />
            <div className="ai-vector-line line-bc" />
          </div>
          <div className="ai-metric-callout">
            <span className="ai-stat-number">99.8%</span>
            <span className="ai-stat-label">Neural Anomaly Detection</span>
          </div>
        </div>
      </div>
    );
  }

  if (project.id === 'device-monitor') {
    return (
      <div className="project-mockup-frame" style={{ background: 'linear-gradient(135deg, #09131d 0%, #002236 100%)' }}>
        <BrowserBar url="device.telemetry" />
        <div className="mockup-canvas-content generic-preview">
          <div style={{ fontSize: 10, fontWeight: 700, color: '#38bdf8', letterSpacing: '0.1em', marginBottom: 6 }}>
            ● ONLINE · UPTIME 99.9%
          </div>
          <div className="generic-project-title-art">Device Monitor</div>
          <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
            <span style={{ fontSize: 10, background: 'rgba(56, 189, 248, 0.15)', color: '#38bdf8', padding: '2px 8px', borderRadius: 9999 }}>CPU 18%</span>
            <span style={{ fontSize: 10, background: 'rgba(16, 185, 129, 0.15)', color: '#10b981', padding: '2px 8px', borderRadius: 9999 }}>Ping 12ms</span>
          </div>
        </div>
      </div>
    );
  }

  if (project.id === 'siva-deepam') {
    return (
      <div className="project-mockup-frame" style={{ background: 'linear-gradient(135deg, #1b120c 0%, #301f11 100%)' }}>
        <BrowserBar url="sivadeepam.in" />
        <div className="mockup-canvas-content generic-preview">
          <div style={{ fontSize: 9.5, fontWeight: 700, color: '#f59e0b', letterSpacing: '0.12em', marginBottom: 4 }}>FLEET LOGISTICS</div>
          <div className="generic-project-title-art">Siva Deepam</div>
          <div style={{ fontSize: 10.5, color: 'rgba(255,255,255,0.7)', marginTop: 4 }}>Coimbatore → Chennai Cargo Corridor</div>
        </div>
      </div>
    );
  }

  if (project.id === 'kitty-taxi') {
    return (
      <div className="project-mockup-frame" style={{ background: 'linear-gradient(135deg, #18181b 0%, #2e2617 100%)' }}>
        <BrowserBar url="kittytaxi.app" />
        <div className="mockup-canvas-content generic-preview">
          <div style={{ fontSize: 10, fontWeight: 700, color: '#fbbf24', marginBottom: 4 }}>INSTANT FARE ESTIMATOR</div>
          <div className="generic-project-title-art">Kitty Taxi</div>
          <div style={{ fontSize: 10, background: 'rgba(251, 191, 36, 0.18)', color: '#fbbf24', padding: '2px 10px', borderRadius: 9999, marginTop: 6 }}>
            Est. ₹240 · Sedan Available
          </div>
        </div>
      </div>
    );
  }

  if (project.id === 'word-pix') {
    return (
      <div className="project-mockup-frame" style={{ background: 'linear-gradient(135deg, #111827 0%, #1f2937 100%)' }}>
        <BrowserBar url="wordpix.lab" />
        <div className="mockup-canvas-content generic-preview">
          <div style={{ fontFamily: 'serif', fontSize: 26, fontWeight: 900, letterSpacing: '0.1em', color: '#ffffff', textShadow: '0 0 12px rgba(255,255,255,0.5)' }}>
            W / P
          </div>
          <div style={{ fontSize: 10, color: '#a855f7', letterSpacing: '0.14em', marginTop: 4 }}>GENERATIVE TYPOGRAPHY CANVAS</div>
        </div>
      </div>
    );
  }

  return (
    <div className="project-mockup-frame" style={{ background: 'linear-gradient(135deg, #022c22 0%, #064e3b 100%)' }}>
      <BrowserBar url="diary.native" />
      <div className="mockup-canvas-content generic-preview">
        <div style={{ fontSize: 10, color: '#34d399', fontWeight: 700, marginBottom: 4 }}>DAILY REFLECTION</div>
        <div className="generic-project-title-art">{project.title || 'Native Diary'}</div>
        <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.65)', marginTop: 4 }}>{project.tag || 'Distraction-Free Offline Journal'}</div>
      </div>
    </div>
  );
});
