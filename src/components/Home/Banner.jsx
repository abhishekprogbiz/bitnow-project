"use client"
import React, { useEffect, useRef } from 'react'
import Button from '../ui/Button/Button'
import '@/styles/components/Home/banner.scss'
import gsap from 'gsap';
import Image from 'next/image';

function Banner() {
    const changingTextRef = useRef(null);
    const movingElement1Ref = useRef(null);
    const movingElement2Ref = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {

            const spanElement = changingTextRef.current;
            if (spanElement) {
                const words = ["Lorem Ipsum", "Lorem Ipsum", "Lorem Ipsum", "Lorem Ipsum"];

                const tlText = gsap.timeline({ repeat: -1 });

                words.forEach(word => {
                    tlText
                        .set(spanElement, {
                            textContent: word,
                            yPercent: 50,
                            opacity: 0,
                        })
                        .to(spanElement, {
                            yPercent: 0,
                            opacity: 1,
                            duration: 0.8,
                            ease: 'power2.out',
                        })
                        .to(spanElement, {
                            yPercent: -50,
                            opacity: 0,
                            duration: 0.8,
                            ease: 'power2.in',
                            delay: 1,
                        });
                });
            }

            const setupTriangleAnimation = (element, points) => {
                if (!element) return;

                gsap.set(element, {
                    position: 'absolute',
                    top: points.p1.y,
                    left: points.p1.x,
                });

                const tl = gsap.timeline({
                    repeat: -1,
                    defaults: {
                        duration: 2,
                        ease: "power1.inOut"
                    }
                });

                tl.to(element, { top: points.p2.y, left: points.p2.x })
                    .to(element, { top: points.p3.y, left: points.p3.x })
                    .to(element, { top: points.p1.y, left: points.p1.x });
            };

            const points1 = {
                p1: { x: '30%', y: '0%' },
                p2: { x: '90%', y: '90%' },
                p3: { x: '90%', y: '0%' },
            };

            const points2 = {
                p1: { x: '20%', y: '30%' },
                p2: { x: '100%', y: '50%' },
                p3: { x: '50%', y: '80%' },
            };

            setupTriangleAnimation(movingElement1Ref.current, points1);
            setupTriangleAnimation(movingElement2Ref.current, points2);

        });

        return () => ctx.revert();
    }, []);

    return (
        <section className="banner-section section-gap-top-bottom pt-0">
            <div className="bg-image">
                <Image
                    src={'/crypto/bg-images/banner-bg.png'}
                    fill
                    alt="banner image"
                    style={{ objectFit: 'cover' }}
                />
            </div>
            <div className="container">
                <div className="row">
                    <div className="col-lg-10">
                        <div className="banner-content">
                            <h1>
                                Ultrices ut etiam vulputate ante congue jokichn na <br className="d-block d-md-none d-lg-none" /><span ref={changingTextRef} style={{ display: 'inline-block', color: "rgba(95, 130, 255, 1)" }}>Lorem Ipsum</span>
                            </h1>
                            <div className="buttons">
                                <Button>
                                    learn more
                                </Button>
                                <Button
                                    type="button"
                                    variant="dark"
                                    className="btn btn-theme"
                                >
                                    watch video
                                </Button>
                            </div>

                            <div className="triangle-animation1">
                                <div className="animation-container">
                                    <div ref={movingElement1Ref} className="moving-element">
                                        <Image src={'/icons/arrow2.svg'} width={30} height={30} alt="arrow2" />
                                        Comprehensive Support
                                    </div>
                                </div>
                            </div>

                            <div className="triangle-animation2">
                                <div className="animation-container">
                                    <div ref={movingElement2Ref} className="moving-element">
                                        <Image src={'/icons/arrow2.svg'} width={30} height={30} alt="arrow2" />
                                        Sustainable Growth
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Banner;

