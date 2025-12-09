"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";

const testimonials = [
  {
    name: "Dhina Fransisca",
    role: "Designer",
    text: "Aliquam lacinia enim et tellus tristique, sed bibendum nisl sagittis. Aliquam lacinia enim et tellus tristique, sed bibendum nisl sagittis.",
    img: "/images/person-1.jpg",
  },
  {
    name: "John Doe",
    role: "Developer",
    text: "Praesent dapibus massa eu metus viverra. Vitae ullamcorper lacus vehicula. Praesent dapibus massa eu metus viverra. Vitae ullamcorper lacus vehicula.",
    img: "/images/person-2.jpg",
  },
  {
    name: "Jane Smith",
    role: "Manager",
    text: "Morbi interdum m porttitor est, sed venenatis leo luctus vitae. Morbi interdum m porttitor est, sed venenatis leo luctus vitae.",
    img: "/images/person-3.jpg",
  },
  {
    name: "Michael Lee",
    role: "Consultant",
    text: "Pellentesque ornare nisi et ornare facilisis. Pellentesque ornare nisi et ornare facilisis.",
    img: "/images/person-4.jpg",
  },
  {
    name: "Emily Davis",
    role: "Analyst",
    text: "Nullam velit purus, convallis vel orci et, lacinia congue neque. Nullam velit purus, convallis vel orci et, lacinia congue neque.",
    img: "/images/person-5.jpg",
  },
];

const Testimonial = () => {
  const [index, setIndex] = useState(0);
  const testimonialRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      const nextIndex = (index + 1) % testimonials.length;

      gsap.to(testimonialRef.current, {
        x: "-100%",
        opacity: 0,
        duration: 0.5,
        onComplete: () => {
          setIndex(nextIndex);
          gsap.fromTo(
            testimonialRef.current,
            { x: "100%", opacity: 0 },
            { x: "0%", opacity: 1, duration: 0.5 }
          );
        },
      });
    }, 4000);

    return () => clearInterval(interval);
  }, [index]);

  const t = testimonials[index];

  return (
    <section className="relative bg-white mt-[100px] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="/images/testimonial.jpg"
          alt="Testimonial background"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black opacity-70"></div>
      </div>

      <div className="relative z-10 flex justify-center items-center py-16 sm:py-20 px-5 xl:max-w-7xl xl:mx-auto">
        <div ref={testimonialRef} className="w-full max-w-2xl flex flex-col items-center">
          <p className="text-[#97f03d] text-5xl sm:text-6xl font-extrabold mb-8 sm:mb-10">
            &ldquo;
          </p>

          {/* Fixed height for testimonial text */}
          <p className="text-white text-base sm:text-lg md:text-xl lg:text-2xl leading-relaxed mb-10 sm:mb-12 italic text-center min-h-[120px]">
            {t.text}
          </p>

          <div className="flex flex-col items-center">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 border-[#97f03d] mb-3 sm:mb-4 relative">
              <Image src={t.img} alt={t.name} fill className="object-cover" />
            </div>

            <p className="text-white font-semibold text-base sm:text-lg">{t.name}</p>
            <p className="text-[#97f03d] text-xs sm:text-sm mb-2 sm:mb-4">{t.role}</p>

            <div className="flex justify-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className="h-4 w-4 sm:h-5 sm:w-5 text-yellow-400"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l-2.8-2.034a1 1 0 00-1.176 0l-2.8 2.034c-.783.57-1.838-.197-1.538-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.783-.57-.381-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
