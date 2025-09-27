import React from 'react'
import '@/styles/components/footer.scss'
import Image from 'next/image'

const otherPagesLinks = [
    { name: 'Home', url: '#' },
    { name: 'About Us', url: '#' },
    { name: 'Services', url: '#' },
    { name: 'Token Sale', url: '#' },
    { name: 'Contact', url: '#' },
]

const quickLinks = [
    { name: 'Privacy Policy', url: '#' },
    { name: 'Term Of Service', url: '#' },
    { name: 'Disclaimer', url: '#' },
    { name: 'Credits', url: '#' },
    { name: 'FAQ', url: '#' },
]

function Footer() {
    return (
        <footer className="footer-section">
            <Image
                src={'/crypto/bg-images/globe-bottom.png'}
                fill
                alt="globe bottom"
                className="globe-bottom"
            />

            <div className="container">
                <div className="row g-4">
                    {/* Logo + Social */}
                    <div className="col-lg-3 col-md-6 d-flex flex-column justify-content-between align-items-start">
                        <div>
                            <div className="footer-logo mb-3">
                                <Image src={'/logo/logo.png'} width={100} height={50} alt="footer= logo"/>
                            </div>
                            <p className="pe-4">Lorem Ipsum, jhdjnfnj <br />Htehiuijnerv</p>
                        </div>
                        <div className="social-icons mt-4">
                            {['facebook', 'instagram', 'twitter'].map((icon) => (
                                <a href="#" key={icon}>
                                    <Image
                                        src={`/icons/${icon}.svg`}
                                        width={40}
                                        height={40}
                                        alt={icon}
                                    />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Other Pages */}
                    <div className="col-lg-2 col-md-6 col-6">
                        <h5>Other Pages</h5>
                        <ul className="footer-links">
                            {otherPagesLinks.map((link, index) => (
                                <li key={index}>
                                    <a href={link.url}>
                                        <Image
                                            src={'/icons/arrow.svg'}
                                            width={10}
                                            height={10}
                                            alt="arrow"
                                        />
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Quick Links */}
                    <div className="col-lg-3 col-md-6 col-6">
                        <h5>Quick Links</h5>
                        <ul className="footer-links">
                            {quickLinks.map((link, index) => (
                                <li key={index}>
                                    <a href={link.url}>
                                        <Image
                                            src={'/icons/arrow.svg'}
                                            width={10}
                                            height={10}
                                            alt="arrow"
                                        />
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div className="col-lg-4 col-md-6">
                        <h5>Newsletter</h5>
                        <p>
                            At habitant maecenas lacus adipiscing non. Accumsan etiam non
                            praesent.
                        </p>
                        <form action="#" className="newsletter-form mt-4">
                            <div className="mb-3">
                                <input
                                    type="email"
                                    className="form-control"
                                    placeholder="Your email address"
                                />
                            </div>
                            <button type="submit" className="btn btn-subscribe">
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                {/* Footer Bottom */}
                <div className="footer-bottom d-flex flex-wrap justify-content-between align-items-center">
                    <div className="mb-2 mb-md-0">
                        <a href="#" className="me-2 d-flex align-items-center gap-2 ">
                            <Image src={'/icons/globe.svg'} width={15} height={15} alt="globe" /> Cestina{' '}
                            <Image src={'/icons/arrow-down.svg'} width={20}  height={20} alt="down arrow" className="ms-5" />
                        </a>
                    </div>
                    <div className="d-flex flex-wrap justify-content-center">
                        {['Privacy Policy', 'Notice at Collection', 'Terms'].map(
                            (text, index) => (
                                <a href="#" className="me-4" key={index}>
                                    {text}
                                </a>
                            )
                        )}
                        <span>Copyright © 2023 Atlassian</span>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
