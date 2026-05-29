import axios from "axios";

const API = axios.create({
    baseURL: "https://todo-backend-bzkx.onrender.com/api/tasks",
});

export default API;