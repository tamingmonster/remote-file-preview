import { FileBrowser } from '@/components/FileBrowser';
import { Logo } from '@/components/Logo';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FFF9F5] font-sans selection:bg-orange-200">
      <FileBrowser />
    </main>
  );
}


