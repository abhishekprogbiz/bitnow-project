"use client"
import React, { useEffect, useRef } from 'react'
import Card from '../ui/CryptoCard/Card'
import '@/styles/components/Home/Platform.scss'

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const cardData = [
    {
        title: "Project Title",
        description: "A short and engaging description about this amazing item.",
        image: "/crypto/crypto.png"
    },
    {
        title: "Project Title",
        description: "A short and engaging description about this amazing item.",
        image: "/crypto/crypto.png"
    },
    {
        title: "Project Title",
        description: "A short and engaging description about this amazing item.",
        image: "/crypto/crypto.png"
    }
]

function Platform() {
    const sectionRef = useRef(null);
    const cardsContainerRef = useRef(null);

    useEffect(() => {
        const cards = cardsContainerRef.current.children;

        const tween = gsap.fromTo(
            cards,
            {
                opacity: 0,
                y: 100,
            },
            {
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: "power3.out",
                stagger: 0.2,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 50%",
                    toggleActions: "play none none none",
                }
            }
        );

        return () => {
            if (tween.scrollTrigger) {
                tween.scrollTrigger.kill();
            }
        };
    }, []);


    return (
        <section ref={sectionRef} className="section-gap-top-bottom platform-section pb-0">
            <div className="container">
                <div className="row d-flex align-items-center justify-content-center">
                    <div className="col-lg-6 text-center">
                        <h2>Most trusted cryptocurrency platform</h2>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestias facilis optio debitis consectetur exercitationem magnam blanditiis? Tempore illum numquam libero tenetur ea ducimus expedita, tempora, aliquid natus quos exercitationem rerum!</p>
                    </div>
                </div>

                <div ref={cardsContainerRef} className="cyrpto-platform-container section-body-gap">
                    {
                        cardData.map((item, index) => (
                            <Card
                                key={index}
                                title={item.title}
                                description={item.description}
                                image={item.image}
                            />
                        ))
                    }
                </div>
            </div>
        </section>
    )
}

export default Platform