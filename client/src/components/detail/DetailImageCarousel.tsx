import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  carouselArrowNextClass,
  carouselArrowPrevClass,
  carouselOuterShellClass,
} from "@/components/detail/carouselArrows";

type DetailImageCarouselProps = {
  images: string[];
  alt: string;
  minHeightClassName?: string;
  imageClassName?: string;
};

function CenteredSlideImage({
  src,
  alt,
  minHeightClassName = "min-h-[240px] md:min-h-[280px]",
  imageClassName = "object-contain",
}: {
  src: string;
  alt: string;
  minHeightClassName?: string;
  imageClassName?: string;
}) {
  return (
    <div
      className={`flex w-full items-center justify-center bg-[#faf8f5] p-4 ${minHeightClassName}`}
    >
      <img
        src={src}
        alt={alt}
        className={`mx-auto max-h-[min(55vh,420px)] w-auto max-w-full ${imageClassName}`}
      />
    </div>
  );
}

export function DetailImageCarousel({
  images,
  alt,
  minHeightClassName,
  imageClassName = "object-contain",
}: DetailImageCarouselProps) {
  const slides = images.filter(Boolean);

  if (slides.length === 0) return null;

  if (slides.length === 1) {
    return (
      <div className="overflow-hidden border border-[#d4af37]/10 bg-white">
        <CenteredSlideImage
          src={slides[0]}
          alt={alt}
          minHeightClassName={minHeightClassName}
          imageClassName={imageClassName}
        />
      </div>
    );
  }

  return (
    <div className={carouselOuterShellClass}>
      <Carousel opts={{ align: "center", loop: true }} className="w-full">
        <CarouselContent className="-ml-0">
          {slides.map((src, index) => (
            <CarouselItem key={`${src}-${index}`} className="basis-full pl-0">
              <div className="overflow-hidden border border-[#d4af37]/10 bg-white">
                <CenteredSlideImage
                  src={src}
                  alt={`${alt} — ${index + 1}`}
                  minHeightClassName={minHeightClassName}
                  imageClassName={imageClassName}
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className={carouselArrowPrevClass} />
        <CarouselNext className={carouselArrowNextClass} />
      </Carousel>
    </div>
  );
}

/** Image centrée dans la fiche latérale des pages de détail */
export function DetailSidebarImage({
  image,
  images,
  alt,
  minHeightClassName = "min-h-[240px] md:min-h-[320px]",
}: {
  image: string;
  images?: string[];
  alt: string;
  minHeightClassName?: string;
}) {
  const slides = images?.length ? images : [image];
  return (
    <DetailImageCarousel
      images={slides}
      alt={alt}
      minHeightClassName={minHeightClassName}
    />
  );
}
