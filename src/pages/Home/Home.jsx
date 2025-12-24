import React from 'react'
import Hero from './Hero'
import SEO from '../../components/SEO'
import InstitutionalUniforms from './InstitutionalUniforms'
import WelcomeSection from './WelcomeSection'
import ThinkingBig from './ThinkingBig'
import BrandCertification from './BrandCertification'
import BlogSection from '../../components/BlogSection'
import Review from './Review'
import EnquirySection from '../../components/EnquirySection'

const Home = () => {
  return (
    <div>
      <SEO
        title="Bulk Bridge - B2B Sourcing Platform"
        description="Bulk Bridge is a strategic intermediary navigating high-volume procurement for corporates and institutions. Your bridge to competitive bulk manufacturer pricing."
      />
      <Hero />
      <InstitutionalUniforms />
      <WelcomeSection /> 
      <ThinkingBig />
      <Review />
      <BrandCertification />
      <BlogSection />
      <EnquirySection
        title="Get in Touch"
        subtitle="Have questions about our products or need a custom quote? We're here to help."
      />
    </div>
  )
}

export default Home