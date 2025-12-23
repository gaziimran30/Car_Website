import React from 'react'
import { Images } from '../../assets/Data';

const MoreCar = () => {
    return (
        <>
            <section className='px-8 md:px-18 py-12 bg-[#0A0A0B]'>
                <div className='pb-14 xs:pb-8'>
                    <h2 className='text-3xl font-semibold text-[#F1F2F3] text-center'>More Features</h2>
                </div>
                <div className='relative flex items-center justify-center'>
                    <img className='max-w-full' src={Images.map} />
                    <img className='absolute left-1/2 -translate-x-1/2 mt-7 sm:mt-15 md:mt-25 w-34 xs:w-36 sm:w-42 md:w-auto' src={Images.featured} />
                    <div className='bg-[#404750]/70 absolute top-10 xs:top-32 sm:top-40 md:top-60 left-[8%] xs:left-[22%] sm:left-[25%] md:left-[35%] px-5 py-2 rounded-xl text-center'>
                        <h6 className='text-[#F1F2F3] text-xl font-semibold'>800V</h6>
                        <p className='text-[#F1F2F3] w-20'>Turbo Charging</p>
                    </div>
                    <div className='bg-[#404750]/70 absolute top-[34%] xs:top-[40%] sm:top-[46%] right-[10%] xs:right-[25%] sm:right-[29%] md:right-[37%] px-5 py-2 rounded-xl text-center'>
                        <h6 className='text-[#F1F2F3] text-xl font-semibold'>350</h6>
                        <p className='text-[#F1F2F3] w-15'>Km Range</p>
                    </div>
                    <div className='bg-[#404750]/70 absolute bottom-[6%] xs:bottom-[18%] md:bottom-[25%] left-[15%] xs:left-[25%] sm:left-[27%] md:left-[38%] px-5 py-2 rounded-xl text-center'>
                        <h6 className='text-[#F1F2F3] text-xl font-semibold'>480</h6>
                        <p className='text-[#F1F2F3] w-15'>Km Travel</p>
                    </div>
                </div>
            </section>
        </>
    )
}

export default MoreCar;