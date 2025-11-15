import axios from 'axios';

const API = "http://localhost:8080";

export const getExercises = () => axios.get(`${API}/exercises`);
export const addExercise = (exercise) => axios.post(`${API}/exercises/add`, null, { 
  params: {
    name: exercise.name,
    muscleGroup: exercise.muscleGroup,
    reps: exercise.reps,
    level: exercise.level
  }
});
export const getTodayExercise = () => axios.get(`${API}/exercises/today`);
export const completeExercise = (username) => axios.post(`${API}/user/complete`, null, { 
  params: { username } 
});
export const getUserStatus = () => axios.get(`${API}/user/status`);

