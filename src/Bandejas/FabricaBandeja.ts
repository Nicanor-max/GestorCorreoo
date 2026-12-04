import { BandejaBorradores } from './BandejaBorrador';
import { BandejaEliminados } from './BandejaEliminados';
import { BandejaEntrada } from './BandejaEntrada';
import { BandejaEnviados } from './BandejaEnviados';
import { IBandeja } from '../Interfaces/IBandeja';

// SOLID D (inversión de dependencias): las bandejas concretas se crean acá y no dentro de GestorBandejas,
// que las recibe por constructor.
export function crearBandejas(): IBandeja[] {
  return [new BandejaEntrada(), new BandejaEnviados(), new BandejaBorradores(), new BandejaEliminados()];
}