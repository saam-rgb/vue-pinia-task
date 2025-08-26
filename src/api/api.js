import axios from "axios"

const api = axios.create({
    baseURL: import.meta.env.VITE_PRODUCT_BASE_URL,
    timeout: 5000,
    timeoutErrorMessage: 'Page timeout'
})

export default api