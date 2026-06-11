import axios from "axios";

const API = "http://localhost:8080/api";

export const getSubjects = async () => (await axios.get(`${API}/subjects`)).data;
export const createSubject = async (data) => (await axios.post(`${API}/subjects`, data)).data;

export const getTasks = async () => (await axios.get(`${API}/tasks`)).data;
export const createTask = async (data) => (await axios.post(`${API}/tasks`, data)).data;

export const getExams = async () => (await axios.get(`${API}/exams`)).data;
export const createExam = async (data) => (await axios.post(`${API}/exams`, data)).data;

export const getRecommendations = async () => (await axios.get(`${API}/recommendations`)).data;
