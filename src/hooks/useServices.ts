import { useQuery } from "@tanstack/react-query";
import { servicesQueryOptions } from "@/lib/petcare-api";

/**
 * Hook personalizado para consultar los servicios
 * disponibles en PetCare.
 */
export function useServices() {
  return useQuery(servicesQueryOptions);
}
