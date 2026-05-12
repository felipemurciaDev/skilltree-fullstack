# Documentación de la API (Backend)

La API está implementada con **Node.js** y **Express**, siguiendo una arquitectura por capas (Routes, Controllers, Services).

## Configuración
* **URL Base**: `http://localhost:3000/api`
* **Formato**: JSON

## Endpoints Principales
* **GET `/tasks`**: Obtiene la lista completa de tareas almacenadas en la memoria del servidor.
* **POST `/tasks`**: Crea una nueva tarea. Requiere un objeto con `title` y `description`.

## Códigos de Respuesta HTTP
* **200 OK**: Petición exitosa.
* **201 Created**: Recurso creado con éxito.
* **400 Bad Request**: Datos de entrada inválidos.
* **500 Internal Server Error**: Error inesperado en el servidor.