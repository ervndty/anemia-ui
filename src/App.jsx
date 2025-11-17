import React, { useState } from 'react'
import AnemiaForm from './components/AnemiaForm'
import 'bootstrap/dist/css/bootstrap.min.css'

function App() {
  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card shadow">
            <div className="card-header bg-primary text-white">
              <h3 className="card-title mb-0 text-center">Prediksi Anemia</h3>
            </div>
            <div className="card-body">
              <AnemiaForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
