import axios from 'axios';
import { seedData } from '../data/seedData';
const STORAGE_KEY = 'educore-crm-data';
const fileClient = axios.create({ baseURL: '/' });
const clone = (value) => JSON.parse(JSON.stringify(value));
const load = async () => {
  const cached = localStorage.getItem(STORAGE_KEY);
  if (cached) return JSON.parse(cached);
  try {
    const { data } = await fileClient.get('data/enquiryData.json');
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return data;
  } catch {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seedData));
    return clone(seedData);
  }
};
const save = (data) => { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); return data; };
export const localDataApi = {
  async getAll() { return clone(await load()); },
  async create(collection, payload) { const data = await load(); data[collection].unshift(payload); save(data); return clone(payload); },
  async update(collection, id, payload) { const data = await load(); data[collection] = data[collection].map((item) => (item.id === id ? { ...item, ...payload } : item)); save(data); return clone(data[collection].find((item) => item.id === id)); },
  async remove(collection, id) { const data = await load(); data[collection] = data[collection].filter((item) => item.id !== id); if (collection === 'enquiries') data.followUps = data.followUps.filter((item) => item.enquiryId !== id); save(data); return id; },
  async updateSettings(payload) { const data = await load(); data.settings = { ...data.settings, ...payload }; save(data); return clone(data.settings); },
};
