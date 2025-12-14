Proyecto de Residencia Profesional
Sistema Integral Académico

Módulos: Comité Académico y Programa Institucional de Tutorías

📌 Descripción general

Este repositorio contiene el Proyecto de Residencia Profesional desarrollado como parte del proceso de titulación, el cual consiste en un Sistema Integral Académico orientado a la digitalización y automatización de procesos institucionales clave dentro del ámbito educativo.

El sistema está dividido en dos módulos principales, implementados bajo una arquitectura basada en microservicios, con separación clara entre backend, frontend y base de datos, permitiendo escalabilidad, mantenibilidad y trazabilidad del desarrollo.

🧩 Módulos del sistema
📂 1. Módulo de Solicitudes al Comité Académico

Permite gestionar de manera digital las solicitudes realizadas por los alumnos ante el Comité Académico, incluyendo su revisión, análisis y emisión de resoluciones.

Funcionalidades principales:

Registro de solicitudes académicas

Gestión y seguimiento del estado de las solicitudes

Generación de documentos oficiales en formato PDF

Control de usuarios y roles administrativos

📂 2. Programa Institucional de Tutorías (PIT)

Módulo enfocado en la gestión del proceso de tutorías académicas, permitiendo el seguimiento de alumnos, actividades, asistencia y generación de reportes oficiales.

Funcionalidades principales:

Asignación de tutores y tutorados

Planeación y seguimiento de actividades tutoriales

Registro de asistencia

Generación de documentos oficiales (listas, planeaciones, constancias, anexos)

Gestión de carreras, semestres y periodos

🗂️ Estructura del repositorio
Proyecto-Residencia/
│
├── Solicitudes-Comite-Academico/
│   ├── Backend/
│   └── Frontend/
│
├── Programa-Institucional-Tutorias/
│   ├── Backend/
│   │   ├── tutorias/
│   │   └── db-tutorias.sql
│   └── Frontend/
│
├── db-comiteAcademico.sql
│
└── README.md

🛠️ Tecnologías utilizadas
Backend

Java 17

Spring Boot

Spring Data JPA

Spring Security + JWT

Maven

Lombok

Apache POI

iTextPDF

MySQL

Frontend

React

Vite

JavaScript (ES6+)

HTML5

CSS3

Bootstrap

Otros

Git / GitHub

Docker (configuración disponible en backend)

Postman (para pruebas de API)

🔐 Autenticación y roles

El sistema maneja autenticación basada en JWT, permitiendo el acceso controlado según el rol del usuario:

Administrador

Coordinador

Tutor

Alumno (según módulo)

Cada rol tiene vistas y funcionalidades específicas de acuerdo con sus responsabilidades institucionales.

🚀 Ejecución del proyecto (entorno local)
Backend

Importar el proyecto en un IDE (STS / IntelliJ / Eclipse)

Configurar el archivo application.properties

Importar la base de datos correspondiente (.sql)

Ejecutar la aplicación Spring Boot

Frontend

Acceder al directorio del frontend

Instalar dependencias:

npm install


Ejecutar el proyecto:

npm run dev

🗄️ Base de datos

Cada módulo cuenta con su propia base de datos independiente:

db-comiteAcademico.sql → Módulo Comité Académico

db-tutorias.sql → Programa Institucional de Tutorías

Estas bases de datos reflejan el modelo real del sistema y fueron documentadas mediante ingeniería inversa.

📄 Documentación

El proyecto cuenta con documentación técnica que incluye:

Análisis del sistema

Casos de uso

Modelos conceptuales y relacionales

Diccionario de datos

Desarrollo Backend y Frontend

Medición y retroalimentación (Build–Measure–Learn)

👨‍💻 Autor

Mario Manuel Gutiérrez Bibiano
Proyecto de Residencia Profesional
Ingeniería en Sistemas Computacionales

📜 Licencia

Este proyecto fue desarrollado con fines académicos como parte del proceso de titulación.
Su uso y distribución están sujetos a autorización del autor.