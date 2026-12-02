import React from 'react'
import ProductHeroSection  from '../Components/productHeroSection.jsx'
import MostPopularProducts from '../Components/PopularProducts.jsx'
import MoreProducts from '../Components/moreProduct.jsx'
import { Helmet } from 'react-helmet-async'

const Product = () => {
  return (
    <>
      <Helmet>
        <title>MSB Energy - Products</title>
        <meta name="description" content="Explore our range of energy products and solutions." />
      </Helmet>
      <ProductHeroSection/>
      <MostPopularProducts/>
      <MoreProducts/>
    </>
  )
}

export default Product