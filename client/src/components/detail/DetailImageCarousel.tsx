import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

type DetailImageCarouselProps = {
  images: string[];
  alt: string;
  aspectClassName?: string;
  imageClassName?: string;
};

export function DetailImageCarousel({
  images,
  alt,
  aspectClassName = "aspect-[4/3]",
  imageClassName = "object-contain",
}: DetailImageCarouselProps) {
  const slides = images.length > 0 ? images : [];

  if (slides.length === 0) return null;

  if (slides.length === 1) {
    return (
      <div className="border border-[#d4af37]/10 overflow-hidden bg-[#faf8f5]">
        <img
          src={slides[0]}
          alt={alt}
          className={`w-full ${aspectClassName} ${imageClassName} bg-[#faf8f5]`}
        />
      </div>
    );
  }

  return (
    <div className="border border-[#d4af37]/10 overflow-hidden bg-white relative px-10">
      <Carousel opts={{ align: "start", loop: true }} className="w-full">
        <CarouselContent>
          {slides.map((src, index) => (
            <CarouselItem key={index}>
              <img
                src={src}
                alt={`${alt} — ${index + 1}`}
                className={`w-full ${aspectClassName} ${imageClassName} bg-black/5`}
              />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-1 border-[#d4af37]/40 text-[#d4af37] bg-white/90 hover:bg-[#d4af37]/10 h-8 w-8" />
        <CarouselNext className="right-1 border-[#d4af37]/40 text-[#d4af37] bg-white/90 hover:bg-[#d4af37]/10 h-8 w-8" />
      </Carousel>
    </div>
  );
}
