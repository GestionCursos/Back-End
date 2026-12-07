# GestionCursos - API Back-End

API desarrollada con NestJS 11 y PostgreSQL para administrar cursos, eventos, inscripciones, asistencia, notas, certificados, solicitudes y estadisticas.

## Tecnologias

- Node.js 24
- NestJS 11
- TypeScript 5.9
- PostgreSQL y TypeORM
- Better Auth
- RustFS (API compatible con S3)
- GitHub REST API
- Swagger / OpenAPI
- PDFKit y QRCode

## Requisitos

- Node.js 22.22.1 o superior
- npm
- PostgreSQL
- Bucket privado en RustFS y credenciales S3
- Token personal de GitHub para las funciones que consultan repositorios

## Instalacion

```bash
npm install
```

Crear el archivo de entorno:

```powershell
Copy-Item .env-example .env
```

Completar las credenciales reales antes de iniciar la API.

## Variables de entorno

Consulte [.env-example](.env-example).

Variables principales:

| Variable | Descripcion |
| --- | --- |
| `PORT` | Puerto HTTP. Valor por defecto: `3001`. |
| `DB_HOST` | Host de PostgreSQL. |
| `DB_PORT` | Puerto de PostgreSQL. |
| `DB_USERNAME` | Usuario de PostgreSQL. |
| `DB_PASSWORD` | Clave de PostgreSQL. |
| `DB_NAME` | Nombre de la base de datos. |
| `BETTER_AUTH_SECRET` | Secreto de firma/cifrado de Better Auth (minimo 32 caracteres). |
| `BETTER_AUTH_URL` | URL base publica de la API. |
| `FRONTEND_URL` | Origen autorizado del frontend para CORS y cookies. |
| `RUSTFS_ENDPOINT` | Endpoint S3 de RustFS usado por el backend. |
| `RUSTFS_PUBLIC_ENDPOINT` | Endpoint S3 accesible desde el navegador para las URL firmadas. Si se omite, usa `RUSTFS_ENDPOINT`. |
| `RUSTFS_REGION` | Region S3. Valor por defecto: `us-east-1`. |
| `RUSTFS_BUCKET` | Bucket privado que almacena certificados y plantillas. |
| `RUSTFS_USER` | Access key del usuario de RustFS. |
| `RUSTFS_PASS` | Secret key del usuario de RustFS. |
| `RUSTFS_CERTIFICATE_TEMPLATE_KEY` | Clave del objeto de la plantilla dentro del bucket. |
| `GITHUB_TOKEN` | Token personal de GitHub. |
| `GITHUB_OWNER` | Organizacion o propietario de GitHub. |
| `GITHUB_BACKEND_REPO` | Repositorio back-end. |
| `GITHUB_FRONTEND_REPO` | Repositorio front-end. |
| `API_URL_CORREO` | Endpoint usado para enviar correos. |

Nunca confirme `.env` ni archivos de claves privadas.

## Almacenamiento en RustFS (S3)

RustFS, compatible con la API S3, almacena tanto los certificados PDF y su plantilla como los archivos e imagenes subidos desde la plataforma (fotos de perfil, autoridades, eventos, documentos de requisitos y adjuntos de solicitudes). Configure el bucket como privado.

- **Certificados PDF y plantilla**: la API lee la plantilla definida en `RUSTFS_CERTIFICATE_TEMPLATE_KEY`, sube los certificados generados al bucket y devuelve URL firmadas de descarga con vigencia de una hora (`RUSTFS_PUBLIC_ENDPOINT` debe ser accesible desde el navegador; si se omite, usa `RUSTFS_ENDPOINT`).
- **Archivos generales**: el modulo `Storage` expone `POST /storage/upload` (`multipart/form-data` con `file` y `folder` permitido: `general`, `usuarios`, `autoridades`, `eventos`, `requisitos`, `solicitudes`; maximo 10 MB; formatos JPG, PNG, WEBP, GIF, PDF, DOC/DOCX, XLS/XLSX) y `GET /storage/file?key=<clave>` para servir los archivos almacenados bajo `uploads/`.

## Autenticacion y sesion

La autenticacion se gestiona con Better Auth y PostgreSQL; Firebase ya no es requerido por esta aplicacion.

Las rutas protegidas requieren la cookie de sesion HttpOnly emitida al iniciar sesion. En solicitudes desde el frontend se deben enviar credenciales:

```http
Cookie: better-auth.session_token=<session-token>
```

El navegador debe usar `credentials: 'include'` (Fetch) o `withCredentials: true` (Axios).

## Roles y estados de las personas (`Personas`)

Cada perfil en la tabla `Personas` esta vinculado 1 a 1 con `user.id` de Better Auth (`auth_user_id`) e incluye los campos `rol`, `estado` y `fecha_eliminacion`:

### Roles del sistema

| Rol | Creacion | Alcance principal |
| --- | --- | --- |
| `estudiante` | Registro publico (`POST /auth/registro` + `POST /usuario`) | Acceso al panel de cliente, perfil personal, inscripcion a eventos y descarga de certificados. |
| `admin` | Administrador principal | Acceso completo al panel administrativo; unico rol autorizado para crear usuarios administrativos (`POST /admin/usuarios`) y aprobar/gestionar solicitudes administrativas. |
| `admin2` | Creado por `admin` (`POST /admin/usuarios`) | Administracion general (dashboard, eventos, secciones, autoridades, mision/vision, reportes, calificaciones, inscripciones, solicitudes y auditoria). |
| `desarrollador` | Creado por `admin` (`POST /admin/usuarios`) | Gestion de solicitudes tecnicas, estadisticas ITIL y auditoria. |

