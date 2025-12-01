import CyberScene from './components/CyberScene';
import UIOverlay from './components/UIOverlay';

export default function Home() {
  return (
    <main style={{ position: 'relative', width: '100%', minHeight: '100vh' }}>
      {/* Layer 1: 3D Scene (Background) */}
      <CyberScene />
      
      {/* Layer 2: UI Overlay (Foreground) */}
      <UIOverlay />
    </main>
  );
}