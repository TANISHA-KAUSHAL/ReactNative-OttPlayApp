import axios from 'axios';
import { API_BASE_URL } from '@env';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const data = () => {
  return api.get('/?platform=android&menu=Subscription&randomId=7459');
};
