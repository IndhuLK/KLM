import React, { useEffect } from 'react'
import LandingHero from './LandingHero'
import SEO from '../components/SEO'

const LandingPage = () => {
  useEffect(() => {
    document.title = "Reebok School Shoes Distributor";
  }, []);

  return (
    <div>
      <SEO
        title="•	Reebok School Shoes Distributor"
        description="Premium Reebok school shoes for institutions. Durable, comfortable, and available in bulk."
      />
      <LandingHero />
    </div>
  )
}

export default LandingPage