import React from 'react'
import profile from '../assets/myimage.jpg'

const Hero = () => {
  return (
    <section id='about' className='hero section'>
      <div>
        <h1 className='title'>Hello - I'm <span style={{color:"#0ea5a4"}}>VENKATARAJESH CHAVA</span></h1>
        <p className='lead'>
          Self-taught Frontend Developer transitioning from a non-IT background.
          I build responsive interfaces using HTML, CSS, JavaScript and React.
          Currently learning advanced React patterns and state-management.
        </p>

        <div style={{marginTop:16, display:"flex", gap:8, flexWrap:"wrap"}}>
          <a className="btn" href="mailto:chavavrajesh@gmail.com">Email</a>
          <a className='btn btn-outline' href="https://github.com/chavavrajesh1" target="_blank" rel="noreferrer">GitHub</a>
          <a className='btn btn-outline' href="https://www.linkedin.com/in/venkatarajesh-chava-43aa692b0" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </div>

      <div style={{textAlign:"center"}}>
        <div style={{
          width:120, height:120, borderRadius:12, background:"#f1f5f9", display:"flex", alignItems:"center", justifyContent:"center",
          color:"#9ca3af", fontWeight:700
        }}>
          <img src={profile} alt="VenkataRajesh" className='profile-pic' />
        </div>
      </div>
    </section>
  )
}

export default Hero
