"use client"
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '@/styles/components/Home/faq.scss';

function Faq() {
    const [faqs, setFaqs] = useState([]);
    const [openItem, setOpenItem] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchFaqData = async () => {
            try {
                const response = await axios.get('https://mocki.io/v1/94cb45d3-da0b-4d55-b874-0afbf87f3fd3');
                const faqArray = response.data.faq;
                setFaqs(faqArray);
            } catch (err) {
                setError('Failed to fetch FAQ data. Please try again later.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchFaqData();
    }, []);

    const handleToggle = (index) => {
        setOpenItem(openItem === index ? null : index);
    };

    if (loading) {
        return <div className="container text-center p-5">Loading FAQs...</div>;
    }

    if (error) {
        return <div className="container text-center p-5 text-danger">{error}</div>;
    }

    return (
        <div className="faq-section section-gap-top-bottom">
            <div className='container'>
                <div className='faq-wrapper'>
                    <div className="row justify-content-center text-center">
                        <div className='col-lg-5'>
                            <div className="faq-header">
                                <h2>Most Trusted Cryptocurrency Platform</h2>
                                <p>
                                    Nec faucibus ut mauris iaculis tristique dolor aliquam. Euismod arcu arcu aliquet laoreet blandit. Nam velit euismod egestas in. Sed purus.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="faq-accordion-wrapper">
                        <div className='faq-accordion'>
                            {faqs.map((item, index) => {
                                const isOpen = openItem === index;
                                return (
                                    <div className={`faq-accordion-item ${isOpen ? 'open' : ''}`} key={index}>
                                        <h5 className='faq-accordion-header' onClick={() => handleToggle(index)}>
                                            <span className='faq-accordion-icon'>{isOpen ? '−' : '+'}</span>
                                            {item.question}
                                        </h5>
                                        <div className='faq-accordion-body'>
                                            <p>{item.answer}</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Faq;