'use client'; import { useAuth } from '@/context/AuthContext'; import { useState } from 'react';
export default function Register(){ const {register}=useAuth(); const [name,setName]=useState(''); const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const [role,setRole]=useState<'gerente'|'usuario'>('usuario'); const [err,setErr]=useState<string|null>(null);
 async function submit(e:React.FormEvent){ e.preventDefault(); setErr(null); try{ await register(name,email,password,role); }catch(e:any){ setErr(e.message||'Error'); } }
 return (<div className='min-h-screen grid place-items-center p-6'><div className='card p-8 w-full max-w-md'><h1 className='text-2xl font-bold mb-1'>Crear cuenta</h1>
 <form onSubmit={submit} className='space-y-4'><div><label className='label'>Nombre</label><input className='input' value={name} onChange={e=>setName(e.target.value)} required/></div>
 <div><label className='label'>Correo</label><input className='input' type='email' value={email} onChange={e=>setEmail(e.target.value)} required/></div>
 <div><label className='label'>Contraseña</label><input className='input' type='password' value={password} onChange={e=>setPassword(e.target.value)} required/></div>
 <div><label className='label'>Rol</label><select className='input' value={role} onChange={e=>setRole(e.target.value as any)}><option value='usuario'>Usuario</option><option value='gerente'>Gerente</option></select></div>
 {err&&<p className='text-sm text-red-600'>{err}</p>}<button className='btn btn-primary w-full'>Registrarme</button></form></div></div>); }