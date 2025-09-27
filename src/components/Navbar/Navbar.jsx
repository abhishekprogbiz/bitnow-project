"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { headerData } from "./NavData";
import { usePathname } from 'next/navigation';
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MobileMenu from "./MobileMenu";
import "@/styles/components/navbar.scss"
import Button from "../ui/Button/Button";

gsap.registerPlugin(ScrollTrigger);

export const Navbar = ({ is404 = false }) => {
  const [isSticky, setIsSticky] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);

    const handleScroll = () => {
      setIsSticky(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const logoSrc = "/logo/logo.png";
  const logoAlt = "Bitnow logo";

  return (
    <header
      className={`header-area header-one header-sticky ${isClient && isSticky ? "sticky slide-in" : ""
        }`}
    >
      <div className="container">
        <div className="header-container-one">
          <div className="header-wrapper">

            <Link href="/" className="nav-logo">
              <Image
                src={logoSrc}
                width={200}
                height={100}
                alt={logoAlt}
                priority
                fetchPriority="high"
              />
            </Link>

            <div className="header-right">
              <nav className="nav-area">
                <ul className="navbar-nav list-unstyled">

                  {headerData.map((item, index) => (
                    <li
                      key={index}
                      className="menu-item main-nav-on"
                    >
                      <Link
                        href={item.href}
                        className={`nav-link ${isClient && isSticky ? "default-link" : ""
                          }`}
                      >
                        {item.text}
                      </Link>
                    </li>
                  ))}

                  <li className="menu-item">
                    <Button
                      type="button"
                      variant={isClient && isSticky ? "light" : "dark"}
                      className="btn btn-theme"
                    >
                      Let's Talk
                    </Button>
                  </li>
                </ul>
              </nav>
            </div>

            {/* Mobile Menu */}
            <div className="d-block d-md-none">
              <MobileMenu />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};