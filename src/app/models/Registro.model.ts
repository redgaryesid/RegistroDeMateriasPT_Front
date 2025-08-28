import { Estudiante } from "./Estudiante.model";
import { Materia } from "./Materia.model";

export interface Registro{
    id:string;
    idEstudiante:string;
    estudiante: Estudiante;
    idMateria:string;
    materia: Materia;
}

export interface RegistroOnlyMateria{
    IdMateria:string;
}