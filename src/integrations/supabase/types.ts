/**
 * Tipos de datos del sistema PetCare MVP.
 * Basados en la estructura SQL del proyecto.
 */

export type ServiceCategory =
  | "veterinarias"
  | "farmacias"
  | "tiendas"
  | "peluqueria"
  | "otros";

export type BookingStatus =
  | "pending"
  | "accepted"
  | "rejected";

export type PetSpecies =
  | "Perro"
  | "Gato"
  | "Otro";
