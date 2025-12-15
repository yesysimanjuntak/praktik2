import React from "react";
import "./App.css";
import ProductCard from "./components/ProductCard";

function App() {
  const student = {
    name: "Yesy Simanjuntak",
    nim: "4233550045",
    major: "Computer Science",
  };

  const courses = ["Pemrograman React", "Algoritma", "Basis Data"];

  return (
    <div className="App">
      <h1>Belajar JSX di React</h1>

      <div className="student-section">
        <h2>Informasi Mahasiswa</h2>
        <div className="student-card">
          <h3>{student.name}</h3>
          <p><strong>NIM:</strong> {student.nim}</p>
          <p><strong>Jurusan:</strong> {student.major}</p>
        </div>
      </div>

      <div className="courses-section">
        <h2>Mata Kuliah</h2>
        <div className="courses-container">
          {courses.map((course, index) => (
            <div key={index} className="course-card">
              <h3>{course}</h3>
            </div>
          ))}
        </div>
      </div>

      <div className="products">
        <h2>Daftar Produk</h2>

        <ProductCard
          name="Laptop ASUS Vivobook"
          price={8500000}
          isAvailable={true}
        />
        <ProductCard
          name="Mouse Logitech"
          price={250000}
          isAvailable={false}
        />
        <ProductCard
          name="Headset Gaming RGB"
          price={450000}
          isAvailable={true}
        />
      </div>
    </div>
  );
}

export default App;
