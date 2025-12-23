import React from 'react'
import { Images } from '../../assets/Data';

const Subscription = () => {
    return (
        <>
            <section style={{ backgroundImage: `url(${Images.Offer})` }} className='px-10 sm:px-18 bg-center bg-cover h-auto md:h-[70vh] flex flex-col md:flex-row gap-10 md:gap-0 py-12 overflow-hidden'>
                <div className='flex flex-col justify-center basis-1/2 space-y-6 text-center md:text-left'>
                    <h2 className='text-2xl xs:text-3xl font-semibold text-[#F1F2F3]'>Do You Want To Receive<br />
                        Special Offers?</h2>
                    <p className='text-[#BABEC4] max-w-auto md:max-w-[420px]'>Be the first to receive all the information about our products and new cars by email by subscribing to our mailing list.</p>
                    <button className='bg-[#4177DC] w-40 py-3 rounded-sm text-white cursor-pointer mx-auto md:mx-0'>Subscribe Now</button>
                </div>
                <div className='flex items-center justify-center basis-1/2'>
                    <img className='w-full' src={Images.subscribe} />
                </div>
            </section>
        </>
    )
}

export default Subscription;