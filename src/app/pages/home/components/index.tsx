import React from 'react'
import Banner from './banner'
import Process from './process'
import Technologies from './technologies'
import ContactForm from './form'

const homepage = () => {
  return (
    <div>
        <Banner />
        <Process/>
        <Technologies/>
        <ContactForm/>
    </div>
  )
}

export default homepage