import React from 'react'
import SportsSlider from './SportsSlider'
import SEO from '../../components/SEO'
import SportsCollection from './SportsCollection'
import WhyChooseKlmSports from './WhyChooseKlmSports'
import BrandCertification from '../Home/BrandCertification'
import BlogSection from '../../components/BlogSection'
import EnquirySection from '../../components/EnquirySection'

const SportsPage = () => {
  return (
    <div>
      <SEO
        title="Sports Wear"
        description="High-performance sports wear for schools. Comfortable, breathable, and durable for active students."
      />
      <SportsSlider /> 
      <SportsCollection />
      <WhyChooseKlmSports />
      <BrandCertification />

      <BlogSection />
      <EnquirySection
        title="Need Sports Wear?"
        subtitle="High-performance sports uniforms for your school team"
        productCategory="Sport Wear"
      />
    </div>
  )
}

export default SportsPage