import axios from 'axios';

const API_URL = 'http://localhost:8082/api/semestres';

export const listSemestres = () => {
    return axios.get(API_URL);
};
