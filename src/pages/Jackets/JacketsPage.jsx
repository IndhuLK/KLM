import React from 'react'
import JacketsSlider from './JacketsSlider'
import SEO from '../../components/SEO'
import SchoolCollection from './SchoolCollection'
import CommitmentToExcellence from './CommitmentToExcellence'
import BrandCertification from '../Home/BrandCertification'
import BlogSection from '../../components/BlogSection'
import EnquirySection from '../../components/EnquirySection'

const JacketsPage = () => {
  return (
    <div> 
      <SEO
        title="Jackets & Coats"
        description="Warm and durable school jackets and coats. Perfect for winter wear with school branding options."
      />
      <JacketsSlider />
      <SchoolCollection />
      <CommitmentToExcellence />
      <BrandCertification />

      <BlogSection />
      <EnquirySection
        title="Looking for Jackets & Coats?"
        subtitle="Keep your students warm with our premium winter collection"
        productCategory="Jackets & Coats"
      />
    </div>
  )
}

export default JacketsPage