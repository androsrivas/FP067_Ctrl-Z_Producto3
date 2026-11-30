// Datos locales para poder navegar antes de fusionar la conexión a Firestore.
// El contrato entre pantallas es solo { firebaseId }: cuando la colección
// `players` esté conectada, ese valor será el id del documento.
export const players = [
  {
    firebaseId: '1',
    nombre: 'Álvaro',
    apellidos: 'Martín',
    dorsal: 7,
    posicion: 'Base',
    edad: 24,
    altura: 1.88,
    biografia: 'Asistencias, visión de juego y momentos destacados de nuestro base.',
  },
  {
    firebaseId: '2',
    nombre: 'Diego',
    apellidos: 'Navarro',
    dorsal: 11,
    posicion: 'Escolta',
    edad: 26,
    altura: 1.94,
    biografia: 'Gran tirador exterior y especialista defensivo.',
  },
  {
    firebaseId: '3',
    nombre: 'Lucas',
    apellidos: 'Herrera',
    dorsal: 15,
    posicion: 'Alero',
    edad: 23,
    altura: 2.01,
    biografia: 'Alero versátil con gran capacidad penetradora.',
  },
  {
    firebaseId: '4',
    nombre: 'Mateo',
    apellidos: 'Ruiz',
    dorsal: 22,
    posicion: 'Ala-pívot',
    edad: 28,
    altura: 2.06,
    biografia: 'Dominador del rebote y anotador en la pintura.',
  },
  {
    firebaseId: '5',
    nombre: 'Pablo',
    apellidos: 'Torres',
    dorsal: 33,
    posicion: 'Pívot',
    edad: 25,
    altura: 2.12,
    biografia: 'Pívot intimidador con gran presencia bajo el aro.',
  },
];

export function getPlayer(firebaseId) {
  return players.find((player) => player.firebaseId === String(firebaseId));
}
