import { test, test2, test3, test4 } from "../assets";

const slides = [
  test3,
  test,
  test2,
  test4,
  test,
  test3,
  test4,
  test2,
  test3,
  test,
  test2,
  test4,
  test,
  test3,
  test4,
  test2,
  test3,
  test,
  test2,
  test4,
  test,
  test3,
  test4,
  test2,
  test3,
  test,
  test2,
  test4,
  test,
  test3,
  test4,
  test2,
];

export default function WorkGallery() {
  // Slides for the first row (right to left)
  const duplicatedSlidesRow1 = [...slides, ...slides];

  // Create a reversed and slightly different set for the second row for variety
  const reversedSlides = [...slides].reverse().slice(4, 20);
  const duplicatedSlidesRow2 = [...reversedSlides, ...reversedSlides];

  return (
    <div className="relative w-full max-w-8xl mx-auto group flex flex-col gap-0 py-4">
      {/* Row 1: Scrolls Right to Left */}
      <div className="overflow-hidden rounded-lg">
        <div className="flex whitespace-nowrap animate-scroll group-hover:pause">
          {duplicatedSlidesRow1.map((slide, idx) => (
            <div
              key={`slide-r1-${idx}`}
              className="inline-block w-1/2 md:w-1/3 lg:w-1/4 flex-shrink-0 px-2"
            >
              <div className="flex justify-center items-center h-[300px]">
                <img
                  src={slide}
                  alt={`Slide ${idx + 1}`}
                  className="max-h-full max-w-full object-contain rounded-lg"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Row 2: Scrolls Left to Right */}
      <div className="overflow-hidden rounded-lg">
        <div className="flex whitespace-nowrap animate-scroll-reverse group-hover:pause">
          {duplicatedSlidesRow2.map((slide, idx) => (
            <div
              key={`slide-r2-${idx}`}
              className="inline-block w-1/2 md:w-1/3 lg:w-1/4 flex-shrink-0 px-2"
            >
              <div className="flex justify-center items-center h-[300px]">
                <img
                  src={slide}
                  alt={`Slide ${idx + 1}`}
                  className="max-h-full max-w-full object-contain rounded-lg"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
