import React from 'react'
import oxirgiRasm from "../assets/tel.svg"

const Footer = () => {
  return (
    <div>
      <footer className='max-w-[1900px] m-auto'>
<div className='flex items-center'>
<img src={oxirgiRasm} alt="" className='w-[800px]'/>
<div>
  <h1 className='text-[#4D4D4D] text-[60px]'>The unseen of spending three <br />years at Pixelgrade</h1>
  <p className='text-[#717171]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed <br />sit amet justo ipsum. Sed accumsan quam vitae est varius fringilla. Pellentesque placerat vestibulum lorem sed <br />porta. Nullam mattis tristique iaculis. Nullam pulvinar sit amet risus pretium auctor. Etiam <br />quis massa pulvinar, aliquam quam vitae, tempus sem. Donec elementum pulvinar odio.</p>
  <button className='bg-[#4CAF4F] w-[150px] h-[60px] text-white mt-[20px]'>Learn More</button>
</div>
</div>
      </footer>
    </div>
  )
}

export default Footer