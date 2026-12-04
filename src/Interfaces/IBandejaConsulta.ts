import { TipoBandeja } from '../TipoBandeja';
import { ICorreoConsulta } from './ICorreoConsulta';

// SOLID I (segregación de interfaces): interfaz chica, solo lectura. Quien solo necesita leer depende solo de esto.
export interface IBandejaConsulta {
  getTipo(): TipoBandeja;
  listar(): ICorreoConsulta[];
  buscarPorId(id: string): ICorreoConsulta | null;
  contiene(id: string): boolean;
  cantidad(): number;
}