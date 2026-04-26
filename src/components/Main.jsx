import React from 'react'
import peri from '../assets/periferia.jpeg'
const Main = () => {
  return (
    <>
    <strong><h1 className='text-white flex justify-center text-center text-5xl pt-13 md:w-[93%] sm:w-[93%] lg:w-[93%] xl:[93%]'>მოგესალმებით ჩვენო ძვირფასო მომხმარებლებო!</h1></strong>
    <img src={peri} alt="" className='pt-45 w-full ' />
    <strong><p className='text-white flex justify-center text-center text-2xl pt-13 md:w-[94%] sm:w-[95%] lg:w-[96%] xl:[97%]'>აქ თქვენ აღმოაჩენთ მრავალფეროვან პროდუქტებს ერთ სივრცეში — მარტივად, სწრაფად და კომფორტულად.
    ჩვენი მიზანია, რომ თქვენთვის საჭირო ნივთები ერთ ადგილზე მოიყაროს თავი და არჩევანი გახდეს უფრო მარტივი.დაიწყეთ დათვალიერება და იპოვეთ ის, რაც ნამდვილად გჭირდებათ!
    </p></strong>
    </>
    
  )
}

export default Main;