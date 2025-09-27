"use client"
import Link from 'next/link';
import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { headerData } from './NavData';

const MobileMenu = () => {
    const [open, setOpen] = useState(false);

    const menuRef = useRef(null);
    const linksRef = useRef([]);

    useEffect(() => {
        if (typeof window === "undefined") return;
        const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });

        if (open) {
            timeline
                .set(menuRef.current, { visibility: "visible" })
                .fromTo(
                    menuRef.current,
                    { x: "100%", opacity: 0 },
                    { x: 0, opacity: 1, duration: 0.5 }
                )
                .fromTo(
                    linksRef.current,
                    { x: 150, opacity: 0 },
                    { x: 0, opacity: 1, duration: 0.5, stagger: 0.15 },
                    "-=0.5"
                );

            document.body.classList.add("no-scroll");
        } else {
            timeline
                .to(linksRef.current, {
                    x: 150,
                    opacity: 0,
                    duration: 0.5,
                    stagger: 0.15,
                })
                .to(
                    menuRef.current,
                    {
                        x: 50,
                        opacity: 0,
                        duration: 0.5,
                    },
                    "-=0.3"
                )
                .set(menuRef.current, {
                    visibility: "hidden",
                });

            document.body.classList.remove("no-scroll");
        }

        return () => {
            document.body.classList.remove("no-scroll");
            timeline.kill();
        };
    }, [open]);

    const handleLinkClick = () => {
        setOpen(false);
    };

    return (
        <div>
            <div className="menu-btn" onClick={() => setOpen((prev) => !prev)} aria-label="Toggle mobile menu">
                <span className={`hm-icon ${open ? 'open' : ''}`} />
                <span className={`hm-icon hm-icon-middle ${open ? 'open' : ''}`} />
                <span className={`hm-icon ${open ? 'open' : ''}`} />
            </div>

            <div ref={menuRef} className="mobile-menu-wrapper rts-fs-menu" >
                <ul className="navbar-nav">
                    {headerData.map((item, index) => (
                        <li
                            key={index}
                            className="menu-item"
                            ref={(el) => (linksRef.current[index] = el)}
                        >
                            <Link href={item.href} onClick={handleLinkClick}>{item.text}</Link>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default MobileMenu;