import { useState } from "react";
import { CircleChevronLeftIcon, CircleChevronRightIcon } from "./icons";
const testimonials = [
  {
    quote:
      "This tool has completely streamlined our retrospectives. It saves time and ensures no valuable feedback gets missed.",
    name: "John Carter",
    role: "Scrum Master @ TechNova",
    rating: 5,
  },
  {
    quote:
      "The sentiment analysis and automated feedback categorization are brilliant. It adds real structure to our team discussions.",
    name: "Sophia Patel",
    role: "Agile Coach @ BrightPath Solutions",
    rating: 5,
  },
  {
    quote:
      "Our retrospectives used to feel repetitive. With this tool, the insights are clearer, and our team leaves each session with actionable takeaways.",
    name: "Liam Brown",
    role: "Product Manager @ CodeWise",
    rating: 4,
  },
  {
    quote:
      "The voting system helps surface the most important issues quickly. Our team alignment has improved significantly.",
    name: "Emma Williams",
    role: "Project Lead @ DevSpark",
    rating: 5,
  },
  {
    quote:
      "A smart addition to our Agile workflow. It's simple, effective, and provides much-needed structure to every retrospective.",
    name: "Michael Zhang",
    role: "Engineering Manager @ Innovex",
    rating: 5,
  },
  {
    quote:
      "I appreciate how user-friendly the tool is. Even non-technical team members can easily contribute and engage in retrospectives.",
    name: "Olivia Davis",
    role: "Operations Lead @ TeamFlow",
    rating: 4,
  },
  {
    quote:
      "The automated sentiment analysis gives an honest pulse of team morale, which is hard to capture manually.",
    name: "Daniel Thompson",
    role: "CTO @ ScaleSmart",
    rating: 5,
  },
  {
    quote:
      "We've cut our retrospective time in half, but the quality of insights has doubled. It's a must-have for Agile teams.",
    name: "Isabella Green",
    role: "Product Owner @ AgileEdge",
    rating: 5,
  },
  {
    quote:
      "Finally, retrospectives feel structured and efficient, without losing the human element of open team discussions.",
    name: "Ethan Roberts",
    role: "Senior Developer @ NextVision",
    rating: 4,
  },
  {
    quote:
      "An intelligent, well-thought-out solution for teams serious about continuous improvement.",
    name: "Charlotte Wilson",
    role: "CEO @ BrightMind Tech",
    rating: 5,
  },
];

const StarIcon = ({ id }: any) => {
  return (
    <svg key={id} width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path
        d="M11.9482 5.75293L17.8389 7.01953L13.8232 11.4834L14.4307 17.4385L8.91504 15.0244L3.39941 17.4385L4.00586 11.4834L-0.00976562 7.01953L5.88086 5.75293L8.91504 0.581055L11.9482 5.75293Z"
        fill="white"
      />
    </svg>
  );
};

const TestimonialCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const animationDuration = 200;
  const handleNext = () => {
    const nextIndex = (currentIndex + 1) % testimonials.length;
    setCurrentIndex(nextIndex);
  };

  const handlePrev = () => {
    const prevIndex =
      (currentIndex - 1 + testimonials.length) % testimonials.length;
    setCurrentIndex(prevIndex);
  };
  const handleChange = (direction: any) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      let newIndex;
      if (direction === "next") {
        newIndex = (currentIndex + 1) % testimonials.length;
      } else {
        newIndex =
          (currentIndex - 1 + testimonials.length) % testimonials.length;
      }
      setCurrentIndex(newIndex);
      setIsAnimating(false);
    }, animationDuration);
  };
  const currentTestimonial = testimonials[currentIndex];

  return (
    <div className="border-[3px] Quicksand w-full border-[#FFFFFF2B] p-[25px] rounded-[20px]">
      <div
        className={`transition-all ease-in-out duration-${animationDuration} ${
          isAnimating ? "opacity-0 translate-y-3" : "opacity-100 translate-y-0"
        }`}
      >
        <p className="text-[20px] h-[100px] font-medium">
          "{currentTestimonial.quote}"
        </p>
        <p className="text-[27px] font-extrabold mt-4">
          {currentTestimonial.name}
        </p>
        <p className="pt-2 text-[16px] font-medium">
          {currentTestimonial.role}
        </p>
        <div className="flex gap-1 mt-3">
          {Array.from({ length: currentTestimonial.rating }).map((_, index) => (
            <StarIcon key={index} id={index} />
          ))}
        </div>
      </div>

      <div className="flex justify-end items-center mt-3">
        <div className="flex gap-3">
          <button
            onClick={() => handleChange("prev")}
            className="cursor-pointer"
          >
            <CircleChevronLeftIcon />
          </button>
          <button
            onClick={() => handleChange("next")}
            className="cursor-pointer"
          >
            <CircleChevronRightIcon />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCarousel;
