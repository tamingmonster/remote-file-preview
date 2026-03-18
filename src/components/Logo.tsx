import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: 'sm' | 'md';
}

export function Logo({ className, showText = true, size = 'md' }: LogoProps) {
  const sizeClasses = size === 'sm' ? 'w-8 h-8' : 'w-10 h-10';
  const textSize = size === 'sm' ? 'text-lg' : 'text-xl';

  return (
    <Link href="/" className={cn("flex items-center gap-2 hover:scale-105 transition-transform duration-200", className)}>
      <div className={cn("relative bg-[#FF9F1C] rounded-xl flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,0.1)] overflow-hidden", sizeClasses)}>
        <Image 
          src="/cat_icon.svg" 
          alt="Cat Logo" 
          width={size === 'sm' ? 24 : 32} 
          height={size === 'sm' ? 24 : 32}
          className="object-contain"
        />
      </div>
      {showText && (
        <h1 className={cn("font-bold text-gray-800 tracking-tight", textSize)}>
          Meow Reader
        </h1>
      )}
    </Link>
  );
}
