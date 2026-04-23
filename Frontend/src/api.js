import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost/resep-backend/index.php"
});

export default API;