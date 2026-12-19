import { useState, useEffect } from 'react'

function App() {
  const [page, setPage] = useState('dashboard')
  const [tasks, setTasks] = useState(() => JSON.parse(localStorage.getItem('preptrack') || '[]'))
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('Aptitude')

  useEffect(() => { localStorage.setItem('preptrack', JSON.stringify(tasks)) }, [tasks])

  const addTask = () => {
    if(!title) return
    setTasks([...tasks, { id: Date.now(), title, category, done: false }])
    setTitle('')
  }
  const toggle = (id) => setTasks(tasks.map(t => t.id===id ? {...t, done:!t.done} : t))
  const del = (id) => setTasks(tasks.filter(t => t.id!==id))

  const count = (cat) => tasks.filter(t=>t.category===cat).length
  const doneCount = (cat) => tasks.filter(t=>t.category===cat && t.done).length
  const totalDone = tasks.filter(t=>t.done).length
  const progress = tasks.length ? Math.round(totalDone/tasks.length*100) : 0

  const menu = ['dashboard','Aptitude','Coding','Technical','Interview','Planner','Analytics']

  return (
    <div style={{ display:'flex', fontFamily:'Arial', minHeight:'100vh', background:'#f5f7fa' }}>
      <div style={{ width:'220px', background:'#1e293b', color:'white', padding:'20px' }}>
        <h2>🎯 PrepTrack</h2>
        {menu.map(m=>(
          <div key={m} onClick={()=>setPage(m)} style={{ padding:'12px', cursor:'pointer', background: page===m ? '#3b82f6':'transparent', borderRadius:'8px', marginBottom:'5px', textTransform:'capitalize' }}>{m}</div>
        ))}
        <p style={{ fontSize:'12px', color:'#94a3b8', marginTop:'30px' }}>MERN • Placement Prep</p>
      </div>

      <div style={{ flex:1, padding:'30px' }}>
        {page==='dashboard' && (
          <div>
            <h1>Dashboard</h1>
            <p>Overall Progress: <b>{progress}%</b> ({totalDone}/{tasks.length} tasks done)</p>
            <div style={{ background:'#fff', padding:'15px', borderRadius:'10px', marginBottom:'15px' }}>
              <div style={{ background:'#e5e7eb', height:'20px', borderRadius:'10px' }}>
                <div style={{ background:'#22c55e', width: progress+'%', height:'20px', borderRadius:'10px' }}></div>
              </div>
            </div>
            <div style={{ display:'flex', gap:'15px', flexWrap:'wrap' }}>
              {['Aptitude','Coding','Technical','Interview'].map(c=>(
                <div key={c} style={{ background:'#fff', padding:'20px', borderRadius:'10px', minWidth:'140px' }}>
                  <h3>{c}</h3><p>{doneCount(c)} / {count(c)} done</p>
                  <button onClick={()=>setPage(c)} style={{ padding:'6px 12px', cursor:'pointer' }}>Open →</button>
                </div>
              ))}
            </div>
            <h3 style={{ marginTop:'25px' }}>Upcoming / Pending Tasks</h3>
            {tasks.filter(t=>!t.done).slice(0,5).map(t=><p key={t.id}>⏳ {t.title} - {t.category}</p>)}
            {tasks.filter(t=>!t.done).length===0 && <p>No pending tasks! Add one in Planner 🎉</p>}
          </div>
        )}

        {['Aptitude','Coding','Technical','Interview'].includes(page) && (
          <div>
            <h1>{page} Preparation</h1>
            <p>{page==='Aptitude' && 'Quant • Logical Reasoning • Verbal Ability'}
               {page==='Coding' && 'Python • Java • SQL • DSA - Arrays, Strings, Sorting, Searching'}
               {page==='Technical' && 'DBMS • OS • CN • OOP • SE'}
               {page==='Interview' && 'HR • Technical • Self-Intro • Common Questions'}</p>
            <input value={title} onChange={e=>setTitle(e.target.value)} placeholder={`Add ${page} topic / task...`} style={{ padding:'10px', width:'300px' }} />
            <button onClick={()=>{ setCategory(page); addTask() }} style={{ padding:'10px 15px', marginLeft:'10px', cursor:'pointer' }}>Add Task</button>
            {tasks.filter(t=>t.category===page).map(t=>(
              <div key={t.id} style={{ background:'#fff', padding:'12px', marginTop:'10px', borderRadius:'8px', display:'flex', justifyContent:'space-between' }}>
                <span style={{ textDecoration: t.done?'line-through':'none' }}>{t.done?'✅':'⬜'} {t.title}</span>
                <span><button onClick={()=>toggle(t.id)} style={{ marginRight:'8px' }}>{t.done?'Undo':'Done'}</button><button onClick={()=>del(t.id)}>Delete</button></span>
              </div>
            ))}
          </div>
        )}

        {page==='Planner' && (
          <div>
            <h1>📅 Daily Study Planner</h1>
            <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Today's goal..." style={{ padding:'10px', width:'300px' }} />
            <select value={category} onChange={e=>setCategory(e.target.value)} style={{ padding:'10px', marginLeft:'10px' }}>
              <option>Aptitude</option><option>Coding</option><option>Technical</option><option>Interview</option>
            </select>
            <button onClick={addTask} style={{ padding:'10px 15px', marginLeft:'10px' }}>Add Goal</button>
            {tasks.map(t=>(
              <div key={t.id} style={{ background:'#fff', padding:'12px', marginTop:'10px', borderRadius:'8px', display:'flex', justifyContent:'space-between' }}>
                <span style={{ textDecoration: t.done?'line-through':'none' }}>{t.title} - <b>{t.category}</b></span>
                <span><button onClick={()=>toggle(t.id)} style={{ marginRight:'8px' }}>{t.done?'Undo':'Complete'}</button><button onClick={()=>del(t.id)}>Delete</button></span>
              </div>
            ))}
          </div>
        )}

        {page==='Analytics' && (
          <div>
            <h1>📊 Performance Analytics</h1>
            <p>Overall: <b>{progress}%</b></p>
            {['Aptitude','Coding','Technical','Interview'].map(c=>{
              const p = count(c) ? Math.round(doneCount(c)/count(c)*100) : 0
              return <div key={c} style={{ marginBottom:'15px' }}><b>{c}: {p}%</b><div style={{ background:'#e5e7eb', height:'18px', borderRadius:'10px' }}><div style={{ background:'#3b82f6', width:p+'%', height:'18px', borderRadius:'10px' }}></div></div></div>
            })}
            <p>Total Tasks: {tasks.length} | Completed: {totalDone} | Pending: {tasks.length-totalDone}</p>
          </div>
        )}
      </div>
    </div>
  )
}
export default App
