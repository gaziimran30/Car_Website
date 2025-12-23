import React from 'react'
import { Images } from '../../assets/Data';
import Navbar from './Navbar';
import { RiFlashlightFill } from "react-icons/ri";
import { FaTemperatureQuarter } from "react-icons/fa6";

const Header = () => {
    return (
        <>
            <header style={{ backgroundImage: `url(${Images.home})` }} className='bg-size-[100%_100%] bg-center  h-auto md:h-screen w-full'>
                <Navbar />

                <div className='w-full h-screen flex flex-col items-center justify-center pt-12'>
                    <div className='pb-3 space-y-1 text-center'>
                        <h2 className='text-4xl xs:text-5xl text-white font-semibold pb-2'>Choose The Best Car</h2>
                        <h5 className='text-3xl text-white font-semibold'>Porsche Mission E</h5>
                        <div className='flex gap-3 justify-center'>
                            <RiFlashlightFill size={24} color='#4177DC' />
                            <p className='text-[#BABEC4]'>Electric car</p>
                        </div>
                    </div>
                    <div className='flex items-center justify-center'>
                        <img src={Images.hero} />
                    </div>
                    <div className='flex items-center gap-16 pt-2'>
                        <div className='text-center'>
                            <FaTemperatureQuarter color='white' size={26} className='mx-auto' />
                            <h5 className='text-xl text-white'>24&deg;</h5>
                            <small className='uppercase text-[#808389]'>Temperature</small>
                        </div>
                        <div className='text-center'>
                            <p className='text-white'>Km</p>
                            <h5 className='text-xl text-white'>873</h5>
                            <small className='uppercase text-[#808389]'>Mileage</small>
                        </div>
                        <div className='text-center'>
                            <RiFlashlightFill color='white' size={26} className='mx-auto' />
                            <h5 className='text-xl text-white'>94%</h5>
                            <small className='uppercase text-[#808389]'>Battery</small>
                        </div>
                    </div>
                    <div>
                        <img className='w-25 cursor-pointer' src={Images.button} />
                    </div>
                </div>
            </header>
        </>
    )
}

export default Header;