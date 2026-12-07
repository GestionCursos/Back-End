import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateEventoDto } from './dto/create-evento.dto';
import { UpdateEventoDto } from './dto/update-evento.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Evento } from './entities/evento.entity';
import { DataSource, Repository } from 'typeorm';
import { SeccionesService } from 'src/secciones/secciones.service';
import { FacultadService } from 'src/facultad/facultad.service';
import { OrganizadorService } from 'src/organizador/organizador.service';
import { isEmpty } from 'class-validator';
import { RequisitoService } from 'src/requisito/requisito.service';
import { EventoResumenDTO } from './dto/EventoResumenDTO';

@Injectable()
export class EventoService {
  async reporteOrganizador(id: number) {
    const organizador = await this.dataSource.query(`
      select o.id_organizador as id,o.nombre,o.institucion,o.correo from "Organizador" o where o.id_organizador=$1;
    `, [id])
    const cursos = await this.dataSource.query(
      `
      select
        e.nombre,
        COUNT(*) as inscritos,
        AVG(n.nota) as promedio
      from
        notas n
      inner join "Inscripciones" i on
        n.id_inscripcion = i.id_inscripcion
      inner join "Eventos" e on
        i.id_evento = e.id_evento
      where
        e.id_organizador = $1
      group by
        e.nombre;
      `, [id]
    )
    const data = {
      organizador: {
        ...organizador[0]
      },
      cursos: [...cursos]
    }
    return data;
  }

  async getEventosPopulares() {
    const eventos = await this.eventoRepository
      .createQueryBuilder('evento')
      .innerJoin('Inscripciones', 'inscripcion', 'inscripcion.evento = evento.id_evento')
      .innerJoin('evento.idOrganizador', 'organizador')
      .where('evento.visible = :visible', { visible: true })
      .select([
        'evento.id_evento AS id_evento',
        'evento.nombre AS nombre',
        'evento.urlFoto AS urlFoto',
        'organizador.nombre AS organizador',
        'evento.numeroHoras AS duracion',
        'COUNT(inscripcion.evento) AS estudiantes'
      ])
      .groupBy('evento.id_evento,organizador.nombre')
      .orderBy('estudiantes', 'DESC')
      .limit(4)
      .getRawMany();
    return eventos;
  }
  async findAllReportes() {
    const eventos = await this.eventoRepository
      .createQueryBuilder('evento')
      .innerJoin('Inscripciones', 'inscripcion', 'inscripcion.evento = evento.id_evento')
      .where('evento.visible = :visible', { visible: true })
      .andWhere('(evento.nota_aprovacion IS NOT NULL OR evento.requiere_asistencia IS NOT NULL)')
      .select(['evento.id_evento', 'evento.nombre'])
      .groupBy('evento.id_evento')
      .getRawMany();
    return eventos.map(evento => ({
      id_evento: evento.evento_id_evento,
      nombre: evento.evento_nombre
    }));
  }

  constructor(
    @InjectRepository(Evento)
    private readonly eventoRepository: Repository<Evento>,
    private readonly seccionesService: SeccionesService,
    private readonly facultadService: FacultadService,
    private readonly organizadorService: OrganizadorService,
    private readonly dataSource: DataSource,
    private readonly requisitoService: RequisitoService
  ) { }
  async create(createEventoDto: CreateEventoDto) {
    let carrera;
    if (createEventoDto.facultades || !isEmpty(createEventoDto.facultades)) {
      carrera = await this.facultadService.findByIds(createEventoDto.facultades);
    }
    let requisito;
    if (createEventoDto.requisitos) {
      requisito = await this.requisitoService.findByIds(createEventoDto.requisitos);
    }
    const secciones = await this.seccionesService.findOne(createEventoDto.idSeccion);
    const organizador = await this.organizadorService.findOne(createEventoDto.idOrganizador);
    const eventoPreparado = this.eventoRepository.create({
      ...createEventoDto,
      idSeccion: secciones,
      carreras: carrera,
      idOrganizador: organizador,
      requisitos: requisito
    });

    return await this.eventoRepository.save(eventoPreparado);
  }

  async findAll() {
    return await this.eventoRepository.find({ where: { visible: true } });
  }

  async findOne(id: number) {
    const evento = await this.eventoRepository.findOne({
      where: { id_evento: id },
      relations:{
        carreras:true,idSeccion:true,idOrganizador:true,requisitos:true
      } 
    });
    if (!evento) throw new NotFoundException("No se encontro el evento buscado")
    return evento;
  }
  async findOneApi(id: number) {
    const evento = await this.eventoRepository.findOne({
      where: { id_evento: id }, relations: {carreras:true}
    });
    if (!evento) throw new NotFoundException("No se encontro el evento buscado")
    return evento;
  }

