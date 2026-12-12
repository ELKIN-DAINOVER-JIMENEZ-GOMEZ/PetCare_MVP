/**
 * Tipos de datos de PetCare MVP.
 * Basados en la migración SQL del proyecto.
 */

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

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

export type Service = {
  id: string;
  name: string;
  category: ServiceCategory;
  provider_name: string;
  description: string;
  price: number;
  price_label: string;
  rating: number;
  review_count: number;
  distance_km: number;
  is_verified: boolean;
  is_home_service: boolean;
  is_24h: boolean;
  pet_types: string[];
  action_type: "reservar" | "tienda";
  icon_key: string;
  is_active: boolean;
  is_popular: boolean;
  created_at: string;
};

export type Booking = {
  id: string;
  service_id: string | null;
  service_name: string;
  provider_name: string;
  client_name: string;
  pet_name: string;
  date_label: string;
  time_slot: string;
  notes: string;
  total_price: number;
  status: BookingStatus;
  created_at: string;
};

export type Pet = {
  id: string;
  name: string;
  species: PetSpecies;
  breed: string;
  age: string;
  notes: string;
  image_url: string;
  created_at: string;
};

export type Suggestion = {
  id: string;
  subject: string;
  message: string;
  created_at: string;
};

type TableDefinition<
  Row,
  Insert,
  Update
> = {
  Row: Row;
  Insert: Insert;
  Update: Update;
  Relationships: [];
};

type ServiceInsert = Pick<
  Service,
  "name" | "category" | "price" | "price_label"
> &
  Partial<
    Omit<
      Service,
      "id" | "created_at" |
      "name" | "category" | "price" | "price_label"
    >
  >;

type BookingInsert = Pick<
  Booking,
  "service_name" | "pet_name" | "date_label" | "time_slot"
> &
  Partial<
    Omit<
      Booking,
      "id" | "created_at" |
      "service_name" | "pet_name" | "date_label" | "time_slot"
    >
  >;

type PetInsert = Pick<
  Pet,
  "name" | "species" | "breed" | "age"
> &
  Partial<
    Omit<
      Pet,
      "id" | "created_at" |
      "name" | "species" | "breed" | "age"
    >
  >;

type SuggestionInsert = Pick<
  Suggestion,
  "subject" | "message"
> &
  Partial<
    Omit<
      Suggestion,
      "id" | "created_at" | "subject" | "message"
    >
  >;

export type Database = {
  public: {
    Tables: {
      services: TableDefinition<
        Service,
        ServiceInsert,
        Partial<Omit<Service, "id" | "created_at">>
      >;
      bookings: TableDefinition<
        Booking,
        BookingInsert,
        Partial<Omit<Booking, "id" | "created_at">>
      >;
      pets: TableDefinition<
        Pet,
        PetInsert,
        Partial<Omit<Pet, "id" | "created_at">>
      >;
      suggestions: TableDefinition<
        Suggestion,
        SuggestionInsert,
        Partial<Omit<Suggestion, "id" | "created_at">>
      >;
    };
    Views: {};
    Functions: {};
    Enums: {};
    CompositeTypes: {};
  };
};

type PublicTables = Database["public"]["Tables"];

export type Tables<
  TableName extends keyof PublicTables
> = PublicTables[TableName]["Row"];

export type TablesInsert<
  TableName extends keyof PublicTables
> = PublicTables[TableName]["Insert"];

export type TablesUpdate<
  TableName extends keyof PublicTables
> = PublicTables[TableName]["Update"];
