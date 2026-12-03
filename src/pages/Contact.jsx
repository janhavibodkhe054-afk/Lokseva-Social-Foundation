import React from 'react'
import ContactHero from '../components/contact/ContactHero'
import ContactInformation from '../components/contact/ContactInformation'
import ContactForm from '../components/contact/ContactForm'
import ContactMap from '../components/contact/ContactMap'

const Contact = () => {
  return (
    <div>
      <ContactHero/>
      <ContactForm/>
      <ContactMap/>
      {/* <ContactInformation/> */}
    </div>
  )
}

export default Contact
