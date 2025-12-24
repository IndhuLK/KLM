import React from 'react'
import SocksSlider from './SocksSlider'
import SEO from '../../components/SEO'
import SchoolSocksSection from './SchoolSocksSection'
import UniformAccessories from './UniformAccessories'
import FunctionalAddOns from './FunctionalAddOns'
import BrandCertification from '../Home/BrandCertification'
import BlogSection from '../../components/BlogSection'
import EnquirySection from '../../components/EnquirySection'

const SocksPage = () => {
  return (
    <div>
      <SEO
        title="Socks & Accessories"
        description="Complete range of school uniform accessories including socks, belts, and ties."
      />
      <SocksSlider />
      <SchoolSocksSection /> 
      <UniformAccessories />
      <FunctionalAddOns />
      <BrandCertification />

      <BlogSection />
      <EnquirySection
        title="Need Socks & Accessories?"
        subtitle="Complete your school uniform with our premium accessories"
        productCategory="Sock & Accessories"
      />
    </div>
  )
}

export default SocksPage