import React from 'react'
import HeroSection from '../components/home/HeroSection'
import AboutFoundation from '../components/home/AboutFoundation'
import OurJourney from '../components/home/OurJourney'
import OurFocusAreas from '../components/home/OurFocusAreas'
import RecentInitiatives from '../components/home/RecentInitiatives'
import FutureVision from '../components/home/FutureVision'
import RecognitionCredibility from '../components/home/RecognitionCredibility'
import CallToAction from '../components/home/CallToAction'

const Home = () => {
  return (
    <div>
      <HeroSection/>
      <AboutFoundation/>
      <OurFocusAreas/>
      <RecentInitiatives/>
      <OurJourney/>
      <RecognitionCredibility/>
      <FutureVision/>
      
      {/* <CallToAction/> */}
    </div>
  )
}

export default Home
