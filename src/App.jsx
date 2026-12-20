import { useEffect, useState } from 'react';
import './App.css'
import axios from 'axios';

function App(){
  const [students, setStudents] = useState([])
  const [id, setId] = useState('')
  const [name, setName] = useState('')
  const [course, setCourse] = useState('')
  const [isEdit, setIsEdit] = useState(false)
  const [editId, setEditId] = useState('')

  const BASE_URL = 'https://student-management-backend-opbn.onrender.com'

  async function fetchAllStudetnts(){
    const response = await axios.get(`${BASE_URL}/students`)       // axios will act as postman and call API
    const result = response.data
    setStudents(result)
  }

  useEffect(() => {
    fetchAllStudetnts()
  }, [])

  function saveId(event){
    setId(event.target.value)
  }
  function saveName(event){
    setName(event.target.value)
  }
  function saveCourse(event){
    setCourse(event.target.value)
  }


// Upadate Data
  async function submitForm(){
    if(isEdit){
      const response = await axios.put(`${BASE_URL}/students/${editId}`, {id:id, name:name, course:course})
      window.alert(response.data.detail)
    }else{
    const response = await axios.post(`${BASE_URL}/students`, {id:id, name:name, course:course})
    window.alert(response.data.detail)
  }
}

  function editData(s){
    setId(s.id)
    setName(s.name)
    setCourse(s.course)
    setIsEdit(true)
    setEditId(s.id)
  }

  //Delete Data
  async function deleteData(id){
    const response = await axios.delete(`${BASE_URL}/students/${id}`)
    fetchAllStudetnts()
    window.alert(response.data.detail)
  }

  return(
    <div className='container'>
    <h1>Student Management System</h1>
    <form className='student-form'>
      <input type='number' placeholder='ID' onChange={saveId} value={id}/>
      <input type='text' placeholder='Name' onChange={saveName} value={name}/>
      <input type='text' placeholder='Course' onChange={saveCourse} value={course}/>
      <button onClick={submitForm}>{isEdit ? 'Update' : 'Submit'}</button>
    </form>

    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Course</th>
          <th>Edit</th>
          <th>Delete</th>
        </tr>
      </thead>
      <tbody>
        {students.map((s) => {
          return(
            <tr>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.course}</td>
              <td><button className='edit-btn' onClick={() => {editData(s)}}>Edit</button></td>
              <td><button className='delete-btn' onClick={() => {deleteData(s.id)}}>Delete</button></td>
            </tr>
          )
        })}
      </tbody>
    </table>

    </div>
  )
}

export default App;