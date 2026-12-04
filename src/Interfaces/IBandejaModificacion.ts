import { TipoBandeja } from '../TipoBandeja';
import { ICorreoBandeja } from './ICorreoBandeja';

// SOLID I (segregación de interfaces): interfaz chica, solo las operaciones que modifican la bandeja.
export interface IBandejaModificacion {
  recibir(correo: ICorreoBandeja, origen: TipoBandeja | null): void;
  obtener(id: string): ICorreoBandeja;
  quitar(id: string): ICorreoBandeja;
}