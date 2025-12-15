import React, { useState } from "react";
import "./App.css";
import Login from "./components/Login";
import ProductCard from "./components/ProductCard";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);


  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  
  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

 
  const student = {
    name: "Yesy",
    nim: "4233550045",
    major: "Teknik Informatika",
  };

  const courses = ["Pemrograman React", "Algoritma", "Basis Data"];

  return (
    <div className="App">
      <h1>Belajar JSX di React</h1>

      <div className="student-info">
        <h2>Informasi Mahasiswa</h2>
        <p>Nama: {student.name}</p>
        <p>NIM: {student.nim}</p>
        <p>Jurusan: {student.major}</p>
      </div>

      <div className="courses">
        <h3>Mata Kuliah</h3>
        <ul>
          {courses.map((course, index) => (
            <li key={index}>{course}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
