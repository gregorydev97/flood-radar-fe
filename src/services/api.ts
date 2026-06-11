import { getAccessToken } from "../storage/token-storage";

const API_URL = process.env.EXPO_PUBLIC_API_URL;

if (!API_URL) {
  throw new Error('EXPO_PUBLIC_API_URL is not defined');
}

type LoginRequest = {
  email: string;
  password: string;
};

type LoginResponse = {
  accessToken: string;
  user: {
    id: string;
    name: string;
    email: string;
    authProvider: string;
    createdAt: string;
  };
};

type MeResponse = {
  sub: string;
  email: string;
  iat?: number;
  exp?: number;
};

export async function login(loginData: LoginRequest): Promise<LoginResponse> {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(loginData),
  });

  if (!response.ok) {
    throw new Error('Invalid email or password');
  }

  const data = (await response.json()) as LoginResponse;

  return data;
}

export async function getMe(): Promise<MeResponse> {
  const accessToken = await getAccessToken();

  if (!accessToken) {
    throw new Error('No hay token guardado');
  }

  const response = await fetch(`${API_URL}/auth/me`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!response.ok) {
    throw new Error('No se pudo obtener el usuario autenticado');
  }

  const data = (await response.json()) as MeResponse;

  return data;
}