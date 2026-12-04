import { useState } from "react";
import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";

export const YouTubeThumbnail = ({ id, title, vertical = false }: { id: string; title: string; vertical?: boolean }) => {
  const [playing, setPlaying] = useState(false);

  return (
    <div className={`relative ${vertical ? "aspect-[9/16]" : "aspect-video"} w-full overflow-hidden rounded-md bg-background`}>
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
          title={`Vidéo ${title}`}
          className="absolute inset-0 h-full w-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <Button
          type="button"
          variant="ghost"
          aria-label={`Lire la vidéo ${title}`}
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 h-full w-full rounded-md p-0 hover:bg-transparent focus-visible:ring-inset"
        >
          <img
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt={`Réalisation ${title}`}
            width="480"
            height="360"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <span className="absolute inset-0 flex items-center justify-center bg-background/25 transition-colors group-hover:bg-background/10">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform motion-safe:group-hover:scale-110">
              <Play className="ml-0.5 fill-current" aria-hidden="true" />
            </span>
          </span>
        </Button>
      )}
    </div>
  );
};