  async update(id: number, updateEventoDto: UpdateEventoDto) {
    const eventoEncontrado = await this.eventoRepository.findOne({ 
      where: { id_evento: id },
      relations: {requisitos:true,idOrganizador:true}
    });
    
    if (!eventoEncontrado) {
      throw new NotFoundException(`Evento con id ${id} no encontrado`);
    }

    // Verificar si el evento ya comenzó
    const fechaInicio = new Date(eventoEncontrado.fechaInicio);
    const ahora = new Date();
    
    if (fechaInicio <= ahora) {
      throw new Error('No se puede editar un evento que ya ha comenzado');
    }

    // Actualizar las propiedades básicas
    Object.assign(eventoEncontrado, updateEventoDto);

    // Manejar relaciones si se proporcionan
    if (updateEventoDto.requisitos) {
      const requisitos = await this.requisitoService.findByIds(updateEventoDto.requisitos);
      eventoEncontrado.requisitos = requisitos;
    }

    if (updateEventoDto.idSeccion) {
      const seccion = await this.seccionesService.findOne(updateEventoDto.idSeccion);
      eventoEncontrado.idSeccion = seccion;
    }

    if (updateEventoDto.idOrganizador) {
      const organizador = await this.organizadorService.findOne(updateEventoDto.idOrganizador);
      eventoEncontrado.idOrganizador = organizador;
    }

    const eventoActualizado = await this.eventoRepository.save(eventoEncontrado);
    return eventoActualizado;
  }

  async finalizarEvento(id: number) {
    const eventoEncontrado = await this.eventoRepository.findOne({ where: { id_evento: id } });
    if (!eventoEncontrado) {
      throw new NotFoundException(`Evento con id ${id} no encontrado`);
    }

    eventoEncontrado.estado = "Finalizado";
    await this.eventoRepository.save(eventoEncontrado);
  }


  remove(id: number) {
    return this.eventoRepository.softDelete(id);
  }

  async obtenerUltimos(): Promise<{ nombre: string; visible: boolean }[]> {
    return await this.eventoRepository.find({
      select: {nombre:true,visible:true},
      order: { id_evento: 'DESC' },
      take: 5,
    });
  }

  async reporteCurso(id: number) {
    const datosGeneralesEvento = await this.findOne(id);

    const response = await this.dataSource.query(`
        select
          u.nombres || ' ' || u.apellidos as Estudiante,
          u.correo,
          n.nota,
          a.porcentaje_asistencia as "asistencia",
          case
            when coalesce(n.nota, 100) >= coalesce(e.nota_aprovacion, 90)
            and coalesce(a.porcentaje_asistencia, 100) >= coalesce(e.requiere_asistencia, 90) then 'Aprobado'
            else 'Reprobado'
          end as estado
        from
          "Inscripciones" i
        inner join "Eventos" e on
          e.id_evento = i.id_evento
        inner join "Personas" u on
          u.auth_user_id = i.id_usuario
        left join notas n on
          n.id_inscripcion = i.id_inscripcion
        left join asistencias a on
          a.id_inscripcion = i.id_inscripcion
        where
          e.id_evento = $1
          and coalesce(n.nota, 100) >= coalesce(e.nota_aprovacion, 90)
          and coalesce(a.porcentaje_asistencia, 100) >= coalesce(e.requiere_asistencia, 90);
      `, [id]);
    const data = {
      nombre_evento: datosGeneralesEvento.nombre,
      instructor: datosGeneralesEvento.idOrganizador.nombre,
      estudiantes: response
    }
    return data;
  }

  async findOneResumen(id: number): Promise<EventoResumenDTO> {
    const evento = await this.eventoRepository
      .createQueryBuilder('evento')
      .leftJoin('evento.idOrganizador', 'organizador')
      .leftJoin('evento.idSeccion', 'seccion')
      .select([
        'evento.id_evento',
        'evento.nombre',
        'evento.tipoEvento',
        'evento.numeroHoras',
        'evento.modalidad',
        'evento.descripcion',
        'organizador.nombre',
        'organizador.institucion',
        'seccion.nombre'
      ])
      .where('evento.id_evento = :id', { id })
      .getOne();

    if (!evento) throw new NotFoundException("No se encontró el evento buscado");

    return {
      id: evento.id_evento,
      nombre: evento.nombre,
      tipoEvento: evento.tipoEvento,
      numeroHoras: evento.numeroHoras,
      modalidad: evento.modalidad,
      descripcion: evento.descripcion,
      organizadorNombre: evento.idOrganizador.nombre,
      organizadorInstitucion: evento.idOrganizador.institucion,
      seccionNombre: evento.idSeccion.nombre,
    };
  }
  async obtenerRecientes(): Promise<any[]> {
    const eventos = await this.eventoRepository.find({
      where: { visible: true },
      order: { fechaInicio: 'DESC' },
      relations: {idOrganizador:true},
      take: 5,
    });

    return eventos.map(evento => ({
      id_evento: evento.id_evento,
      nombre: evento.nombre,
      tipo_evento: evento.tipoEvento,
      fecha_inicio: evento.fechaInicio,
      fecha_fin: evento.fechaFin,
      modalidad: evento.modalidad,
      url_foto: evento.urlFoto,
      organizador: evento.idOrganizador?.nombre ?? 'Desconocido',
    }));
  }

}