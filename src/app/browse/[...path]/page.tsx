import { FileBrowser } from '@/components/FileBrowser';

interface PageProps {
  params: {
    path: string[];
  };
}

export default function BrowsePage({ params }: PageProps) {
  const path = params.path.join('/');

  return (
    <main className="min-h-screen bg-[#FFF9F5] font-sans selection:bg-orange-200">
      <FileBrowser initialPath={path} />
    </main>
  );
}


