'use client';

import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import { Component, useEffect, useState, type ReactNode } from 'react';
import StaticDreamscape from '@/components/3d/StaticDreamscape';
import { detectSceneMode, type SceneMode } from '@/lib/capabilities';

const SceneCanvas = dynamic(() => import('@/components/3d/SceneCanvas'), { ssr: false });

class SceneBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

/** A restrained ambient scene, shown only on the homepage. */
export default function SiteBackdrop() {
  const pathname = usePathname();
  const [mode, setMode] = useState<SceneMode>('pending');
  const [hidden, setHidden] = useState(false);

  useEffect(() => { setMode(detectSceneMode()); }, []);
  useEffect(() => {
    const onVisibility = () => setHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  if (pathname !== '/' || mode === 'pending') return null;
  return (
    <div aria-hidden="true" className="scene-fade-in pointer-events-none fixed inset-0 z-0 opacity-25">
      {mode === 'static' ? <StaticDreamscape /> : <SceneBoundary fallback={<StaticDreamscape />}>
        <SceneCanvas mode={mode} paused={hidden} />
      </SceneBoundary>}
    </div>
  );
}
