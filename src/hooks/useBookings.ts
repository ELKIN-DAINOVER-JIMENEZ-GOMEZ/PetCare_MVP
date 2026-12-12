import { useQuery } from "@tanstack/react-query";
import { bookingsQueryOptions } from "@/lib/petcare-api";

/**
 * Hook personalizado para consultar las reservas
 * registradas en el sistema PetCare.
 */
export function useBookings() {
  return useQuery(bookingsQueryOptions);
}
