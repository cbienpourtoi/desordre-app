import PocketBase from 'pocketbase';

// La PWA est servie par PocketBase lui-même : l'API est sur la même origine.
export const pb = new PocketBase('/');

// Pas d'annulation automatique : plusieurs écrans peuvent charger les mêmes collections.
pb.autoCancellation(false);
