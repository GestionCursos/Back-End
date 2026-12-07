import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { FirebaseGuard } from './guard/firebase.guard';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {

  const app = await NestFactory.create(AppModule);
  const swaggerConfig = new DocumentBuilder()
    .setTitle('GestionCursos API')
    .setDescription('API para la gestion de cursos, eventos, inscripciones, asistencia, notas, certificados y solicitudes.')
    .setVersion('1.0')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'Firebase ID Token',
        name: 'Authorization',
        description: 'Firebase ID Token obtenido por el cliente.',
        in: 'header',
      },
      'firebase',
    )
    .addTag('App')
    .addTag('Dashboard')
    .addTag('Contenido Home')
    .addTag('Asistencia')
    .addTag('Detalle de Error')
    .addTag('Autoridades')
    .addTag('Certificados')
    .addTag('Estadisticas ITIL')
    .addTag('Usuarios')
    .addTag('Administracion')
    .addTag('Secciones')
    .addTag('Facultades')
    .addTag('Notas')
    .addTag('Organizadores')
    .addTag('Requisitos')
    .addTag('Requisitos de Eventos')
    .addTag('Requisitos de Inscripcion')
    .addTag('Inscripciones')
    .addTag('Eventos')
    .addTag('Reportes')
    .addTag('Solicitudes')
    .addTag('Registro de Aprobacion')
    .addTag('Better Auth')
    .build();
  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('api/docs', app, document, {
    jsonDocumentUrl: 'api/docs-json',
    yamlDocumentUrl: 'api/docs-yaml',
  });

  const firebaseGuard = app.get(FirebaseGuard);
  app.useGlobalGuards(firebaseGuard);
  app.useGlobalPipes(new ValidationPipe({
    transform: true,
    whitelist: true,
    forbidNonWhitelisted: true,
  }));
    app.enableCors();
  await app.listen(process.env.PORT ?? 3001);
}
bootstrap();