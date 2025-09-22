'use client'; import Link from 'next/link'; import { useAuth } from '@/context/AuthContext';
export default function Header(){ const {user,logout}=useAuth(); return (<header className='sticky top-0 z-40 bg-white/80 backdrop-blur border-b'><div className='container flex items-center justify-between py-3'>
<Link href='/dashboard' className='font-bold tracking-tight text-brand-700'>Gestor de Proyectos</Link>
<nav className='flex items-center gap-3'>
 <Link className='btn' href='/dashboard'>Dashboard</Link>
 <Link className='btn' href='/projects/new'>Nuevo Proyecto</Link>
 <Link className='btn' href='/tasks'>Mis Tareas</Link>
 <div className='pl-3 border-l'><span className='text-sm mr-2'>{user?.name} · <span className='badge'>{user?.role}</span></span><button className='btn' onClick={()=>logout()}>Cerrar sesión</button></div>
</nav></div></header>); }