import type { Report } from '../types/report';

const API_URL = process.env.EXPO_PUBLIC_API_URL;

export async function getReports(): Promise<Report[]> {
  if (!API_URL) {
    throw new Error("EXPO_PUBLIC_API_URL no está configurada.");
  }

  const response = await fetch(
    `${API_URL}/reports`,
  );

  if (!response.ok) {
    throw new Error(
      'No se pudieron obtener los reportes.',
    );
  }

  const data: Report[] = await response.json();

  return data;
}