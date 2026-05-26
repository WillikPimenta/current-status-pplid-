import axios from "axios";

import { mockIncidents } from "../data/mockIncidents";
import { mockMaintenances } from "../data/mockMaintenances";
import { mockServices } from "../data/mockServices";


const API_BASE_URL = "http://localhost:8000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 5000,
});

export async function getServices() {
  const response = await api.get("/services/");
  return response.data;
}

export async function getIncidents() {
  const response = await api.get("/incidents/");
  return response.data;
}

export async function getMaintenances() {
  const response = await api.get("/maintenances/");
  return response.data;
}

export async function getStatusData() {
  try {
    const [services, incidents, maintenances] = await Promise.all([
      getServices(),
      getIncidents(),
      getMaintenances(),
    ]);

    return {
      services,
      incidents,
      maintenances,
      isUsingMockData: false,
    };
  } catch (error) {
    console.warn("API indisponivel. Usando dados locais de demonstracao.", error);
    return {
      services: mockServices,
      incidents: mockIncidents,
      maintenances: mockMaintenances,
      isUsingMockData: true,
    };
  }
}
