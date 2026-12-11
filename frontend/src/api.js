import axios from "axios";

const API = axios.create({
    baseURL: "https://" + "classnotify-class-announcement-port.vercel.app"
});

export default API;
