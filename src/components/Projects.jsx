import React from 'react'

const projects = [
  {
    title: "Todo App",
    desc: [
      'Built responsive task management UI with add/edit/delete/filter.',
      'Used React Hooks and localStorage for persistence.',
      'Reusable components and modular CSS.'
    ],
    github:"https://github.com/chavavrajesh1/todo-app.git",
    live: 'https://todoapp-chi-eosin.vercel.app'
  },
  {
    title: "Jobby App",
    desc: [
      'Job listing UI with mock authentication & protected routes.',
      'React Router for navigation and conditional rendering.',
      'Mock API integration for listing data.'
    ],
    github: 'https://github.com/chavavrajesh1/jobby_app.git',
    live: 'https://jobbyapp-tau.vercel.app'
  }
]

const Projects = () => {
  return (
    <section id="projects" className="section">
      <h2>Projects</h2>
      <div className='card'>
        {projects.map(p=>(
          <div key={p.title} className='project'>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <h3 style={{margin:0}}>{p.title}</h3>
              <div> 
                <a className='btn' href={p.github} target='_blank' rel='noreferrer'>GitHub</a>
                {p.live !== "#" && <a className='btn btn-outline' href={p.live} target='_blank' rel='noreferrer' style={{marginLeft:8}}>Live</a>}
              </div>
            </div>
            <ul>
              {p.desc.map((d,i)=><li key={i} style={{color:"#475569"}}>{d}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects
