import { Profesor } from "./Profesor.model";

export interface Materia {
    id:string;
    nombre:string;
    descripcion:string;
    idProfesor:string;
    profesor:Profesor;
}
