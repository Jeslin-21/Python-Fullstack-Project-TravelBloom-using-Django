import axios from 'axios';
const API = axios.create({
    baseURL:
     'https://python-fullstack-project-travelbloom.onrender.com/api/'
   
});
export default API;