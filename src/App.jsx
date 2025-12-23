import React from 'react'
import Header from './Components/Header/Header';
import FutureTechnology from './Components/Future Technology/FutureTechnology';
import PorscheCars from './Components/Porsche Cars/PorscheCars';
import MoreCar from './Components/Map/MoreCar';
import FeaturedCars from './Components/FeaturedCars/FeaturedCars';
import Subscription from './Components/Subscription/Subscription';
import Brands from './Components/Brands/Brands';
import Footer from './Components/Footer/Footer';

const App = () => {
  return (
    <>
      <Header />
      <FutureTechnology />
      <PorscheCars />
      <MoreCar />
      <FeaturedCars />
      <Subscription />
      <Brands />
      <Footer />
    </>
  )
}

export default App;