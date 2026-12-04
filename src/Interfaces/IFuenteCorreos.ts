import { TipoBandeja } from '../TipoBandeja';
import { ICorreoConsulta } from './ICorreoConsulta';

// Solo lectura: lo que necesitan la búsqueda y la vista de favoritos
// SOLID I (segregación de interfaces): tiene solo dos métodos, justo los que usan sus clientes.
// SOLID D (inversión de dependencias): BuscadorCorreos, GestorFavoritos y otros dependen de esta interfaz.
export interface IFuenteCorreos {
  listarActivos(): ICorreoConsulta[];
  listarDe(tipo: TipoBandeja): ICorreoConsulta[];
}