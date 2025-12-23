import React from 'react'
import { Images } from '../../assets/Data';

const FutureTechnology = () => {
    return (
        <>
            <section className='px-8 sm:px-18 py-20 bg-[#0A0A0B] grid grid-cols-1 md:grid-cols-2 items-center gap-14'>
                <div className='relative'>
                    <img className='w-full' src={Images.futureImg} />
                    <div className='bg-[#404750]/70 absolute -bottom-10 right-0 px-8 py-3 text-center rounded-xl'>
                        <h6 className='text-[#F1F2F3] text-xl font-semibold'>2.500+</h6>
                        <p className='text-[#F1F2F3] w-40'>Supercharges placed along popular routes</p>
                    </div>
                </div>
                <div className='space-y-6'>
                    <h2 className='text-3xl font-semibold text-[#F1F2F3]'>Machines With <br />Future Technology</h2>
                    <p className='text-[#F1F2F3]'>See the future with high-performance electric cars produced by renowned brands. They feature futuristic builds and designs with new and innovative platforms that last a long time.</p>
                    <button className='bg-[#4177DC] px-8 py-3 rounded-sm text-lg text-[#F1F2F3] cursor-pointer' type='button'>Know More</button>
                </div>
            </section>
        </>
    )
}

export default FutureTechnology;