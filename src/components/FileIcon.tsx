import { FileText, Folder, File, Image as ImageIcon } from 'lucide-react';

interface FileIconProps {
  name: string;
  type: 'file' | 'directory';
  className?: string;
}

export function FileIcon({ name, type, className }: FileIconProps) {
  if (type === 'directory') {
    return <Folder className={className} fill="currentColor" fillOpacity={0.2} />;
  }

  const ext = name.split('.').pop()?.toLowerCase();

  switch (ext) {
    case 'md':
    case 'txt':
      return <FileText className={className} />;
    case 'png':
    case 'jpg':
    case 'jpeg':
    case 'gif':
    case 'svg':
      return <ImageIcon className={className} />;
    default:
      return <File className={className} />;
  }
}
