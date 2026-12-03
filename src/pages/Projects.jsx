import React from 'react'
import FutureProjectsHero from '../components/projects/FutureProjectsHero'
import FlagshipProject from '../components/projects/FlagshipProject'
import ProjectFocusAreas from '../components/projects/ProjectFocusAreas'
import HowToContribute from '../components/projects/HowToContribute'
import OurCommitment from '../components/projects/OurCommitment'

const Projects = () => {
  return (
    <div>
      <FutureProjectsHero/>
      <FlagshipProject/>
      <ProjectFocusAreas/>
      <HowToContribute/>
      <OurCommitment/>
    </div>
  )
}

export default Projects
