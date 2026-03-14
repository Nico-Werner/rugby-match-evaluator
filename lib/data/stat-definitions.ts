export type FieldKind = 'counter' | 'boolean';

export type StatField = {
  id: string;
  label: string;
  kind: FieldKind;
  description?: string;
  tone?: 'positive' | 'negative';
  hideLabel?: boolean;
};

export type StatTable = {
  id: string;
  title: string;
  fields?: StatField[];
  pairedRows?: StatFieldPair[];
};

export type StatCategory = {
  id: string;
  title: string;
  accent: string;
  tables: StatTable[];
};

const boolean = (id: string, label: string): StatField => ({ id, label, kind: 'boolean' });
const counter = (id: string, label: string, description?: string, tone?: 'positive' | 'negative'): StatField => ({
  id,
  label,
  kind: 'counter',
  description,
  tone
});

export type StatFieldPair = {
  label: string;
  fields: StatField[];
};

export const STAT_STRUCTURE: StatCategory[] = [
  {
    id: 'obtencion',
    title: 'Obtención',
    accent: 'bg-obtainment',
    tables: [
      {
        id: 'salidas-recepcion',
        title: 'Salidas (Recepción)',
        pairedRows: [
          {
            label: 'Recepción (50)',
            fields: [
              counter('salidas-recepcion-50-ganada', 'Ganada', undefined, 'positive'),
              counter('salidas-recepcion-50-perdida', 'Perdida', undefined, 'negative')
            ]
          },
          {
            label: 'Recepción (22 / ingoal)',
            fields: [
              counter('salidas-recepcion-22-ganada', 'Ganada', undefined, 'positive'),
              counter('salidas-recepcion-22-perdida', 'Perdida', undefined, 'negative')
            ]
          }
        ]
      },
      {
        id: 'salidas-propias',
        title: 'Salidas (A favor)',
        pairedRows: [
          {
            label: 'Recuperar posesión',
            fields: [
              counter('salidas-propias-recuperada', 'Recuperada', undefined, 'positive'),
              counter('salidas-propias-perdida', 'Perdida', undefined, 'negative')
            ]
          },
          {
            label: '1er tackle efectivo',
            fields: [
              counter('salidas-propias-tackle-si', 'Sí', undefined, 'positive'),
              counter('salidas-propias-tackle-no', 'No', undefined, 'negative')
            ]
          }
        ]
      },
      {
        id: 'scrum-propios',
        title: 'Scrum Propios',
        pairedRows: [
          {
            label: 'Posesión',
            fields: [
              counter('scrum-propios-posesion-ganada', 'Ganada', undefined, 'positive'),
              counter('scrum-propios-posesion-perdida', 'Perdida', undefined, 'negative')
            ]
          }
        ],
        fields: [counter('scrum-propios-penales', 'Penales', undefined, 'negative')]
      },
      {
        id: 'scrum-rival',
        title: 'Scrum Rival',
        pairedRows: [
          {
            label: 'Recuperar',
            fields: [
              counter('scrum-rival-recuperada', 'Recuperada', undefined, 'positive'),
              counter('scrum-rival-perdida', 'Perdida', undefined, 'negative')
            ]
          },
          {
            label: 'Empuje positivo',
            fields: [
              counter('scrum-rival-empuje-si', 'Sí', undefined, 'positive'),
              counter('scrum-rival-empuje-no', 'No', undefined, 'negative')
            ]
          }
        ],
        fields: [counter('scrum-rival-penales', 'Penales', undefined, 'negative')]
      },
      {
        id: 'line-propios',
        title: 'Line Propios',
        pairedRows: [
          {
            label: 'Posesión',
            fields: [
              counter('line-propios-posesion-ganada', 'Ganada', undefined, 'positive'),
              counter('line-propios-posesion-perdida', 'Perdida', undefined, 'negative')
            ]
          },
          {
            label: 'Obtención',
            fields: [
              counter('line-propios-obtencion-buena', 'Buena', undefined, 'positive'),
              counter('line-propios-obtencion-mala', 'Mala', undefined, 'negative')
            ]
          }
        ]
      },
      {
        id: 'line-rival',
        title: 'Line Rival',
        pairedRows: [
          {
            label: 'Recuperar',
            fields: [
              counter('line-rival-recuperada', 'Recuperada', undefined, 'positive'),
              counter('line-rival-perdida', 'Perdida', undefined, 'negative')
            ]
          },
          {
            label: 'Disputa',
            fields: [
              counter('line-rival-disputa-si', 'Sí', undefined, 'positive'),
              counter('line-rival-disputa-no', 'No', undefined, 'negative')
            ]
          }
        ]
      },
      {
        id: 'maul-propios',
        title: 'Maul Propios',
        pairedRows: [
          {
            label: 'Avanzar',
            fields: [
              counter('maul-propios-avanza', 'Avanza', undefined, 'positive'),
              counter('maul-propios-no-avanza', 'No avanza', undefined, 'negative')
            ]
          }
        ],
        fields: [counter('maul-propios-penales', 'Penales', undefined, 'negative')]
      },
      {
        id: 'maul-rival',
        title: 'Maul Rival',
        pairedRows: [
          {
            label: 'Frenado',
            fields: [
              counter('maul-rival-frenado-si', 'Sí', undefined, 'positive'),
              counter('maul-rival-frenado-no', 'No', undefined, 'negative')
            ]
          }
        ],
        fields: [counter('maul-rival-penales', 'Penales', undefined, 'negative')]
      },
      {
        id: 'lanzamientos-propios',
        title: 'Lanzamientos Propios',
        pairedRows: [
          {
            label: 'Ganar línea de ventaja',
            fields: [
              counter('lanzamientos-propios-linea-ganada', 'Ganada', undefined, 'positive'),
              counter('lanzamientos-propios-linea-perdida', 'Perdida', undefined, 'negative')
            ]
          },
          {
            label: 'Conservar posesión',
            fields: [
              counter('lanzamientos-propios-conservar-si', 'Sí', undefined, 'positive'),
              counter('lanzamientos-propios-conservar-no', 'No', undefined, 'negative')
            ]
          }
        ]
      },
      {
        id: 'lanzamientos-rival',
        title: 'Lanzamientos Rival',
        pairedRows: [
          {
            label: 'Impedir quiebres (≤ 3 fases)',
            fields: [
              counter('lanzamientos-rival-no-quiebre', 'No quiebre', undefined, 'positive'),
              counter('lanzamientos-rival-quiebre', 'Quiebre', undefined, 'negative')
            ]
          }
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
