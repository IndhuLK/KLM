import React from 'react'
import ShoesSlider from './ShoesSlider'
import SEO from '../../components/SEO'
import SchoolShoes from './SchoolShoes'
import FootwearSection from './FootwearSection'
import AuthorizedDistributor from './AuthorizedDistributor'
import BrandCertification from '../Home/BrandCertification'
import BlogSection from '../../components/BlogSection'
import EnquirySection from '../../components/EnquirySection'

const ShoesPage = () => {
  return (
    <div>
      <SEO
        title="Institutional Shoes"
        description="Durable and comfortable school shoes. Authorized distributor for premium footwear brands."
      /> 
      <ShoesSlider />
      <SchoolShoes />
      <FootwearSection />
      <AuthorizedDistributor />
      <BrandCertification />
      <BlogSection /> 
      <EnquirySection
        title="Interested in School Shoes?"
        subtitle="Get a quote for your institution"
        productCategory="Institutional Shoes"
      />
    </div>
  )
}

export default ShoesPage