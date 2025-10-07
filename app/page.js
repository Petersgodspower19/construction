import React from 'react'
import Hero from './_components/homeComponents/Hero'
import AboutSection from './_components/homeComponents/AboutSection'
import ServicesDesktop from './_components/homeComponents/ServicesDesktop'
import ServiceMobile from './_components/homeComponents/ServiceMobile'
import Stats from './_components/homeComponents/Stats'
import Testimonial from './_components/homeComponents/Testimonial'
import ProjectGallery from './_components/homeComponents/Projects'

function page() {
  return (
    <div>
      <Hero />
      <AboutSection />
      <ServicesDesktop />
      <ServiceMobile />
      <ProjectGallery />
      <Stats />
      <Testimonial />
      
    </div>
  )
}

export default page
