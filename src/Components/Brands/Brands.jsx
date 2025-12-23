import React from 'react'
import { brands } from '../../assets/Data';

const Brands = () => {
    return (
        <>
            <div className='px-8 sm:px-18 py-10 bg-[#0A0A0B]'>
                <div className='grid grid-cols-3 md:grid-cols-6 items-center gap-10'>
                    <div className='mx-auto'>
                        <img src={brands.logo1} />
                    </div>
                    <div className='mx-auto'>
                        <img src={brands.logo2} />
                    </div>
                    <div className='mx-auto'>
                        <img src={brands.logo3} />
                    </div>
                    <div className='mx-auto'>
                        <img src={brands.logo4} />
                    </div>
                    <div className='mx-auto'>
                        <img src={brands.logo5} />
                    </div>
                    <div className='mx-auto'>
                        <img src={brands.logo6} />
                    </div>
                </div>
            </div>
        </>
    )
}

export default Brands;