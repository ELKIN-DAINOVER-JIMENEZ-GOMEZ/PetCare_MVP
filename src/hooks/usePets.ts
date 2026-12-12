import { useQuery } from "@tanstack/react-query";
import { petsQueryOptions } from "@/lib/petcare-api";

/**
 * Hook para consultar las mascotas registradas
 * en el sistema PetCare.
 */
export function usePets() {
  return useQuery(petsQueryOptions);
}
