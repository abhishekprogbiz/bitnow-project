import Image from 'next/image'
import React from 'react'
import '@/styles/elements/cards.scss'

function Card({title,description,image}) {
  return (
    <div className="cryptocard">
      <Image 
        src={image} 
        width={500}
        height={500} 
        alt='crypto platform'
      />
      <div className="overlay text-center">
        <h3 className="title">{title}</h3>
        <p className="description">
          {description}
        </p>
      </div>
    </div>
  )
}

export default Card