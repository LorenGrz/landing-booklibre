import Image from 'next/image';
import { BASE } from '@/lib/base';

type Props = {
  /** file name in public/ */
  file: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
};

/** A real screenshot of the BookLibre web app, in a plain window frame. */
export function Shot({ file, alt, width, height, className = '', priority = false }: Props) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-outline-variant bg-surface shadow-[0_24px_60px_-28px_rgba(0,0,0,0.75)] ${className}`}
    >
      <Image src={`${BASE}/${file}`} alt={alt} width={width} height={height} priority={priority} className="block h-auto w-full" />
    </div>
  );
}
