import { IBandejaConsulta } from './IBandejaConsulta';
import { IBandejaModificacion } from './IBandejaModificacion';

// SOLID I (segregación de interfaces): IBandeja junta dos interfaces chicas, leer y modificar.
// SOLID D (inversión de dependencias): es la abstracción de la que depende GestorBandejas.
export interface IBandeja extends IBandejaConsulta, IBandejaModificacion {}