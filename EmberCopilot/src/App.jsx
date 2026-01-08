import React from 'react'
import Navbar from "./components/Navbar"
import Hero from './components/Hero'
import TrustedBy from './components/TrustedBy.jsxTrustedBy'
import EHRIntegrations from './components/EHRIntegrations'
import WhatItAutomates from './components/WhatItAutomates'
import AutomatedPriorAuth from './components/AutomatedPriorAuth'
import SeamlessIntegration from './components/SeamlessIntegration'
import ChargeCapture from './components/ChargeCapture'
import AsSeenInAndSpecialties from './components/AsSeenInAndSpecialties'
import HowWePartner from './components/HowWePartner'
import HowWePartnerSteps from './components/HowWePartnerSteps'
import FAQ from './components/FAQ'
import ReduceCostCTA from './components/ReduceCostCTA'
import Footer from './components/Footer'

const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <TrustedBy />
      <EHRIntegrations />
      <WhatItAutomates />
      <AutomatedPriorAuth />
      <SeamlessIntegration />
      <ChargeCapture />
      <AsSeenInAndSpecialties />
      <HowWePartner />
      <HowWePartnerSteps />
      <FAQ />
      <ReduceCostCTA />
      <Footer />
    </div>
  )
}

export default App