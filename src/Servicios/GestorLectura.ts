import { TipoBandeja } from '../TipoBandeja';
import { ICorreoConsulta } from '../Interfaces/ICorreoConsulta';
import { IGestorBandejas } from '../Interfaces/IGestorBandeja';
import { IGestorLectura } from '../Interfaces/IGestorLectura';

// SOLID S (responsabilidad única): esta clase solo maneja el estado de lectura (leído, no leído, listar y contar).
export class GestorLectura implements IGestorLectura {
 private _gestor: IGestorBandejas;
 // SOLID D (inversión de dependencias): recibe la interfaz IGestorBandejas por constructor, no crea el gestor
 constructor(gestor: IGestorBandejas) {
 this._gestor = gestor;
 }
 public marcarLeido(idCorreo: string): void {
 this.getGestor().obtenerCorreo(idCorreo).marcarLeido();
 }
 public marcarNoLeido(idCorreo: string): void {
 this.getGestor().obtenerCorreo(idCorreo).marcarNoLeido();
 }
 // LAMBDA: (correo) => !correo.estaLeido() es una función anónima que filter aplica a cada correo.
 // Es el ejemplo más fácil de explicar: "me quedo con los correos no leídos".
 // FUNCIÓN PURA (la lambda): solo consulta el correo y devuelve un booleano; filter devuelve una lista nueva.
 public listarNoLeidos(tipo: TipoBandeja): ICorreoConsulta[] {
 return this.getGestor().consultar(tipo).listar().filter((correo) => !correo.estaLeido());
 }

 public contarNoLeidos(tipo: TipoBandeja): number {
 return this.getGestor().consultar(tipo).listar()
 .reduce((total, correo) => (correo.estaLeido() ? total : total + 1), 0);
 }
 private getGestor(): IGestorBandejas {
 return this._gestor;
 }
}