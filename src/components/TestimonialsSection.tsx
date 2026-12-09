import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Quote, Star } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";

type Review = { id: string; author: string; photo: string | null; rating: number; text: string; date: string };
type ReviewsResponse = { averageRating?: number; totalReviewCount?: number; reviews: Review[] };

const GOOGLE_PROFILE_URL = "https://maps.google.com/maps?cid=5819901596154626453";

const ReviewCard = ({ review }: { review: Review }) => {
  const [expanded, setExpanded] = useState(false);
  const long = review.text.length > 320;
  return (
    <div className="bg-card rounded-lg p-8 lg:p-10 border border-border/50 h-full flex flex-col">
      <Quote className="w-10 h-10 text-accent/30 mb-4" aria-hidden="true" />
      <div className="flex gap-1 mb-4" aria-label={`${review.rating} étoiles sur 5`}>
        {Array.from({ length: review.rating }).map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-accent text-accent" aria-hidden="true" />
        ))}
      </div>
      <blockquote className="text-muted-foreground leading-relaxed mb-4 whitespace-pre-line">
        « {long && !expanded ? `${review.text.slice(0, 320).trim()}…` : review.text} »
      </blockquote>
      {long && (
        <button type="button" onClick={() => setExpanded(!expanded)} className="text-accent text-sm font-semibold self-start mb-6">
          {expanded ? "Réduire" : "Lire la suite"}
        </button>
      )}
      <div className="border-t border-border pt-6 mt-auto flex items-center gap-3">
        {review.photo && <img src={review.photo} alt="" className="w-10 h-10 rounded-full" loading="lazy" referrerPolicy="no-referrer" />}
        <div>
          <p className="font-display font-bold text-foreground text-lg">{review.author}</p>
          <p className="text-accent font-semibold text-sm">Avis Google</p>
        </div>
      </div>
    </div>
  );
};

export const TestimonialsSection = () => {
  const [api, setApi] = useState<CarouselApi>();
  const [paused, setPaused] = useState(false);
  const { data, isLoading, isError } = useQuery({
    queryKey: ["google-reviews"],
    queryFn: async () => {
      const { data, error } = await supabase.functions.invoke<ReviewsResponse>("google-reviews", { method: "GET" });
      if (error) throw error;
      return data!;
    },
    staleTime: 15 * 60 * 1000,
  });

  useEffect(() => {
    if (!api || paused) return;
    const t = setInterval(() => api.scrollNext(), 6000);
    return () => clearInterval(t);
  }, [api, paused]);

  const reviews = data?.reviews ?? [];

  return (
    <section id="testimonials" className="py-24 lg:py-32 section-gradient">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <span className="text-accent font-semibold text-sm uppercase tracking-[0.2em] mb-6 block">Témoignages</span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground tracking-tight">
            Ce que disent mes <span className="text-accent">clients</span>
          </h2>
          {data?.averageRating && (
            <a href={GOOGLE_PROFILE_URL} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-muted-foreground hover:text-foreground">
              <Star className="w-5 h-5 fill-accent text-accent" aria-hidden="true" />
              <span><strong className="text-foreground">{data.averageRating.toFixed(1).replace(".", ",")}/5</strong> · {data.totalReviewCount} avis Google</span>
            </a>
          )}
        </div>

        {isLoading && <p className="text-muted-foreground">Chargement des avis Google…</p>}
        {isError && (
          <p className="text-muted-foreground">
            Les avis Google n'ont pas pu être chargés. <a href={GOOGLE_PROFILE_URL} target="_blank" rel="noopener noreferrer" className="text-accent underline">Voir les avis sur Google</a>
          </p>
        )}
        {reviews.length > 0 && (
          <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={() => setPaused(false)}>
            <Carousel setApi={setApi} opts={{ align: "start", loop: true }} className="md:px-12" aria-label="Avis Google">
              <CarouselContent>
                {reviews.map((review) => (
                  <CarouselItem key={review.id} className="md:basis-1/2 lg:basis-1/3">
                    <ReviewCard review={review} />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="hidden md:flex" aria-label="Avis précédent" />
              <CarouselNext className="hidden md:flex" aria-label="Avis suivant" />
            </Carousel>
          </div>
        )}
      </div>
    </section>
  );
};
