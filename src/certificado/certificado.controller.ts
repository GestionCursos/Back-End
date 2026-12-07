import { Controller, Get, Post, Body, NotFoundException, Request, Param } from '@nestjs/common';
import { CertificadoService } from './certificado.service';
import { CreateCertificadoDto } from './dto/create-certificado.dto';
import { PdfService } from 'src/pdf/pdf.service';
import { FirebaseService } from 'src/firebase/firebase.service';
import { Public } from 'src/guard/decorators/public.decorator';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

@Controller('certificado')
@ApiTags('Certificados')
export class CertificadoController {
  constructor(
    private readonly certificadoService: CertificadoService,
    private readonly firebaseService: FirebaseService,
    private readonly pdfService: PdfService,
  ) { }

  @Post()
  @ApiBearerAuth('firebase')
  @ApiOperation({ summary: 'Generar y publicar certificados PDF' })
  async generarCertificados(@Body() createCertificadoDto: CreateCertificadoDto) {
    const certificados: { id_inscripcion: number; url: string }[] = [];
    const data = await this.certificadoService.crearCertificados(createCertificadoDto);
    if (!data.inscripciones || data.inscripciones.length === 0) {
      throw new NotFoundException('No hay inscripciones aprobadas para este evento');
    }
    for (let i = 0; i < data.inscripciones.length; i++) {
      const da = {
        ...data,
        inscripciones: data.inscripciones[i]
      }
      // Generar PDF en buffer
      const pdfBuffer = await this.pdfService.generatePdf(da);

      // Nombre del archivo en Firebase Storage
      const filename = `certificados/certificado_${da.inscripciones.id_inscripcion}_2.pdf`; // carpeta + nombre único

      // Subir buffer a Firebase Storage
      const publicUrl = await this.firebaseService.uploadFile(pdfBuffer, filename, 'application/pdf');

      // Retornar la URL pública al cliente
      // Agregar al array de resultado
      certificados.push({
        id_inscripcion: da.inscripciones.id_inscripcion,
        url: publicUrl,
      });
    }
    return this.certificadoService.createMasiveCertife(createCertificadoDto.idEvento, certificados);
  }

  @Get('comprobar/:id')
  @Public()
  @ApiOperation({ summary: 'Comprobar la validez de un certificado' })
  comprovarCertificado(@Param('id') id: number) {
    return this.certificadoService.comprobar(id);
  }

  @Get()
  @ApiBearerAuth('firebase')
  @ApiOperation({ summary: 'Obtener los certificados del usuario autenticado' })
  obtenerCertificadosPorIdUser(@Request() req) {
    return this.certificadoService.obtenerCertificadosPorIdUsuario(req.userUid);
  }

}