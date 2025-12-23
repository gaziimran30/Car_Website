import React from 'react'
import { Images } from '../../assets/Data';
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FiTwitter } from "react-icons/fi";

const Footer = () => {
    return (
        <>
            <footer style={{ backgroundImage: `url(${Images.Footer})` }} className='bg-cover bg-center sm:bg-start px-8 xs:px-18 py-6'>
                <div className='grid grid-cols-1 xs:grid-cols-2 md:grid-cols-4 gap-8 items-start pt-10'>
                    <div className='space-y-4'>
                        <img src={Images.Footer_logo} />
                        <p className='text-[#BABEC4]'>We offer the best electric cars of the most recognized brands in the world.</p>
                    </div>
                    <div className='text-left xs:text-center'>
                        <div className='text-left inline-block space-y-4'>
                            <h3 className='text-xl font-semibold text-[#F1F2F3]'>Company</h3>
                            <a href=''><p className='text-[#BABEC4]'>About</p></a>
                            <a href=''><p className='text-[#BABEC4]'>Cars</p></a>
                            <a href=''><p className='text-[#BABEC4]'>History</p></a>
                            <a href=''><p className='text-[#BABEC4]'>Shop</p></a>
                        </div>
                    </div>
                    <div className='text-left md:text-center space-y-4'>
                        <div className='text-left inline-block space-y-4'>
                            <h3 className='text-xl font-semibold text-[#F1F2F3]'>Information</h3>
                            <a href=''><p className='text-[#BABEC4]'>Request a quote</p></a>
                            <a href=''><p className='text-[#BABEC4]'>Find a dealer</p></a>
                            <a href=''><p className='text-[#BABEC4]'>Contact us</p></a>
                            <a href=''><p className='text-[#BABEC4]'>Services</p></a>
                        </div>
                    </div>
                    <div className='text-left xs:text-center space-y-4'>
                        <h3 className='text-xl font-semibold text-[#F1F2F3]'>Follow us</h3>
                        <div className='flex items-center gap-6 justify-start xs:justify-center'>
                            <a href=''><FaFacebookF size={24} color='white' /></a>
                            <a href=''><FaInstagram size={24} color='white' /></a>
                            <a href=''><FiTwitter size={24} color='white' /></a>
                        </div>
                    </div>
                </div>
                <p className='text-[#BABEC4] text-center mt-20'>Build By Gazi Imran Hossen</p>
            </footer>
        </>
    )
}

export default Footer;