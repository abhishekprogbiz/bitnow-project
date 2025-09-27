"use client"
import gsap from 'gsap'
import React, { useEffect, useRef } from 'react'
import Card from '../ui/TestimonialCard/Card'
import '@/styles/components/Home/testimonial.scss'

function Testimonial() {
  const wrapperRef = useRef(null)
  const carouselRef = useRef(null);

  const testimonials = [
    {
      imageSrc: '/crypto/testimonial/profile1.jpg',
      name: 'Jane Doe',
      subTitle: 'ssafsdf',
      title: 'Lorem ipsum dolor sit amet consectetur.',
      quote:
        'Lorem ipsum dolor sit amet consectetur. Ipsum eu aenean dignissim sagittis malesuada consectetur. Suspendisse lectus mi nulla consectetur elementum.',
    },
    {
      imageSrc: '/crypto/testimonial/profile2.jpg',
      name: 'John Smith',
      subTitle: 'ssafsdf',
      title: 'Lorem ipsum dolor sit amet consectetur.',
      quote:
        'Lorem ipsum dolor sit amet consectetur. Ipsum eu aenean dignissim sagittis malesuada consectetur. Suspendisse lectus mi nulla consectetur elementum.',
    },
    {
      imageSrc: '/crypto/testimonial/profile3.jpg',
      name: 'Jane Doe',
      subTitle: 'ssafsdf',
      title: 'Lorem ipsum dolor sit amet consectetur.',
      quote:
        'Lorem ipsum dolor sit amet consectetur. Ipsum eu aenean dignissim sagittis malesuada consectetur. Suspendisse lectus mi nulla consectetur elementum.',
    },
    {
      imageSrc: '/crypto/testimonial/profile4.jpg',
      name: 'John Smith',
      subTitle: 'ssafsdf',
      title: 'Lorem ipsum dolor sit amet consectetur.',
      quote:
        'Lorem ipsum dolor sit amet consectetur. Ipsum eu aenean dignissim sagittis malesuada consectetur. Suspendisse lectus mi nulla consectetur elementum.',
    },
    {
      imageSrc: '/crypto/testimonial/profile5.jpg',
      name: 'Jane Doe',
      subTitle: 'ssafsdf',
      title: 'Lorem ipsum dolor sit amet consectetur.',
      quote:
        'Lorem ipsum dolor sit amet consectetur. Ipsum eu aenean dignissim sagittis malesuada consectetur. Suspendisse lectus mi nulla consectetur elementum.',
    },
    {
      imageSrc: '/crypto/testimonial/profile1.jpg',
      name: 'Jane Doe',
      subTitle: 'ssafsdf',
      title: 'Lorem ipsum dolor sit amet consectetur.',
      quote:
        'Lorem ipsum dolor sit amet consectetur. Ipsum eu aenean dignissim sagittis malesuada consectetur. Suspendisse lectus mi nulla consectetur elementum.',
    },
    {
      imageSrc: '/crypto/testimonial/profile2.jpg',
      name: 'John Smith',
      subTitle: 'ssafsdf',
      title: 'Lorem ipsum dolor sit amet consectetur.',
      quote:
        'Lorem ipsum dolor sit amet consectetur. Ipsum eu aenean dignissim sagittis malesuada consectetur. Suspendisse lectus mi nulla consectetur elementum.',
    },
  ]

  useEffect(() => {

    let ctx = gsap.context(() => {
      gsap.delayedCall(0.1, () => {
        const carousel = carouselRef.current;
        const wrapper = wrapperRef.current;

        if (!carousel || !wrapper) return;

        const wrapperWidth = wrapper.scrollWidth;
        const carouselWidth = carousel.offsetWidth;
        const travelDistance = wrapperWidth - carouselWidth;

        if (travelDistance <= 0) return;

        const speed = 150; 
        const duration = travelDistance / speed;
        const animation = gsap.fromTo(
          wrapper,
          { x: -travelDistance }, 
          {
            x: 0,               
            duration: duration,
            ease: 'none',
            repeat: -1,       
            yoyo: true,         
          }
        );
        const pause = () => animation.pause();
        const play = () => animation.play();

        carousel.addEventListener('mouseenter', pause);
        carousel.addEventListener('mouseleave', play);
      });
    }, carouselRef);

    return () => ctx.revert();
  }, [testimonials]);

  return (
    <section className="section-gap-top-bottom testimonial-section pb-0">
      <div className="testimonial-container">
        <div ref={carouselRef} className="client-carousel" style={{ overflow: 'hidden', width: '100%' }}>
          <div ref={wrapperRef} className="client-carousel-slide">
            {testimonials.map((testimonial, index) => (
              <div className="testimonial-slide" key={index}>
                <Card
                  imageSrc={testimonial.imageSrc}
                  name={testimonial.name}
                  subTitle={testimonial.subTitle}
                  title={testimonial.title}
                  quote={testimonial.quote}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonial
