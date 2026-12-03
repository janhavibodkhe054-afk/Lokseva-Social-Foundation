import React from 'react'
import InitiativesHero from '../components/initiatives/InitiativesHero'
import InitiativesIntro from '../components/initiatives/InitiativesIntro'
import TreePlantation from '../components/initiatives/TreePlantation'
import BloodDonation from '../components/initiatives/BloodDonation'
import EducationalSupport from '../components/initiatives/EducationalSupport'

const Initiative = () => {
  return (
    <div>
      <InitiativesHero/>
      <InitiativesIntro/>
      <TreePlantation/>
      <BloodDonation/>
      <EducationalSupport/>
    </div>
  )
}

export default Initiative
