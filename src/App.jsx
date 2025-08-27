import Header from './component/Header'
import Student from './component/Student'

function App() {
  const students = [
  { name: 'Roy', grade: 'A' },
  { name: 'Anna', grade: 'A' },
  { name: 'Sam', grade: 'B' }
];
  return (
    <>
      <Header/>
        {students.map((s, i) => (
        <center><Student key={i} student={s} /></center>

      ))}
    </>
  )
}
export default App