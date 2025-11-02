"use client";

import React from "react";
import Slider from "react-slick";
import Image from "next/image";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function HeroCarousel() {
  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
  };

  // ✅ Must start with /images/... because they’re inside public/images/
  const images = [
    "/images/work-1.jpg",
    "/images/work-2.jpg",
    "/images/work-3.jpg",
  ];

  return (
    <div className="w-full h-[500px] overflow-hidden">
      <Slider {...settings}>
        {images.map((src, index) => (
          <div key={index} className="relative w-full h-[500px]">
            <Image
              src={src}
              alt={`Hero image ${index + 1}`}
              fill
              className="object-cover"
              priority
            />
          </div>
        ))}
      </Slider>
    </div>
  );
}
