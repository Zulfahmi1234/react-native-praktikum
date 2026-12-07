import axios, { AxiosError, AxiosInstance } from 'axios';
const api: AxiosInstance = axios.create({
baseURL: 'https://fakestoreapi.com',
timeout: 10000,
headers: {
'Content-Type': 'application/json',
},
});
api.interceptors.response.use(
(response) => response,
(error: AxiosError) => {
console.log(
'[Axios Error]',
error.response?.status || error.code || error.message
);
return Promise.reject(error); // Wajib agar blok catch di komponen tetap berjalan
}
);
export default api;