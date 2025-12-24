import React from 'react'
import FabricSlider from './FabricSlider'
import SEO from '../../components/SEO'
import SchoolUniformFabrics from './SchoolUniformFabrics'
import WovenWithCare from './WovenWithCare'
import TransformingTrust from './TransformingTrust'
import BrandCertification from '../Home/BrandCertification'
import BlogSection from '../../components/BlogSection'
import EnquirySection from '../../components/EnquirySection'

const FabricPage = () => {
  return (
    <div> 
      <SEO
        title="Uniform Fabrics"
        description="Premium quality fabrics for school uniforms. Durable, breathable, and comfortable for all-day wear."
      />
      <FabricSlider />
      <SchoolUniformFabrics />
      <WovenWithCare />
      <TransformingTrust />
      <BrandCertification />
      <BlogSection />
      <EnquirySection
        title="Looking for Uniform Fabrics?"
        subtitle="Premium fabrics for durable school uniforms"
        productCategory="Fabric"
      />
    </div>
  )
}

export default FabricPage