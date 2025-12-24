import React from 'react'
import UniSlider from './UniSlider'
import SEO from '../../components/SEO'
import UniformSolutions from './UniformSolutions'
import NurseryUniform from './NurseryUniform'
import SeniorUniform from './SeniorUniform'
import BrandCertification from '../Home/BrandCertification'
import BlogSection from '../../components/BlogSection'
import EnquirySection from '../../components/EnquirySection'

const UniformPage = () => {
  return (
    <div>
      <SEO
        title="School Uniforms"
        description="High-quality school uniforms for nursery and senior students. Durable, comfortable, and perfectly stitched."
      />
      <UniSlider />
      <UniformSolutions />
      <NurseryUniform /> 
      <SeniorUniform />
      <BrandCertification /> 
      <BlogSection />
      <EnquirySection
        title="Need School Uniforms?"
        subtitle="Get the best quality uniforms for your school"
        productCategory="Uniforms"
      />
    </div>
  )
}

export default UniformPage