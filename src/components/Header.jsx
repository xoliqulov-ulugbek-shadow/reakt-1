import React from 'react'
import Logo from "../assets/Logo.png"

const Header = () => {
  return (
    <div>
        <header className='max-w-[1400px] m-auto h-[60px]'>
            <nav className='flex justify-between items-center h-[90px]'>
                <img src={Logo} alt="" className='w-[160px]'/>
                <ul className='flex gap-3.5 text-[#4D4D4D] font-medium text-[16px] items-center'>
                    <li><a href="#">Home</a></li>
                    <li><a href="#">Features</a></li>
                    <li><a href="#">Community</a></li>
                    <li><a href="#">Blog</a></li>
                    <li><a href="Pricing"></a></li>
                    <button className='bg-[#4CAF4F] pt-[4.67px] pb-[4.67px] pr-[10.68px] pl-[10.68px] text-[15.34px] font-[500] text-white w-[130px] h-[50px] rounded-[1.34px]'>Register Now</button>
                </ul>
            </nav>
        </header>
    </div>
  )
}

export default Header