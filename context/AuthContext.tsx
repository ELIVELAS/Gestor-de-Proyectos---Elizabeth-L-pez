'use client'; import React,{createContext,useContext,useEffect,useState} from 'react'; import { Data } from '@/lib/api'; import type { Role, User } from '@/types';
interface Ctx{user:User|null;isAuthenticated:boolean;role:Role|null;login:(e:string,p:string)=>Promise<void>;register:(n:string,e:string,p:string,r:Role)=>Promise<void>;logout:()=>Promise<void>;}
const C=createContext<Ctx|null>(null);
export function AuthProvider({children}:{children:React.ReactNode}){
  const api=Data(); const [user,setUser]=useState<User|null>(null);
  useEffect(()=>{(async()=>{setUser(await api.me());})()},[]);
  async function login(email:string,password:string){ setUser(await api.login(email,password)); }
  async function register(name:string,email:string,password:string,role:Role){ setUser(await api.register({name,email,password,role})); }
  async function logout(){ await api.logout?.(); setUser(null); }
  return <C.Provider value={{user,isAuthenticated:!!user,role:user?.role??null,login,register,logout}}>{children}</C.Provider>;
}
export const useAuth=()=>{ const ctx=useContext(C); if(!ctx) throw new Error('useAuth debe usarse dentro de <AuthProvider>'); return ctx; };
