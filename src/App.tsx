import React, { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { FLOORS, FloorId, ProjectItem } from './data/portfolioData';
import { ObsidianWorldCanvas } from './components/three/ObsidianWorldCanvas';
import { TopHeader } from './components/navigation/TopHeader';
import { GlassElevatorNav } from './components/navigation/GlassElevatorNav';
import { CommandPalette } from './components/navigation/CommandPalette';
import { ArrivalFloor } from './components/floors/ArrivalFloor';
import { OriginFloor } from './components/floors/OriginFloor';
import { FoundryFloor } from './components/floors/FoundryFloor';
import { WorksFloor } from './components/floors/WorksFloor';
import { SignalFloor } from './components/floors/SignalFloor';
import { CaseStudyModal } from './components/floors/CaseStudyModal';

function App() {
  const [activeFloor, setActiveFloor] = useState<FloorId>('arrival');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeClusterIndex, setActiveClusterIndex] = useState(0);
  const [commandOpen, setCommandOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const scrollProgressRef = useRef(0);
  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Lenis smooth scroll + sync progress with 3D Elevator Camera Rig
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    const updateScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const p = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      scrollProgressRef.current = p;
      setScrollProgress(p);
    };

    lenis.on('scroll', updateScroll);
    window.addEventListener('scroll', updateScroll, { passive: true });
    updateScroll();

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Track which floor is currently centered in viewport
  useEffect(() => {
    const sections = FLOORS.map((f) => document.getElementById(`floor-${f.id}`)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const floorAttr = entry.target.getAttribute('data-floor') as FloorId | null;
            if (floorAttr) setActiveFloor(floorAttr);
          }
        }
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0.01 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Cmd+K / Ctrl+K shortcut for Command Palette + 1-5 Elevator Floor hotkeys
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((v) => !v);
        return;
      }

      if (commandOpen || selectedProject) return;
      const target = e.target as HTMLElement | null;
      const isEditing =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);
      if (isEditing || e.metaKey || e.ctrlKey || e.altKey) return;

      const idx = Number(e.key) - 1;
      if (idx >= 0 && idx < FLOORS.length) {
        const floor = FLOORS[idx];
        setActiveFloor(floor.id);
        const el = document.getElementById(`floor-${floor.id}`);
        if (el && lenisRef.current) {
          lenisRef.current.scrollTo(el, { offset: 0, duration: 1.1 });
        } else {
          el?.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [commandOpen, selectedProject]);

  const handleSelectFloor = useCallback((floorId: FloorId) => {
    setActiveFloor(floorId);
    const target = document.getElementById(`floor-${floorId}`);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: 0, duration: 1.1 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050508] text-slate-50 overflow-x-hidden">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-sky-400 focus:text-slate-950 focus:rounded-lg font-medium text-sm"
      >
        Skip to content
      </a>

      {/* Fixed 3D WebGL Spatial World */}
      <ObsidianWorldCanvas
        scrollProgressRef={scrollProgressRef}
        activeFloor={activeFloor}
        activeClusterIndex={activeClusterIndex}
      />

      {/* Top Glass Header */}
      <TopHeader
        activeFloor={activeFloor}
        onSelectFloor={handleSelectFloor}
        onOpenCommand={() => setCommandOpen(true)}
      />

      {/* Right-Edge Vertical UI Elevator + Mobile Dock */}
      <GlassElevatorNav
        activeFloor={activeFloor}
        scrollProgress={scrollProgress}
        onSelectFloor={handleSelectFloor}
      />

      {/* Continuous Scrollable 5-Floor Content */}
      <main id="main-content" className="relative z-10 lg:pr-40">
        <ArrivalFloor onSelectFloor={handleSelectFloor} />
        <OriginFloor onSelectFloor={handleSelectFloor} />
        <FoundryFloor
          activeClusterIndex={activeClusterIndex}
          onChangeClusterIndex={setActiveClusterIndex}
          onSelectFloor={handleSelectFloor}
        />
        <WorksFloor onSelectProject={setSelectedProject} />
        <SignalFloor onSelectFloor={handleSelectFloor} />
      </main>

      {/* Modals */}
      <CommandPalette
        isOpen={commandOpen}
        onClose={() => setCommandOpen(false)}
        onSelectFloor={handleSelectFloor}
        onSelectProject={setSelectedProject}
      />

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}

export default App;
