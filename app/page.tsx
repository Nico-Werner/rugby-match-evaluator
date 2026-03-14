'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/components/providers/AuthProvider';

const features = [
  'Timer sincronizado por periodos con alerta visual al exceder el tiempo configurado',
  'Registro de estadísticas por secciones (Obtención, Ataque, Defensa, Transiciones, Disciplina)',
  'Historial por grupo/equipo para repasar tendencias',
  'Exportaciones a Excel/Google Sheets con planilla y logs',
  'Roles SUPER_ADMIN, COACH y MANAGER con permisos diferenciados'
];

export default function HomePage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.replace('/login');
    }
  }, [loading, user, router]);

  if (!user) {
    return null;
  }

  return (
    <div className="space-y-10">
      <section className="rounded-2xl border border-slate-200 bg-white p-10 shadow-sm">
        <p className="text-sm uppercase tracking-widest text-emerald-600">Rugby Coaches Toolkit</p>
        <h1 className="mt-3 text-4xl font-bold text-slate-900">Evaluá cada partido con un PWA diseñado para el alto rendimiento.</h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-600">
          Configurá periodos, seleccioná tu equipo y empezá a loguear cada pelota ganada, quiebre y penal desde cualquier dispositivo.
        </p>
        <div className="mt-6 flex gap-3">
          <Link
            href="/matches"
            className="rounded bg-emerald-500 px-5 py-3 text-sm font-semibold text-white shadow"
          >
            Ver partidos
          </Link>
          <Link href="/teams" className="rounded border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700">
            Administrar equipos
          </Link>
        </div>
      </section>
      <section className="grid gap-4 md:grid-cols-2">
        {features.map((feature) => (
          <div key={feature} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm text-emerald-600">Característica</p>
            <p className="mt-2 font-semibold text-slate-900">{feature}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
