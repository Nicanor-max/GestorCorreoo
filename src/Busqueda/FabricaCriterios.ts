import { BusquedaPorAsunto } from './BusquedaPorAsunto';
import { BusquedaPorCuerpo } from './BusquedaPorCuerpo';
import { BusquedaPorDestinatario } from './BusquedaPorDestinatario';
import { BusquedaPorRemitente } from './BusquedaPorRemitente';
import { ICriterioBusqueda } from '../Interfaces/ICriterioBusqueda';
// SOLID O (abierto/cerrado): un criterio nuevo se suma acá con una línea; BuscadorCorreos no cambia.
export function crearCriteriosBusqueda(): ICriterioBusqueda[] {
 return [new BusquedaPorAsunto(), new BusquedaPorCuerpo(), new BusquedaPorRemitente(), new
 BusquedaPorDestinatario()];
}