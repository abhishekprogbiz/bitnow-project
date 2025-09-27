import Image from 'next/image'
import React from 'react'

function Card({ imageSrc, name,subTitle, title, quote }) {
    return (
        <div className="testimonial-card">
            <Image src={'/crypto/testimonial/card-icon.png'} fill alt='card bottom right icon' className='icon' />
            <div className="testimonial-card-body">
                <div className='profile'>
                    <Image
                        src={imageSrc}
                        alt={`Testimonial from ${name}`}
                        width={120}
                        height={120}
                        className="image rounded-circle"
                    />
    
                    <h6>{name}</h6>
                    <span>{subTitle}</span>
                </div>

                <div className='content'>
                    <h6>{title}</h6>
                    <p className='quote'>{quote}</p>
                </div>
            </div>
        </div>
    )
}

export default Card