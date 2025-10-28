import React from 'react'

const links = [
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "education", label: "Education" },
    { id: "contact", label: "Contact" },
]

const Navbar = () => {
    function scrollTo(id){
        const el = document.getElementById(id)
        if(el) el.scrollIntoView({behavior:"smooth", block:"start"})
    }

  return (
    <header className='navbar'>
      <div className='nav-inner'>
        <div className='brand'>VENKATARAJESH CHAVA</div>
        <nav className='nav-links' aria-label='Main navigation'>
            {links.map(l => (
                <button key={l.id} onClick={()=>scrollTo(l.id)}>{l.label}</button>
            ))}
        </nav>
      </div>
    </header>
  )
}

export default Navbar
