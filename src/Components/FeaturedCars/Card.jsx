import React from 'react'
import { RiShoppingBag2Line } from "react-icons/ri";
import { Images } from '../../assets/Data';

const Card = ({ card }) => {
    return (
        <>
            <div style={{ backgroundImage: `url(${Images.background1})` }} className='bg-cover bg-center px-5 py-4 rounded-2xl h-auto md:h-80 relative'>
                <div className='pb-6'>
                    <h2 className='text-2xl font-semibold text-[#F1F2F3]'>{card.label}</h2>
                    <p className='text-[#BABEC4]'>{card.model}</p>
                </div>
                <div>
                    <img className='w-[85%]' src={card.image} />
                </div>
                <div className='pt-7'>
                    <h3 className='text-2xl font-semibold text-[#F1F2F3]'>{card.price}</h3>
                </div>
                <div className='absolute bg-[#4177DC] bottom-0 right-0 px-4 xs:px-6 py-2.5 xs:py-3 rounded-tl-3xl rounded-br-3xl'>
                    <RiShoppingBag2Line size={30} color='white' />
                </div>
            </div>
        </>
    )
}

export default Card;