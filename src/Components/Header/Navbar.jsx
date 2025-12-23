import React, { useState } from 'react'
import { Images } from '../../assets/Data';
import { menuItem } from '../../assets/Data';
import { IoMenu } from "react-icons/io5";
import { IoMdClose } from "react-icons/io";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const handleMenuOn = () => {
        setIsOpen(true)
    }
    const handleMenuOff = () => {
        setIsOpen(false)
    }

    return (
        <>
            <nav className='absolute top-0 left-0 right-0 px-8 sm:px-18 py-6 flex items-center justify-between'>
                <a href=''><img src={Images.logo} /></a>

                <ul className='hidden md:flex items-center gap-8'>
                    {menuItem.map((value) => {
                        return <li key={value.id}>
                            <a className='text-white font-semibold hover:text-[#4177DC] duration-500' href={value.link}>{value.label}</a>
                        </li>
                    })}
                </ul>
                <div className='inline-block md:hidden cursor-pointer'>
                    <IoMenu onClick={handleMenuOn} size={30} color='white' />
                </div>

            </nav>
            {/* Mobile Menu */}
            <div className={`md:hidden bg-white ${isOpen ? 'fixed w-[300px]' : 'h-0 w-0'} top-0 left-0 bottom-0 overflow-hidden transition-all '`}>
                <div className='flex justify-end cursor-pointer px-6 py-6'>
                    <IoMdClose onClick={handleMenuOff} size={30} />
                </div>

                <ul className='flex flex-col gap-6 items-center pt-20'>
                    {menuItem.map((value) => {
                        return <li key={value.id}>
                            <a onClick={handleMenuOff} className='font-semibold hover:text-[#4177DC] duration-500' href={value.link}>{value.label}</a>
                        </li>
                    })}
                </ul>
            </div >

        </>
    )
}

export default Navbar;