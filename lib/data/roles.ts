export type UserRole = 'SUPER_ADMIN' | 'COACH' | 'MANAGER';

export const ROLE_DESCRIPTIONS: Record<UserRole, string> = {
  SUPER_ADMIN: 'Acceso total a todos los grupos, asigna coaches y gestiona configuraciones globales.',
  COACH: 'Gestiona su grupo: partidos, equipos y parámetros de tiempo por defecto.',
  MANAGER: 'Comparte permisos de COACH por el momento.'
};
