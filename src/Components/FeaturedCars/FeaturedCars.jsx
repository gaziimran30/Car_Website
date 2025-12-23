import React, { useState } from 'react'
import Card from './Card'
// import { featuredAssets } from '../../assets/Data'
// import { SiPorsche } from "react-icons/si";
// import { SiAudi } from "react-icons/si";
// import { SiTesla } from "react-icons/si";
import feature1 from "../../assets/img/featured1.png"
import feature2 from "../../assets/img/featured2.png"
import feature3 from "../../assets/img/featured3.png"
import feature4 from "../../assets/img/featured4.png"
import feature5 from "../../assets/img/featured5.png"

const products = [
    {
        image: feature1,
        label: 'Tesla',
        model: 'Model X',
        price: '$98,900'
    },
    {
        image: feature2,
        label: 'Tesla',
        model: 'Model 3',
        price: '$45,900'
    },
    {
        image: feature3,
        label: 'Audi',
        model: 'E-tron',
        price: '$175,900'
    },
    {
        image: feature4,
        label: 'Porsche',
        model: 'Boxster 987',
        price: '$126,900'
    },
    {
        image: feature5,
        label: 'Porsche',
        model: 'Panamera',
        price: '$126,900'
    },
]

const FeaturedCars = () => {
    const [selectCategory, setSelectCategory] = useState("All")
    // const categories = ["All", <SiTesla size={28} color='white' />, <SiAudi size={28} color='white' />, <SiPorsche size={28} color='white' />];
    const categories = ["All", "Tesla", "Audi", "Porsche"];

    const filterProducts = selectCategory === 'All' ? products : products.filter((p) => p.label === selectCategory)
    return (
        <>
            <section className='px-10 xs:px-18 py-15 bg-[#0A0A0B]'>
                <div className='pb-14 pt-8'>
                    <h2 className='text-3xl font-semibold text-[#F1F2F3] text-center'>Featured Luxury Cars</h2>
                </div>
                <div className='flex items-center justify-center'>
                    <div className='flex gap-4 xs:gap-10'>
                        {categories.map((cart, index) => (
                            <button onClick={() => setSelectCategory(cart)} className={`${cart === selectCategory ? 'bg-[#4177DC]' : 'bg-[#111213]'} font-semibold text-white px-3 py-2.5 rounded-xl cursor-pointer`} key={index}>{cart}</button>
                        ))}
                    </div>
                </div>
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 items-center gap-10 pt-26'>
                    {
                        filterProducts.map((card, index) => (
                            <Card key={index} card={card} />
                        ))
                    }
                </div>
            </section>
        </>
    )
}

export default FeaturedCars;