import React from 'react'
import assets from '../assets/assets'
import Title from './Title'
import ServiceCard from './ServiceCard'
import { motion } from 'motion/react'

const Services = () => {

  const serviceData = [
    {
      title:'Raise Smart Capital',
      description:'Create your investor-ready profile and pitch to investors actively looking for startups like yours...',
      icon:assets.ads_icon,
    },
      {
      title:'Discover High-Potential Startups',
      description:'Explore curated founders, filter by industry, stage, and ticket size — invest with confidence...',
      icon:assets.marketing_icon,
    },
      {
      title:'Content writing',
      description:'We connect founders and investors based on goals, stage, and investment thesis...',
      icon:assets.content_icon,
    },
      {
      title:'Build Trusted Connections',
      description:'Track engagement, manage visibility, and connect professionally in one platform...',
      icon:assets.social_icon,
    }
  ]
  return (
    <motion.div 
    initial="hidden"
    whileInView="visible"
    transition={{staggerChildren:0.2}}
    viewport={{once:true}}
    id='services' className='relative flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-32 text-gray-700 dark:text-white'>
          <img src={assets.bgImage2} alt="" className='absolute -z-30 -top-72 -left-72 dark:hidden'/>
        <Title
        title="How can we help?"
        desc="From strategy to execution, we craft digital solutions that move your business forward."
      />
       <div className=' md:grid-cols-2 grid grid-cols-1 w-full gap-6 items-stretch '>
          {
            serviceData.map((service,index)=>(
              <ServiceCard  key={index} service={service} index={index}/>
            ) 
          )}
       </div>
    </motion.div>
  )
}

export default Services
  