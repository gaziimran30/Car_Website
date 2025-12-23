import React from 'react'
import { Images } from '../../assets/Data'
import { AiOutlineDashboard } from "react-icons/ai";
import { RiFundsBoxLine } from "react-icons/ri";
import { RiChargingPile2Line } from "react-icons/ri";
import { RiShoppingBag2Line } from "react-icons/ri";
import { Pagination, Autoplay } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/autoplay'

const PorscheCars = () => {
    return (
        <>
            <section className='px-8 sm:px-18 py-16 bg-[#0A0A0B]'>
                <div className='text-center py-14'>
                    <h2 className='text-3xl font-semibold text-[#F1F2F3]'>Choose Your Electric Car<br />
                        Of The Porsche Brand</h2>
                </div>
                <div className=''>
                    <Swiper
                        modules={[Pagination, Autoplay]}
                        slidesPerView={1.2}
                        spaceBetween={20}
                        pagination={{ clickable: true }}
                        autoplay={{ delay: 2000 }}
                        loop={true}
                        breakpoints={{
                            768: {
                                slidesPerView: 3,
                                spaceBetween: 50
                            },
                            640: {
                                slidesPerView: 2,
                                spaceBetween: 40
                            },
                            430: {
                                slidesPerView: 1.5,
                                spaceBetween: 40
                            }
                        }}
                    >
                        <SwiperSlide>
                            <div style={{ backgroundImage: `url(${Images.background})`, marginBottom: '40px' }} className='bg-no-repeat bg-center bg-cover p-3 xs:p-6 rounded-3xl relative'>
                                <div className='pb-4'>
                                    <h4 className='text-3xl font-semibold text-[#F1F2F3]'>Porsche</h4>
                                    <p className='text-lg text-[#BABEC4]'>Turbo S</p>
                                </div>
                                <div>
                                    <img className='w-full' src={Images.brand1} />
                                </div>
                                <div className='grid grid-cols-2 gap-1.5 xs:gap-3 pt-5'>
                                    <div className='flex items-center gap-1.5 xs:gap-3'>
                                        <AiOutlineDashboard size={26} color='white' />
                                        <p className='text-base xs:text-lg text-white'>3.7 Sec</p>
                                    </div>
                                    <div className='flex items-center gap-1.5 xs:gap-3'>
                                        <RiFundsBoxLine size={26} color='white' />
                                        <p className='text-base xs:text-lg text-white'>356 Km/h</p>
                                    </div>
                                    <div className='flex items-center gap-1.5 xs:gap-3'>
                                        <RiChargingPile2Line size={26} color='white' />
                                        <p className='text-base xs:text-lg text-white'>Electric</p>
                                    </div>
                                </div>
                                <div className='pt-9'>
                                    <h6 className='text-3xl font-semibold text-white'>$175,900</h6>
                                </div>
                                <div className='absolute bg-[#4177DC] bottom-0 right-0 px-4 xs:px-8 py-2.5 xs:py-5 rounded-tl-3xl rounded-br-3xl'>
                                    <RiShoppingBag2Line size={30} color='white' />
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div style={{ backgroundImage: `url(${Images.background})`, marginBottom: '40px' }} className='bg-no-repeat bg-center bg-cover p-3 xs:p-6 rounded-3xl relative'>
                                <div className='pb-4'>
                                    <h4 className='text-3xl font-semibold text-[#F1F2F3]'>Porsche</h4>
                                    <p className='text-lg text-[#BABEC4]'>Taycan</p>
                                </div>
                                <div>
                                    <img className='w-full' src={Images.brand2} />
                                </div>
                                <div className='grid grid-cols-2 gap-1.5 xs:gap-3 pt-5'>
                                    <div className='flex items-center gap-1.5 xs:gap-3'>
                                        <AiOutlineDashboard size={26} color='white' />
                                        <p className='text-base xs:text-lg text-white'>3.7 Sec</p>
                                    </div>
                                    <div className='flex items-center gap-1.5 xs:gap-3'>
                                        <RiFundsBoxLine size={26} color='white' />
                                        <p className='text-base xs:text-lg text-white'>356 Km/h</p>
                                    </div>
                                    <div className='flex items-center gap-1.5 xs:gap-3'>
                                        <RiChargingPile2Line size={26} color='white' />
                                        <p className='text-base xs:text-lg text-white'>Electric</p>
                                    </div>
                                </div>
                                <div className='pt-9'>
                                    <h6 className='text-3xl font-semibold text-white'>$114,900</h6>
                                </div>
                                <div className='absolute bg-[#4177DC] bottom-0 right-0 px-4 xs:px-8 py-2.5 xs:py-5 rounded-tl-3xl rounded-br-3xl'>
                                    <RiShoppingBag2Line size={30} color='white' />
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div style={{ backgroundImage: `url(${Images.background})`, marginBottom: '40px' }} className='bg-no-repeat bg-center bg-cover p-3 xs:p-6 rounded-3xl relative'>
                                <div className='pb-4'>
                                    <h4 className='text-3xl font-semibold text-[#F1F2F3]'>Porsche</h4>
                                    <p className='text-lg text-[#BABEC4]'>Turbo S Cross</p>
                                </div>
                                <div>
                                    <img className='w-full' src={Images.brand3} />
                                </div>
                                <div className='grid grid-cols-2 gap-1.5 xs:gap-3 pt-5'>
                                    <div className='flex items-center gap-1.5 xs:gap-3'>
                                        <AiOutlineDashboard size={26} color='white' />
                                        <p className='text-base xs:text-lg text-white'>3.7 Sec</p>
                                    </div>
                                    <div className='flex items-center gap-1.5 xs:gap-3'>
                                        <RiFundsBoxLine size={26} color='white' />
                                        <p className='text-base xs:text-lg text-white'>356 Km/h</p>
                                    </div>
                                    <div className='flex items-center gap-1.5 xs:gap-3'>
                                        <RiChargingPile2Line size={26} color='white' />
                                        <p className='text-base xs:text-lg text-white'>Electric</p>
                                    </div>
                                </div>
                                <div className='pt-9'>
                                    <h6 className='text-3xl font-semibold text-white'>$175,900</h6>
                                </div>
                                <div className='absolute bg-[#4177DC] bottom-0 right-0 px-4 xs:px-8 py-2.5 xs:py-5 rounded-tl-3xl rounded-br-3xl'>
                                    <RiShoppingBag2Line size={30} color='white' />
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div style={{ backgroundImage: `url(${Images.background})`, marginBottom: '40px' }} className='bg-no-repeat bg-center bg-cover p-3 xs:p-6 rounded-3xl relative'>
                                <div className='pb-4'>
                                    <h4 className='text-3xl font-semibold text-[#F1F2F3]'>Porsche</h4>
                                    <p className='text-lg text-[#BABEC4]'>Turbo S</p>
                                </div>
                                <div>
                                    <img className='w-full' src={Images.brand1} />
                                </div>
                                <div className='grid grid-cols-2 gap-1.5 xs:gap-3 pt-5'>
                                    <div className='flex items-center gap-1.5 xs:gap-3'>
                                        <AiOutlineDashboard size={26} color='white' />
                                        <p className='text-base xs:text-lg text-white'>3.7 Sec</p>
                                    </div>
                                    <div className='flex items-center gap-1.5 xs:gap-3'>
                                        <RiFundsBoxLine size={26} color='white' />
                                        <p className='text-base xs:text-lg text-white'>356 Km/h</p>
                                    </div>
                                    <div className='flex items-center gap-1.5 xs:gap-3'>
                                        <RiChargingPile2Line size={26} color='white' />
                                        <p className='text-base xs:text-lg text-white'>Electric</p>
                                    </div>
                                </div>
                                <div className='pt-9'>
                                    <h6 className='text-3xl font-semibold text-white'>$175,900</h6>
                                </div>
                                <div className='absolute bg-[#4177DC] bottom-0 right-0 px-4 xs:px-8 py-2.5 xs:py-5 rounded-tl-3xl rounded-br-3xl'>
                                    <RiShoppingBag2Line size={30} color='white' />
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div style={{ backgroundImage: `url(${Images.background})`, marginBottom: '40px' }} className='bg-no-repeat bg-center bg-cover p-3 xs:p-6 rounded-3xl relative'>
                                <div className='pb-4'>
                                    <h4 className='text-3xl font-semibold text-[#F1F2F3]'>Porsche</h4>
                                    <p className='text-lg text-[#BABEC4]'>Taycan</p>
                                </div>
                                <div>
                                    <img className='w-full' src={Images.brand2} />
                                </div>
                                <div className='grid grid-cols-2 gap-1.5 xs:gap-3 pt-5'>
                                    <div className='flex items-center gap-1.5 xs:gap-3'>
                                        <AiOutlineDashboard size={26} color='white' />
                                        <p className='text-base xs:text-lg text-white'>3.7 Sec</p>
                                    </div>
                                    <div className='flex items-center gap-1.5 xs:gap-3'>
                                        <RiFundsBoxLine size={26} color='white' />
                                        <p className='text-base xs:text-lg text-white'>356 Km/h</p>
                                    </div>
                                    <div className='flex items-center gap-1.5 xs:gap-3'>
                                        <RiChargingPile2Line size={26} color='white' />
                                        <p className='text-base xs:text-lg text-white'>Electric</p>
                                    </div>
                                </div>
                                <div className='pt-9'>
                                    <h6 className='text-3xl font-semibold text-white'>$114,900</h6>
                                </div>
                                <div className='absolute bg-[#4177DC] bottom-0 right-0 px-4 xs:px-8 py-2.5 xs:py-5 rounded-tl-3xl rounded-br-3xl'>
                                    <RiShoppingBag2Line size={30} color='white' />
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div style={{ backgroundImage: `url(${Images.background})`, marginBottom: '40px' }} className='bg-no-repeat bg-center bg-cover p-3 xs:p-6 rounded-3xl relative'>
                                <div className='pb-4'>
                                    <h4 className='text-3xl font-semibold text-[#F1F2F3]'>Porsche</h4>
                                    <p className='text-lg text-[#BABEC4]'>Turbo S Cross</p>
                                </div>
                                <div>
                                    <img className='w-full' src={Images.brand3} />
                                </div>
                                <div className='grid grid-cols-2 gap-1.5 xs:gap-3 pt-5'>
                                    <div className='flex items-center gap-1.5 xs:gap-3'>
                                        <AiOutlineDashboard size={26} color='white' />
                                        <p className='text-base xs:text-lg text-white'>3.7 Sec</p>
                                    </div>
                                    <div className='flex items-center gap-1.5 xs:gap-3'>
                                        <RiFundsBoxLine size={26} color='white' />
                                        <p className='text-base xs:text-lg text-white'>356 Km/h</p>
                                    </div>
                                    <div className='flex items-center gap-1.5 xs:gap-3'>
                                        <RiChargingPile2Line size={26} color='white' />
                                        <p className='text-base xs:text-lg text-white'>Electric</p>
                                    </div>
                                </div>
                                <div className='pt-9'>
                                    <h6 className='text-3xl font-semibold text-white'>$175,900</h6>
                                </div>
                                <div className='absolute bg-[#4177DC] bottom-0 right-0 px-4 xs:px-8 py-2.5 xs:py-5 rounded-tl-3xl rounded-br-3xl'>
                                    <RiShoppingBag2Line size={30} color='white' />
                                </div>
                            </div>
                        </SwiperSlide>
                    </Swiper>
                </div>
            </section>
        </>
    )
}

export default PorscheCars;