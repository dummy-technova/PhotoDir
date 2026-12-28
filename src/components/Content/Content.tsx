import {
  Carousel as CarouselPrimitive,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/assets/micro-components/ui/carousel"
import photo1 from "@/assets/photo1.jpeg"
import photo2 from "@/assets/photo2.jpeg"
import photo3 from "@/assets/photo3.jpeg"

const slides = [
  { src: photo1, alt: "A green Alpine valley beneath snow-covered peaks" },
  { src: photo2, alt: "A Swiss village nestled in a mountain valley" },
  { src: photo3, alt: "A Swiss flag overlooking a lake and the Alps" },
]

export function Content() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-10">
      <h2 className="mb-6 text-2xl font-semibold tracking-tight">
        Explore the Swiss Alps
      </h2>
      <CarouselPrimitive
        aria-label="Scenic views of the Swiss Alps"
        className="px-12"
      >
        <CarouselContent>
          {slides.map((slide) => (
            <CarouselItem key={slide.src} className="overflow-hidden rounded-2xl">
              <img
                src={slide.src}
                alt={slide.alt}
                className="aspect-[16/9] w-full rounded-2xl object-cover"
              />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </CarouselPrimitive>
    </section>
  )
}