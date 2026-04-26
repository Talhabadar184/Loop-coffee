'use client'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Coffeequality from './components/Coffeequality'
import Caffeelocations from './components/Caffeelocations'
import Footer from './components/Footer'

export default function Home() {
  
    return (
     <div className="bg-[#030712] min-h-screen">
      
      <Hero/>
      <Coffeequality/>
      <Caffeelocations/>
      {/* <Features/> */}
      
     </div>
   )
}