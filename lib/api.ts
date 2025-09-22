import axios from 'axios'; import type { Project, Task, User } from '@/types'; import * as L from './localAdapter';
const BASE=process.env.NEXT_PUBLIC_API_BASE_URL;
export function Data(){
  if(!BASE){ L.seed(); return { register:(u:Omit<User,'id'>)=>L.users.register(u), login:(e:string,p:string)=>L.users.login(e,p), me:async()=>L.me(), logout:async()=>L.save(null), projects:L.projects, tasks:L.tasks }; }
  const http=axios.create({baseURL:BASE});
  return {
    async register(u:Omit<User,'id'>){ const {data:users}=await http.get<User[]>('/users'); if(users.some(x=>x.email===u.email)) throw new Error('Correo ya registrado'); const {data}=await http.post<User>('/users',u); return data; },
    async login(email:string,password:string){ const {data:users}=await http.get<User[]>('/users'); const user=users.find(u=>u.email===email && u.password===password); if(!user) throw new Error('Credenciales inválidas'); if(typeof window!=='undefined') localStorage.setItem('pm_session',JSON.stringify(user)); return user; },
    async me(){ if(typeof window==='undefined') return null; const raw=localStorage.getItem('pm_session'); return raw?JSON.parse(raw):null; },
    async logout(){ if(typeof window!=='undefined') localStorage.removeItem('pm_session'); },
    projects:{ async all(){ const {data}=await http.get<Project[]>('/projects'); return data; }, async byId(id:number){ const {data}=await http.get<Project>(`/projects/${id}`); return data; }, async create(p:Omit<Project,'id'|'createdAt'|'progress'> & {progress?:number}){ const {data}=await http.post<Project>('/projects',{...p,progress:p.progress??0,createdAt:new Date().toISOString()}); return data; }, async update(id:number,patch:Partial<Project>){ const {data}=await http.patch<Project>(`/projects/${id}`,patch); return data; } },
    tasks:{ async forProject(pid:number){ const {data}=await http.get<Task[]>(`/tasks?projectId=${pid}`); return data; }, async forUser(uid:number){ const {data}=await http.get<Task[]>(`/tasks?assigneeId=${uid}`); return data; }, async create(t:Omit<Task,'id'|'createdAt'>){ const {data}=await http.post<Task>('/tasks',{...t,createdAt:new Date().toISOString()}); return data; }, async update(id:number,patch:Partial<Task>){ const {data}=await http.patch<Task>(`/tasks/${id}`,patch); return data; } }
  };
}
