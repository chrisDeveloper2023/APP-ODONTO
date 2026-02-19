import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getPacienteMe, loginPaciente } from "./pacienteApi";
import type { PacienteProfile } from "./types";

export type AuthState = {
  isSignedIn: boolean;
  isBootstrapping: boolean;
  token: string | null;
  paciente: PacienteProfile | null;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => void;
};

const AuthContext = createContext<AuthState | null>(null);
const TOKEN_KEY = "odonto_paciente_token";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isSignedIn, setSignedIn] = useState(false);
  const [isBootstrapping, setBootstrapping] = useState(true);
  const [token, setToken] = useState<string | null>(null);
  const [paciente, setPaciente] = useState<PacienteProfile | null>(null);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const storedToken = await AsyncStorage.getItem(TOKEN_KEY);
        if (!storedToken) {
          return;
        }

        const me = await getPacienteMe(storedToken);
        if (!active) return;

        setToken(storedToken);
        setPaciente(me);
        setSignedIn(true);
      } catch {
        if (!active) return;
        await AsyncStorage.removeItem(TOKEN_KEY);
        setSignedIn(false);
        setToken(null);
        setPaciente(null);
      } finally {
        if (active) {
          setBootstrapping(false);
        }
      }
    })();

    return () => {
      active = false;
    };
  }, []);

  const value = useMemo<AuthState>(
    () => ({
      isSignedIn,
      isBootstrapping,
      token,
      paciente,
      signIn: async (email: string, password: string) => {
        const session = await loginPaciente({ email: email.trim(), password });
        await AsyncStorage.setItem(TOKEN_KEY, session.token);
        setToken(session.token);
        setPaciente(session.paciente);
        setSignedIn(true);
      },
      signOut: () => {
        void AsyncStorage.removeItem(TOKEN_KEY);
        setSignedIn(false);
        setToken(null);
        setPaciente(null);
      },
    }),
    [isSignedIn, isBootstrapping, token, paciente],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth debe usarse dentro de AuthProvider");
  }
  return ctx;
}
