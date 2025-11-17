import axios from 'axios'

// Konfigurasi API base URL
// Ubah ini sesuai dengan URL API backend Anda
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://anemia-classification.up.railway.app'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 seconds
})

// Interceptor untuk request
apiClient.interceptors.request.use(
  (config) => {
    // Tambahkan token atau header lainnya jika diperlukan
    // const token = localStorage.getItem('token')
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`
    // }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Interceptor untuk response
apiClient.interceptors.response.use(
  (response) => {
    return response.data
  },
  (error) => {
    // Handle error responses
    if (error.response) {
      // Server responded with error status
      return Promise.reject(error)
    } else if (error.request) {
      // Request was made but no response received
      return Promise.reject(new Error('Tidak ada respons dari server. Pastikan API server berjalan.'))
    } else {
      // Something else happened
      return Promise.reject(error)
    }
  }
)

/**
 * Submit prediction data to API
 * @param {Object} data - Prediction data
 * @param {string} data.gender - Gender (male/female)
 * @param {number} data.hemoglobin - Hemoglobin value
 * @param {number} data.mch - MCH value
 * @param {number} data.mchc - MCHC value
 * @param {number} data.mcv - MCV value
 * @param {number} data.hb_mcv_ratio - HB/MCV Ratio
 * @returns {Promise} API response
 */
export const submitPrediction = async (data) => {
  try {
    // Coba endpoint yang berbeda jika perlu
    // Jika base URL sudah include /predict, gunakan '' atau '/'
    // Jika endpoint adalah /predict, gunakan '/predict'
    // Jika endpoint adalah /api/predict, gunakan '/api/predict'
    const endpoint = import.meta.env.VITE_API_ENDPOINT || '/predict'
    
    const finalEndpoint = endpoint
    
    console.log('Base URL:', API_BASE_URL)
    console.log('Endpoint:', finalEndpoint)
    console.log('Full URL:', `${API_BASE_URL}${finalEndpoint}`)
    console.log('Method: POST')
    console.log('Payload:', data)
    
    const response = await apiClient.post(finalEndpoint, data)
    console.log('API Response status:', response.status)
    console.log('API Response data:', response.data)
    return response
  } catch (error) {
    // Provide more detailed error information
    if (error.response) {
      // Server responded with error status
      const status = error.response.status
      const statusText = error.response.statusText
      const errorData = error.response.data
      
      console.error('API Error Response:', {
        status,
        statusText,
        data: errorData,
        url: error.config?.url
      })
      
      // Create more helpful error message
      if (status === 404) {
        throw new Error(
          `Endpoint tidak ditemukan (404). ` +
          `URL yang dicoba: ${error.config?.baseURL}${error.config?.url}. ` +
          `Pastikan endpoint API sudah benar.`
        )
      }
      
      if (status === 405) {
        // Method Not Allowed - endpoint ada tapi method HTTP salah
        const allowedMethods = error.response.headers?.['allow'] || 'Unknown'
        throw new Error(
          `Method HTTP tidak diizinkan (405). ` +
          `URL: ${error.config?.baseURL}${error.config?.url}. ` +
          `Method yang digunakan: ${error.config?.method?.toUpperCase()}. ` +
          `Method yang diizinkan: ${allowedMethods}. ` +
          `Pastikan endpoint dan method HTTP sudah benar.`
        )
      }
      
      if (status === 422) {
        // Unprocessable Entity - data validation failed
        let errorMessage = 'Data tidak valid (422). '
        
        // Try to extract detailed error messages
        if (errorData) {
          if (errorData.detail) {
            // FastAPI style validation errors
            if (Array.isArray(errorData.detail)) {
              const validationErrors = errorData.detail.map(err => {
                if (err.loc && err.msg) {
                  return `${err.loc.join('.')}: ${err.msg}`
                }
                return JSON.stringify(err)
              }).join('; ')
              errorMessage += validationErrors
            } else if (typeof errorData.detail === 'string') {
              errorMessage += errorData.detail
            } else {
              errorMessage += JSON.stringify(errorData.detail)
            }
          } else if (errorData.message) {
            errorMessage += errorData.message
          } else if (errorData.error) {
            errorMessage += errorData.error
          } else if (typeof errorData === 'string') {
            errorMessage += errorData
          } else {
            errorMessage += JSON.stringify(errorData)
          }
        } else {
          errorMessage += 'Periksa kembali data yang dikirim.'
        }
        
        throw new Error(errorMessage)
      }
      
      throw error
    } else if (error.request) {
      // Request was made but no response received
      throw new Error('Tidak ada respons dari server. Pastikan API server berjalan.')
    } else {
      // Something else happened
      throw error
    }
  }
}

export default apiClient