### Estados de las personas

- La columna `estado` es de tipo texto (`string`) sin `enum` restringido en la base de datos ni en `CreateUsuarioDto`.
- **`activo`**: es el estado asignado automaticamente al registrar estudiantes o al crear usuarios `admin2` / `desarrollador` desde `POST /admin/usuarios`.
- **Otros estados (por ejemplo, `inactivo`)**: la interfaz compara `estado === 'activo'` para mostrar el estado activo; cualquier otro valor se representa como inactivo.
- **Borrado logico (`fecha_eliminacion`)**: `DELETE /usuario/:id` ejecuta un `softDelete` sobre `Personas` completando `fecha_eliminacion`, sin modificar la columna `estado`.

## Swagger / OpenAPI

Inicie la API y abra:

- Swagger UI: `http://localhost:3001/api/docs`
- OpenAPI JSON: `http://localhost:3001/api/docs-json`
- OpenAPI YAML: `http://localhost:3001/api/docs-yaml`

Swagger incluye:

- El esquema de autenticacion por cookie de sesion Better Auth.
- Las etiquetas por modulo.
- Los cuerpos de solicitud generados desde los DTO.
- Los parametros de ruta y consulta.
- Los endpoints marcados como publicos o protegidos.

## Ejecucion

Desarrollo con recarga:

```bash
npm run start:dev
```

Compilacion:

```bash
npm run build
```

Produccion:

```bash
npm run start:prod
```

La API escucha en `http://localhost:3001` por defecto.

## Docker

```bash
docker build -t gestion-cursos-backend .
docker run --env-file .env -p 3001:3001 gestion-cursos-backend
```

## Better Auth

Better Auth esta integrado con PostgreSQL y usa email/password.

Rutas generadas por el modulo:

- Base: `http://localhost:3001/api/auth`
- Registro, inicio de sesion y gestion de sesiones segun los endpoints de Better Auth.

Endpoints personalizados compatibles:

```http
POST /auth/registro
Content-Type: application/json

{
  "email": "persona@example.com",
  "password": "ClaveSegura123"
}
```

```http
POST /auth/login
Content-Type: application/json

{
  "email": "persona@example.com",
  "password": "ClaveSegura123"
}
```

El inicio de sesion emite la cookie HttpOnly de Better Auth; no devuelve un JWT ni un token de sesion en el cuerpo. Tambien estan disponibles las rutas estandar bajo `/api/auth` (por ejemplo `GET /api/auth/get-session`, `POST /api/auth/sign-out`, `POST /api/auth/change-password`, `POST /api/auth/request-password-reset` y `POST /api/auth/reset-password`; el envio de correos de recuperacion utiliza `API_URL_CORREO`).

La carga de variables `.env` se ejecuta de forma temprana mediante `src/lib/load-env.ts` antes de inicializar Better Auth y TypeORM.

El registro solo crea la cuenta Better Auth. El perfil se crea por separado mediante `POST /usuario` una vez autenticado y queda asociado al ID de Better Auth (o mediante `POST /admin/usuarios` cuando un `admin` crea cuentas `admin2` o `desarrollador`). El perfil se almacena en `Personas`; las inscripciones y solicitudes usan ese mismo ID.

Las rutas protegidas aceptan cookies con credenciales, no Firebase ID Tokens. CORS permite el origen indicado en `FRONTEND_URL` (incluyendo metodos `GET`, `HEAD`, `PUT`, `PATCH`, `POST`, `DELETE`, `OPTIONS`) y habilita credenciales.

Las tablas de Better Auth estan mapeadas como entidades TypeORM:

- `BetterAuthUser`
- `BetterAuthSession`
- `BetterAuthAccount`
- `BetterAuthVerification`

Las relaciones disponibles son:

- `BetterAuthUser.sessions`: sesiones asociadas al usuario.
- `BetterAuthUser.accounts`: cuentas asociadas al usuario.
- `BetterAuthSession.user`: usuario propietario de la sesion.
- `BetterAuthAccount.user`: usuario propietario de la cuenta.
- `BetterAuthUser.persona` y `Usuario.authUser`: relacion uno a uno entre la cuenta y el perfil.

Ejemplo de consulta:

```ts
const user = await betterAuthUserRepository.findOne({
  where: { email: 'persona@example.com' },
  relations: {
    sessions: true,
    accounts: true,
  },
});
```

El modelo anterior de perfiles basado en UID de Firebase ya no es compatible. Al cambiar desde ese esquema, recrea la base de datos de desarrollo antes de iniciar la aplicacion; `synchronize: true` no convierte IDs de Firebase existentes a IDs Better Auth.

## Pruebas

```bash
npm run test
npm run test:e2e
```

## Modulos principales

- `App`
- `Dashboard`
- `Contenido Home`
- `Asistencia`
- `Detalle de Error`
- `Autoridades`
- `Certificados`
- `Estadisticas ITIL`
- `Usuarios`
- `Administracion`
- `Secciones`
- `Facultades`
- `Notas`
- `Organizadores`
- `Requisitos`
- `Requisitos de Eventos`
- `Requisitos de Inscripcion`
- `Inscripciones`
- `Eventos`
- `Reportes`
- `Solicitudes`
- `Registro de Aprobacion`
- `Storage`
