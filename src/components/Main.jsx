import React from 'react'
import Odam from "../assets/Illustration.svg"
import rasmIcon from "../assets/Uzun-rasm.svg"
import kirisa from "../assets/Qichu.svg"

const Main = () => {
  return (
    <div>
      <main className='max-w-[1400px] m-auto'>
        <div className='flex justify-between items-center mt-[50px]'>
          <div>
            <h1 className='text-[#4D4D4D] text-[71.37px] font-[700]'>Lessons and insights <br /><span className='text-[72px] text-[#4CAF4F] font-[600] hover:text-[#1b6a1d] transition-all duration-500'>from 8 years</span></h1>
            <p className='text-[#717171]'>Where to grow your business as a photographer: site or social media?</p>
            <button className='w-[140px] bg-[#4CAF4F] h-[50px] text-white text-[20px] mt-[10px]'>Register</button>
          </div>
          <img src={Odam} alt="" className='w-[500px]'/>
        </div>
        <div className='flex flex-col items-center justify-center gap-3'>
       <h1 className='text-[42.02px] text-[#4D4D4D]'>Our Clients</h1>
        <p className='text-[#717171]'>We have been working with some Fortune 500+ clients</p>
        <img src={rasmIcon} alt="" className='w-[900px]'/>
        </div>
 
 <img src={kirisa} alt="" className='w-[2000px]'/>
      </main>
    </div>
  )
}

export default Main