import React from 'react'

const skills = ["HTML5","CSS3","JavaScript (ES6+)","React","Tailwind (basic)","Redux (basic)","Git/GitHub"]

const Skills = () => {
  return (
    <section id="skills" className="section">
      <h2>Skills</h2>
      <div className='card'>
        <div className='skills-list'>
          {skills.map(s=> <span key={s} className='skill'>{s}</span>)}
        </div>
      </div>
    </section>
  )
}

export default Skills
