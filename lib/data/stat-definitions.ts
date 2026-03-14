export type FieldKind = 'counter' | 'boolean';

export type StatField = {
  id: string;
  label: string;
  kind: FieldKind;
  description?: string;
};

export type StatTable = {
  id: string;
  title: string;
  fields: StatField[];
};

export type StatCategory = {
  id: string;
  title: string;
  accent: string;
  tables: StatTable[];
};

const boolean = (id: string, label: string): StatField => ({ id, label, kind: 'boolean' });
const counter = (id: string, label: string, description?: string): StatField => ({
  id,
  label,
  kind: 'counter',
  description
});

export const STAT_STRUCTURE: StatCategory[] = [
  {
    id: 'obtencion',
    title: 'Obtención',
    accent: 'bg-obtainment',
    tables: [
      {
        id: 'salidas-recepcion',
        title: 'Salidas (Recepción)',
        fields: [
          counter('salidas-recepcion-objetivo-ganar-territorio', 'Objetivo: Ganar Territorio'),
          counter('salidas-recepcion-recepcion-50-ganadas', 'Recepción 50 Ganadas'),
          counter('salidas-recepcion-recepcion-50-perdidas', 'Recepción 50 Perdidas'),
          counter('salidas-recepcion-recepcion-22-ganadas', 'Recepción 22 Ganadas'),
          counter('salidas-recepcion-recepcion-22-perdidas', 'Recepción 22 Perdidas'),
          boolean('salidas-recepcion-recuperar-posesion', 'Recuperar la posesión'),
          boolean('salidas-recepcion-primer-tackle', '1er Tackle efectivo')
        ]
      },
      {
        id: 'salidas-propias',
        title: 'Salidas (Propias)',
        fields: [
          counter('salidas-propias-ganadas', 'Ganadas'),
          counter('salidas-propias-perdidas', 'Perdidas'),
          counter('salidas-propias-represas', 'Reposiciones efectivas'),
          boolean('salidas-propias-objetivo-recuperar', 'Objetivo: Recuperar'),
          boolean('salidas-propias-disputa', 'Disputa (empujar)'),
          counter('salidas-propias-penales', '0 Penales')
        ]
      },
      {
        id: 'scrum-propios',
        title: 'Scrum Propios',
        fields: [
          counter('scrum-propios-ganados', 'Ganados'),
          counter('scrum-propios-perdidos', 'Perdidos'),
          boolean('scrum-propios-seguridad', 'Objetivo: Seguridad/Estabilidad'),
          boolean('scrum-propios-sin-penales', '0 Penales')
        ]
      },
      {
        id: 'scrum-rival',
        title: 'Scrum Rival',
        fields: [
          counter('scrum-rival-recuperadas', 'Recuperadas'),
          counter('scrum-rival-perdidas', 'Perdidas'),
          boolean('scrum-rival-recuperar', 'Objetivo: Recuperar'),
          boolean('scrum-rival-disputa', 'Disputa con la Pletora'),
          counter('scrum-rival-penales', '0 Penales')
        ]
      },
      {
        id: 'line-propios',
        title: 'Line Propios',
        fields: [
          counter('line-propios-ganados', 'Ganados'),
          counter('line-propios-perdidos', 'Perdidos'),
          boolean('line-propios-objetivo-line', 'Objetivo: Obtención en el line'),
          boolean('line-propios-buena-mala', 'Line Buena/Mala')
        ]
      },
      {
        id: 'line-rival',
        title: 'Line Rival',
        fields: [
          counter('line-rival-recuperadas', 'Recuperadas'),
          counter('line-rival-perdidas', 'Perdidas'),
          boolean('line-rival-recuperar', 'Objetivo: Recuperar'),
          boolean('line-rival-disputa', 'Disputa con la Pletora'),
          counter('line-rival-penales', '0 Penales')
        ]
      },
      {
        id: 'maul-propios',
        title: 'Maul Propios',
        fields: [
          counter('maul-propios-avanza', 'Avanza'),
          counter('maul-propios-no-avanza', 'No Avanza'),
          boolean('maul-propios-objetivo-avanzar', 'Objetivo: Avanzar en el maul (2 mts)'),
          counter('maul-propios-penales', '0 Penales')
        ]
      },
      {
        id: 'maul-rival',
        title: 'Maul Rival',
        fields: [
          counter('maul-rival-ganados', 'Ganados'),
          counter('maul-rival-perdidos', 'Perdidos'),
          boolean('maul-rival-frenar', 'Objetivo: Frenar el maul'),
          counter('maul-rival-penales', '0 Penales')
        ]
      },
      {
        id: 'lanzamientos-propios',
        title: 'Lanzamientos Propios',
        fields: [
          counter('lanzamientos-propios-ganada', 'Ganada'),
          counter('lanzamientos-propios-perdida', 'Perdida'),
          boolean('lanzamientos-propios-objetivo-genera', 'Ganar la línea de ventaja en la 1ra fase'),
          boolean('lanzamientos-propios-objetivo-conservar', 'Conservar la posesión avanzando en ataque')
        ]
      },
      {
        id: 'lanzamientos-rival',
        title: 'Lanzamientos Rival',
        fields: [
          counter('lanzamientos-rival-no-quiebre', 'No Quiebre'),
          counter('lanzamientos-rival-quiebre', 'Quiebre'),
          boolean('lanzamientos-rival-impedir-1fase', 'Impedir quiebres en 1ra/2da/3ra fase')
        ]
      }
    ]
  },
  {
    id: 'ataque',
    title: 'Ataque',
    accent: 'bg-attack',
    tables: [
      {
        id: 'sistema-ofensivo',
        title: 'Sistema Ofensivo - Juego por Zonas',
        fields: [
          counter('ataque-extrema-defensa-touch', 'Extrema defensa: ganar territorio'),
          counter('ataque-extrema-defensa-cancha', 'Extrema defensa: pelota queda en cancha'),
          counter('ataque-gestion-defensiva-uso-del-pie', 'Gestación defensiva: uso del pie'),
          counter('ataque-gestacion-ofensiva-correr', 'Gestación ofensiva: correr/pasar'),
          counter('ataque-extremo-ataque', 'Extremo ataque: marcar puntos'),
          boolean('ataque-objetivo-bien', 'Objetivos logrados (Bien/Mal)')
        ]
      },
      {
        id: 'formas-avanzar',
        title: 'Formas de avanzar',
        fields: [
          counter('ataque-quiebre-atacando-espacio', 'Quiebre atacando espacio'),
          counter('ataque-quiebre-atacando-externo', 'Quiebre atacando espacios externos'),
          counter('ataque-pelotas-perdidas-pase', 'Pelotas perdidas atrapando/pasando'),
          boolean('ataque-pelota-recuperada-uso-pie', 'Pelota recuperada usando el pie'),
          boolean('ataque-ganar-territorio-pie', 'Ganar territorio utilizando el pie')
        ]
      },
      {
        id: 'apoyos-continuidad',
        title: 'Apoyos - Continuidad',
        fields: [
          counter('apoyos-pases-contacto', 'Pases en el contacto para mantener continuidad'),
          counter('apoyos-pelotas-perdidas-ruck', 'Pelotas perdidas en el ruck'),
          counter('apoyos-realizados', 'Apoyos realizados'),
          counter('apoyos-perdidos', 'Apoyos perdidos')
        ]
      }
    ]
  },
  {
    id: 'defensa',
    title: 'Defensa',
    accent: 'bg-defense',
    tables: [
      {
        id: 'sistema-defensivo',
        title: 'Sistema Defensivo',
        fields: [
          counter('defensa-impedir-quiebre-transicion', 'Impedir quiebres en transición'),
          counter('defensa-impedir-quiebre-ruck', 'Impedir quiebres alrededor del ruck'),
          counter('defensa-impedir-quiebre-50-22', 'Impedir 50-22'),
          counter('defensa-impedir-quiebre-inferioridad', 'Impedir quiebres en inferioridad numérica')
        ]
      },
      {
        id: 'avanzar-defensa',
        title: 'Avanzar',
        fields: [
          counter('defensa-avanzar-transicion', 'Impedir quiebres en zona de transición'),
          counter('defensa-avanzar-espacios-lejanos', 'Impedir quiebres en espacios alejados del ruck')
        ]
      },
      {
        id: 'tackle-apoyos',
        title: 'Tackle - Apoyos',
        fields: [
          counter('defensa-evitar-tackles-errados', 'Evitar tackles errados'),
          counter('defensa-doble-tackle', 'Dobles tackles')
        ]
      },
      {
        id: 'recuperacion',
        title: 'Recuperación',
        fields: [
          counter('defensa-pelotas-recuperadas', 'Pelotas recuperadas en el PED')
        ]
      }
    ]
  },
  {
    id: 'transiciones',
    title: 'Transiciones',
    accent: 'bg-transitions',
    tables: [
      {
        id: 'pelota-recuperada',
        title: 'Pelota Recuperada',
        fields: [
          boolean('transiciones-pelota-recuperada-ganar-linea', 'Ganar la línea de ventaja'),
          boolean('transiciones-pelota-recuperada-impedir-quiebre', 'Impedir el quiebre')
        ]
      },
      {
        id: 'pelota-perdida',
        title: 'Pelota Perdida',
        fields: [
          boolean('transiciones-pelota-perdida-objetivo', 'Objetivo logrado'),
          boolean('transiciones-pelota-perdida-si', 'Sí'),
          boolean('transiciones-pelota-perdida-no', 'No')
        ]
      }
    ]
  },
  {
    id: 'disciplina',
    title: 'Disciplina',
    accent: 'bg-discipline',
    tables: [
      {
        id: 'penales-fk',
        title: 'Penales - FK',
        fields: [
          counter('disciplina-penales-cantidad', 'Cantidad'),
          boolean('disciplina-penales-menos-diez', 'Menos de 10 penales')
        ]
      },
      {
        id: 'conducta',
        title: 'Conducta',
        fields: [
          counter('disciplina-conducta-cantidad', 'Cantidad'),
          boolean('disciplina-conducta-objetivo', 'Sin penales por conducta o juego peligroso')
        ]
      }
    ]
  }
];
