'use client';

import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import PlayCircle from '../svgs/PlayCircle';

export default function ProjectVideo({
  title,
  src,
  row,
}: {
  title: string;
  src: string;
  row: boolean;
}) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          aria-label={`Watch video preview for ${title}`}
          style={row ? { opacity: 1 } : undefined}
          className="absolute inset-0 flex cursor-pointer items-center justify-center bg-black/35 opacity-0 transition-opacity duration-300 ease-out group-hover/card:opacity-100 focus:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
        >
          <div className="flex size-14 scale-90 items-center justify-center rounded-full bg-white/25 text-white backdrop-blur-sm transition-transform duration-300 ease-out group-hover/card:scale-100">
            <PlayCircle />
          </div>
        </button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl w-full p-0 border-0 bg-transparent overflow-hidden">
        <div className="aspect-video w-full rounded-2xl overflow-hidden shadow-2xl bg-black">
          <video
            className="h-full w-full object-cover"
            src={src}
            autoPlay
            loop
            controls
          />
        </div>
        <DialogTitle className="sr-only">{title} Preview</DialogTitle>
      </DialogContent>
    </Dialog>
  );
}
