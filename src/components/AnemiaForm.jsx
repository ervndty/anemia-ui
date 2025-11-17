import React, { useState } from 'react'
import { submitPrediction } from '../services/api'

function AnemiaForm() {
  const [formData, setFormData] = useState({
    gender: 'male',
    hemoglobin: '',
    mch: '',
    mchc: '',
    mcv: '',
    hb_mcv_ratio: ''
  })

  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    // Clear previous results when form changes
    if (result || error) {
      setResult(null)
      setError(null)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setResult(null)

    try {
      // Validate and convert string values to numbers
      const hemoglobin = parseFloat(formData.hemoglobin)
      const mch = parseFloat(formData.mch)
      const mchc = parseFloat(formData.mchc)
      const mcv = parseFloat(formData.mcv)
      const hb_mcv_ratio = parseFloat(formData.hb_mcv_ratio)
      
      // Check for NaN values
      if (isNaN(hemoglobin) || isNaN(mch) || isNaN(mchc) || isNaN(mcv) || isNaN(hb_mcv_ratio)) {
        throw new Error('Semua field numerik harus diisi dengan angka yang valid')
      }
      
      // Convert gender to number: 0 for male, 1 for female
      const gender = formData.gender === 'male' ? 0 : 1
      
      const payload = {
        gender: gender,
        hemoglobin: hemoglobin,
        mch: mch,
        mchc: mchc,
        mcv: mcv,
        hb_mcv_ratio: hb_mcv_ratio
      }
      
      console.log('Payload being sent:', payload)

      const response = await submitPrediction(payload)
      console.log('Full response:', response)
      console.log('Response data:', response.data)
      console.log('Response status:', response.status)
      
      // Handle different response structures
      let resultData = null
      if (response && response.data) {
        resultData = response.data
      } else if (response) {
        resultData = response
      }
      
      console.log('Result data to set:', resultData)
      
      if (resultData) {
        setResult(resultData)
      } else {
        throw new Error('Tidak ada data yang diterima dari server')
      }
    } catch (err) {
      // Better error message handling
      let errorMessage = 'Terjadi kesalahan saat memproses prediksi'
      
      console.error('Prediction error:', err)
      console.error('Error response:', err.response)
      console.error('Error data:', err.response?.data)
      
      if (err.response) {
        // Server responded with error
        errorMessage = err.response.data?.message || err.response.data?.error || err.message || errorMessage
      } else if (err.message) {
        errorMessage = err.message
      }
      
      setError(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      {/* Jenis Kelamin */}
      <div className="mb-3">
        <label htmlFor="gender" className="form-label">
          Jenis Kelamin <span className="text-danger">*</span>
        </label>
        <select
          className="form-select"
          id="gender"
          name="gender"
          value={formData.gender}
          onChange={handleChange}
          required
        >
          <option value="male">Laki-laki</option>
          <option value="female">Perempuan</option>
        </select>
      </div>

      {/* Hemoglobin */}
      <div className="mb-3">
        <label htmlFor="hemoglobin" className="form-label">
          Hemoglobin (g/dL) <span className="text-danger">*</span>
        </label>
        <input
          type="number"
          className="form-control"
          id="hemoglobin"
          name="hemoglobin"
          value={formData.hemoglobin}
          onChange={handleChange}
          step="0.01"
          placeholder="12"
          required
        />
      </div>

      {/* MCH */}
      <div className="mb-3">
        <label htmlFor="mch" className="form-label">
          MCH - Mean Corpuscular Hemoglobin (pg) <span className="text-danger">*</span>
        </label>
        <input
          type="number"
          className="form-control"
          id="mch"
          name="mch"
          value={formData.mch}
          onChange={handleChange}
          step="0.01"
          placeholder="12"
          required
        />
      </div>

      {/* MCHC */}
      <div className="mb-3">
        <label htmlFor="mchc" className="form-label">
          MCHC - Mean Corpuscular Hemoglobin Concentration (g/dL) <span className="text-danger">*</span>
        </label>
        <input
          type="number"
          className="form-control"
          id="mchc"
          name="mchc"
          value={formData.mchc}
          onChange={handleChange}
          step="0.01"
          placeholder="12"
          required
        />
      </div>

      {/* MCV */}
      <div className="mb-3">
        <label htmlFor="mcv" className="form-label">
          MCV (fL) <span className="text-danger">*</span>
        </label>
        <input
          type="number"
          className="form-control"
          id="mcv"
          name="mcv"
          value={formData.mcv}
          onChange={handleChange}
          step="0.01"
          placeholder="12"
          required
        />
      </div>

      {/* HB/MCV Ratio */}
      <div className="mb-3">
        <label htmlFor="hb_mcv_ratio" className="form-label">
          HB/MCV Ratio <span className="text-danger">*</span>
        </label>
        <input
          type="number"
          className="form-control"
          id="hb_mcv_ratio"
          name="hb_mcv_ratio"
          value={formData.hb_mcv_ratio}
          onChange={handleChange}
          step="0.01"
          placeholder="12"
          required
        />
      </div>

      {/* Submit Button */}
      <div className="d-grid">
        <button
          type="submit"
          className="btn btn-primary btn-lg"
          disabled={loading}
        >
          {loading ? (
            <>
              <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
              Memproses...
            </>
          ) : (
            'Prediksi'
          )}
        </button>
      </div>

      {/* Error Message */}
      {error && (
        <div className="alert alert-danger mt-3" role="alert">
          <strong>Error:</strong> {error}
        </div>
      )}

      {/* Success Result */}
      {result && Object.keys(result).length > 0 && (
        <div className="alert alert-success mt-3" role="alert">
          <h5 className="alert-heading">Hasil Prediksi</h5>
          <div className="mt-2">
            {result.prediction !== undefined && result.prediction !== null ? (
              <>
                <p className="mb-2">
                  <strong>Status:</strong>{' '}
                  {(() => {
                    // Logic: 1 = Anemia, 0 = Tidak Anemia
                    // Priority: use prediction_raw if available, otherwise use prediction
                    let valueToCheck = null;
                    
                    if (result.prediction_raw !== undefined && result.prediction_raw !== null) {
                      valueToCheck = result.prediction_raw;
                    } else if (result.prediction !== undefined && result.prediction !== null) {
                      valueToCheck = result.prediction;
                    }
                    
                    // Convert to number for consistent comparison
                    const numValue = Number(valueToCheck);
                    
                    // Determine status: 1 = Anemia, 0 = Tidak Anemia
                    const isAnemia = numValue === 1 || valueToCheck === 'ya' || valueToCheck === '1';
                    
                    const status = isAnemia ? 'Anemia' : 'Tidak Anemia';
                    const badgeClass = isAnemia ? 'bg-danger' : 'bg-success';
                    
                    return (
                      <span className={`badge ${badgeClass} fs-6`}>
                        {status}
                      </span>
                    );
                  })()}
                </p>
                {(result.prediction_raw !== undefined && result.prediction_raw !== null) && (
                  <p className="mb-0 text-muted small">
                    Nilai prediksi: {result.prediction_raw}
                  </p>
                )}
              </>
            ) : (
              <div>
                <p className="mb-2">Data diterima dari server:</p>
                <pre className="mb-0 bg-light p-2 rounded">{JSON.stringify(result, null, 2)}</pre>
              </div>
            )}
          </div>
        </div>
      )}
    </form>
  )
}

export default AnemiaForm
