# 🐾 PetCare MVP

> Plataforma web para que los dueños de mascotas gestionen la salud y el cuidado de sus compañeros en un solo lugar.

![Estado](https://img.shields.io/badge/estado-MVP-orange)
![Licencia](https://img.shields.io/badge/licencia-MIT-blue)

**MVP:** https://pet-care-mvp-jet.vercel.app/

---

## 📌 Tabla de contenido

1. [Problema que resuelve](#-problema-que-resuelve)
2. [Funcionalidades](#-funcionalidades)
3. [Decisiones de diseño](#-decisiones-de-diseño)
4. [Valor agregado](#-valor-agregado)
5. [Tecnologías](#-tecnologías)
6. [Instalación y ejecución](#-instalación-y-ejecución)
7. [Estructura del proyecto](#-estructura-del-proyecto)

---

## Problema que resuelve

Muchos dueños de mascotas olvidan fechas de vacunas o desparasitaciones, y la información de salud queda dispersa entre carnets en papel, chats y notas sueltas. Esto dificulta el seguimiento y hace menos eficiente cada visita al veterinario.

**PetCare MVP** centraliza el perfil, el historial y los recordatorios de cada mascota en una interfaz simple y accesible desde el celular.

## Funcionalidades

- [ ] Registro e inicio de sesión de usuarios
- [ ] Perfil de mascota (nombre, especie, raza, edad, peso, foto)
- [ ] Historial de salud (vacunas, desparasitaciones, consultas)
- [ ] Recordatorios de cuidados
- [ ] Agenda de citas veterinarias


## Decisiones de diseño

| Decisión | Justificación |
|---|---|
| **Enfoque MVP** | Se priorizaron las funciones esenciales para validar la idea rápido antes de invertir en funciones avanzadas. |
| **Diseño centrado en el usuario** | Interfaz simple, pocas acciones por pantalla y formularios cortos, pensando en el dueño de mascota. |
| **Mobile first / responsive** | El dueño suele consultar la información desde el celular, por ejemplo en la clínica. |
| **Componentes reutilizables** | Facilita el mantenimiento y permite crecer sin reescribir la interfaz. |
| **Identidad visual** | Paleta `[colores]` y tipografía `[fuente]` para transmitir confianza, cuidado y cercanía. 


##  Valor agregado

- **Centralización:** todo el historial de la mascota en un solo lugar, en vez de papeles y chats dispersos.
- **Prevención:** los recordatorios ayudan a evitar olvidos de vacunas y tratamientos.
- **Eficiencia en consulta:** el veterinario recibe información ordenada y actualizada.
- **Accesibilidad:** disponible desde cualquier dispositivo, sin instalar nada.
- **Escalabilidad:** base lista para sumar módulos como telemedicina, directorio de veterinarias o historial clínico compartido.

## Tecnologías

| Capa | Tecnología |
|---|---|
| Frontend | React, TypeScript, Vite |
| Estilos | Tailwind CSS, shadcn/ui |
| Backend / Base de datos | Supabase |
| Despliegue | Vercel |


## Instalación y ejecución

**Requisitos:** Node.js 18+ y npm.

```bash
# 1. Clonar el repositorio
git clone https://github.com/ELKIN-DAINOVER-JIMENEZ-GOMEZ/PetCare_MVP.git

# 2. Entrar a la carpeta
cd PetCare_MVP

# 3. Instalar dependencias
npm install

# 4. Configurar variables de entorno
cp .env.example .env
# Edita .env con tus credenciales

# 5. Ejecutar en desarrollo
npm run dev
```

La app quedará disponible en `http://localhost:5173`.




## Estructura del proyecto

```
PetCare_MVP/
├── src/
│   ├── components/   # Componentes reutilizables
│   ├── pages/        # Vistas principales
│   ├── hooks/        # Hooks personalizados
│   ├── lib/          # Utilidades y configuración
│   └── main.tsx      # Punto de entrada
├── public/           # Recursos estáticos
├── package.json
└── README.md
```

