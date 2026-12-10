// Los alojamientos que al usuario le encantan y quiere seguir viendo.
//
// La estrella de la pagina guarda en el navegador, y eso se pierde al cambiar
// de telefono o de navegador. Los que van aca quedan en el repo: la pagina los
// marca como favoritos la primera vez que se abre en cualquier lado.
import fs from 'node:fs';
import path from 'node:path';
import { rutaDb } from './db.mjs';

export function rutaFavoritos() {
  return path.join(path.dirname(rutaDb()), 'favoritos.json');
}

/** { "12345": { nombre, nota, desde } } */
export function leerFavoritos(ruta = rutaFavoritos()) {
  try {
    const crudo = JSON.parse(fs.readFileSync(ruta, 'utf8'));
    return crudo && typeof crudo === 'object' && !Array.isArray(crudo) ? crudo : {};
  } catch {
    return {};
  }
}
