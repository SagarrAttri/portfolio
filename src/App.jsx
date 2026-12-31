import React from 'react'
import Section1 from './components/Hero/section1'
import Section2 from './components/About/Section2'
import Section3 from './components/Skills/Section3'
import QuoteSection from './components/Quote/QuoteSection'
import Section5 from './components/contact/section5'
import Navbar from './components/Hero/Navbar'
import Footer from './components/Footer/Footer'


function App() {
  return (
    <div className="min-h-screen bg-[#faf8f5] text-[#18181b] selection:bg-[#991b1b] selection:text-white">
      <Navbar />
      <Section1 />
      <Section2 />
      <QuoteSection />
      <Section3 />
      <Section5 />
      <Footer />
    </div>
  )
}

export default App