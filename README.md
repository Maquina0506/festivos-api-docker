# Calendario de Festivos - Microservicios JS 🚀

Este proyecto implementa una API de festivos siguiendo una arquitectura de microservicios contenida en un modelo de **2 contenedores**. Está diseñado para ser modular, escalable y fácil de desplegar.

## Arquitectura

El sistema se divide en dos capas lógicas dentro de la infraestructura Docker:

1.  **Gateway API (Express JS)**: Gestiona las rutas públicas, la lógica de negocio y el cálculo de fechas móviles (Pascua, Ley Emiliani).
2.  **Data Service ('Springboot' JS)**: Un microservicio interno especializado en la persistencia de datos con PostgreSQL.
3.  **Base de Datos (PostgreSQL)**: Almacenamiento persistente de definiciones de festivos y calendarios generados.

```mermaid
graph TD
    User([Usuario]) --> Gateway[Express Gateway :8080]
    Gateway --"HTTP Interno"--> DataService[Data Service :8081]
    DataService --> DB[(PostgreSQL :5432)]
```

## Requisitos
- Docker y Docker Compose instalados.

## Instalación y Despliegue

```bash
# Clonar y desplegar
docker compose up --build
```

La aplicación estará disponible en `http://localhost:8080`.

## Endpoints Principales
- `GET /api/holidays/validate?countryId=1&date=YYYY-MM-DD`: Valida si una fecha es festiva.
- `GET /api/holidays/:countryId/:year`: Lista todos los festivos de un año.
- `POST /api/calendar/generate?countryId=1&year=2023`: Genera el calendario completo en la BD.

## Estructura del Proyecto
- `src/`: Gateway y lógica de negocio.
- `springboot-js/`: Microservicio de datos (Node.js).
- `Dockerfile`: Orquestación multi-proceso para el microservicio.
- `docker-compose.yml`: Definición de la infraestructura de contenedores.


### Endpoints (compatibles con el formato del enunciado)
Estos endpoints son **alias** para que puedas probarlo como lo pide el profe:

- `GET /api/calendario/verificar/{pais}/{anio}/{mes}/{dia}`  
  Ejemplo: `/api/calendario/verificar/1/2023/6/12`

- `GET /api/calendario/festivos/{pais}/{anio}`  
  Ejemplo: `/api/calendario/festivos/1/2023`

- `POST /api/calendario/generar/{pais}/{anio}`  
  Ejemplo: `/api/calendario/generar/1/2023`

- `GET /api/calendario/listar/{pais}/{anio}`  
  Ejemplo: `/api/calendario/listar/1/2023`

> Nota: `{pais}` puede ser el id numérico (recomendado). También acepta `CO` o `Colombia` (mapeado a 1).
