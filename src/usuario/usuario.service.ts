import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { CreateAdminUsuarioDto } from './dto/create-admin-usuario.dto';
import { Usuario } from './entities/usuario.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { FacultadService } from 'src/facultad/facultad.service';
import { Facultad } from 'src/facultad/entities/facultad.entity';
import { BetterAuthUser } from 'src/auth/entities/better-auth-user.entity';
import { AuthService } from 'src/auth/auth.service';

@Injectable()
export class UsuarioService {
  async getDashboardData(authUserId: string) {
    // 1. Obtener usuario
    const usuario = await this.usuarioRepository.findOne({
      where: { authUserId },
      relations: ['idCarrera'],
    });

    if (!usuario) {
      throw new NotFoundException('Usuario no encontrado');
    }

    console.log('Usuario encontrado:', {
      authUserId: usuario.authUserId,
      nombres: usuario.nombres,
      idCarrera: usuario.idCarrera,
      carreraNombre: usuario.idCarrera?.nombre
    });

    // 3. Obtener eventos inscritos con detalle
    const eventosInscritos = await this.dataSource.query(
      `
    SELECT 
      i.id_inscripcion,
      i.id_evento,
      json_build_object(
        'id_evento', e.id_evento,
        'nombre', e.nombre,
        'tipo_evento', e.tipo_evento,
        'fecha_inicio', e.fecha_inicio,
        'fecha_fin', e.fecha_fin,
        'modalidad', e.modalidad,
        'num_horas', e.numero_horas,
        'costo', e.costo,
        'categoria_area', e.categoria,
        'descripcion', e.descripcion,
        'url_foto', e.url_foto
      ) AS evento,
      i.fecha_inscripcion,
      i.estado_inscripcion,
      o.nombre as organizador,
      n.nota ,
      a.porcentaje_asistencia
    FROM "Inscripciones" i
    INNER JOIN "Eventos" e ON e.id_evento = i.id_evento
    inner join "Organizador" o  on e.id_organizador =o.id_organizador
    full join notas n  on n.id_inscripcion =i.id_inscripcion
    full join asistencias a  on a.id_inscripcion = i.id_inscripcion
    WHERE i.id_usuario = $1
    `,
      [authUserId],
    );

    const certificados = await this.dataSource.query(`
      select
        count(*)
      from
        certificados c
      inner join "Inscripciones" i on
        c.id_inscripcion = i.id_inscripcion
      inner join "Personas" u on
      u.auth_user_id = i.id_usuario
      where
        u.auth_user_id = $1;

      `, [authUserId]);
    // 4. Devolver el JSON final
    return {
      user: {
        authUserId: usuario.authUserId,
        nombres: usuario.nombres,
        apellidos: usuario.apellidos,
        correo: usuario.correo,
        cedula: "151351351351",
        telefono: usuario.telefono,
        direccion: usuario.direccion,
        rol: usuario.rol?.trim() || '',
        carrera: usuario.idCarrera?.nombre ?? null,
        estado: usuario.estado,
        url_foto: usuario.url_foto ?? '/placeholder-user.jpg',
        certificados: certificados[0].count || 0,
      },
      eventosInscritos,
    };
  }

  constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,
    @InjectRepository(BetterAuthUser)
    private readonly betterAuthUserRepository: Repository<BetterAuthUser>,
    private readonly carreraService: FacultadService,
    private readonly dataSource: DataSource,
    private readonly authService: AuthService,
  ) { }

  async create(createUsuarioDto: CreateUsuarioDto, authUserId: string) {
    const authUser = await this.betterAuthUserRepository.findOneBy({
      id: authUserId,
    });
    if (!authUser) {
      throw new NotFoundException('No se encontró la cuenta autenticada');
    }

    let carrera: Facultad | null = null;
    if (createUsuarioDto.carrera) {
      carrera = await this.carreraService.findByNombre(createUsuarioDto.carrera);
    }

    const usuario = this.usuarioRepository.create(createUsuarioDto);
    usuario.authUserId = authUser.id;
    usuario.correo = authUser.email;
    if (carrera) {
      usuario.idCarrera = carrera;
    }
    const savedUsuario = await this.usuarioRepository.save(usuario);
    return savedUsuario;
  }

  async findAll() {
    const buscarTodo = await this.usuarioRepository.find();
    if (!buscarTodo) {
      throw new NotFoundException("Error de Conexion");
    }
    return buscarTodo;
  }

  async findOne(id: string) {
    const buscarUno = await this.usuarioRepository.findOne({ where: { authUserId: id }, relations: ['idCarrera'] });
    if (!buscarUno) {
      throw new NotFoundException("No se encontro al Usuario");
    }
    return buscarUno;
  }

  async update(id: string, updateUsuarioDto: UpdateUsuarioDto) {
    // Primero buscar el usuario existente
    const usuario = await this.usuarioRepository.findOne({ 
      where: { authUserId: id },
      relations: ['idCarrera'] 
    });
    
    if (!usuario) {
      throw new NotFoundException('Usuario no encontrado');
    }
    const authUser = await this.betterAuthUserRepository.findOneBy({ id });
    if (!authUser) {
      throw new NotFoundException('No se encontró la cuenta autenticada');
    }

    // Si se está actualizando la carrera, buscar la nueva carrera
    if (updateUsuarioDto.carrera) {
      const nuevaCarrera = await this.carreraService.findByNombre(updateUsuarioDto.carrera);
      if (nuevaCarrera) {
        usuario.idCarrera = nuevaCarrera;
      }
      // Remover el campo carrera del DTO ya que no es una columna directa
      const { carrera, ...restDto } = updateUsuarioDto;
      Object.assign(usuario, restDto);
    } else {
      Object.assign(usuario, updateUsuarioDto);
    }
    usuario.correo = authUser.email;

    const savedUsuario = await this.usuarioRepository.save(usuario);
    return savedUsuario;
  }

  async remove(id: string) {
    return await this.usuarioRepository.softDelete({ authUserId: id });
  }

  async findRol(id: string) {
    const usuario = await this.usuarioRepository.findOneBy({ authUserId: id });
    if (!usuario) {
      throw new NotFoundException("Usuario no encontrado");
    }
    return {
      rol: usuario.rol?.trim() || '',
      urlUserImg: usuario.url_foto,
      username: usuario.nombres + ' ' + usuario.apellidos,
    };
  }

  async findUsuariosPorEvento(idEvento: number) {
    const result = await this.dataSource.query(
      `
      SELECT jsonb_build_object(
        'nota_aprovacion', e.nota_aprovacion,
        'requiere_asistencia', e.requiere_asistencia,
        'usuarios', jsonb_agg(
          jsonb_build_object(
            'id', i.id_inscripcion,
            'nombre', u.nombres || ' ' || u.apellidos
          )
        )
      ) AS resultado
      FROM "Personas" u
      INNER JOIN "Inscripciones" i ON u.auth_user_id = i.id_usuario
      INNER JOIN "Eventos" e ON e.id_evento = i.id_evento
      LEFT JOIN notas n ON n.id_inscripcion = i.id_inscripcion
      WHERE e.id_evento = $1
        AND i.estado_inscripcion = 'Aprobado'
        AND n.nota IS NULL
        AND NOT EXISTS (
          SELECT 1 FROM asistencias a WHERE a.id_inscripcion = i.id_inscripcion AND a.porcentaje_asistencia IS NOT NULL
        )
      GROUP BY e.nota_aprovacion, e.requiere_asistencia;
        `,
      [idEvento]
    );

    if (result.length === 0 || !result[0]?.resultado) {
      return {
        usuarios: [],
        nota_aprovacion: null,
        requiere_asistencia: false
      };
    }
    return result[0].resultado;
  }

  async createAdminUsuario(dto: CreateAdminUsuarioDto, requesterAuthUserId: string) {
    const requester = await this.usuarioRepository.findOneBy({ authUserId: requesterAuthUserId });
    if (!requester || requester.rol?.trim() !== 'admin') {
      throw new ForbiddenException('Solo el administrador principal puede crear usuarios administrativos');
    }

    const authUser = await this.authService.createUser({
      email: dto.correo,
      password: dto.password,
    });

    try {
      const usuario = this.usuarioRepository.create({
        authUserId: authUser.id,
        nombres: dto.nombres.trim(),
        apellidos: dto.apellidos.trim(),
        correo: authUser.email,
        telefono: dto.telefono?.trim() || '',
        direccion: ' ',
        rol: dto.rol,
        estado: 'activo',
        url_foto: '/placeholder-user.jpg',
      });
      return await this.usuarioRepository.save(usuario);
    } catch (error) {
      await this.betterAuthUserRepository.delete({ id: authUser.id });
      throw error;
    }
  }

  async getUsuariosAdmin() {
    const [usersAdmin, usersDesarrolladores] = await Promise.all([
      this.usuarioRepository.find({
        where: { rol: 'admin2' },
        relations: { authUser: true },
        select: {
          authUserId: true,
          nombres: true,
          apellidos: true,
          correo: true,
          telefono: true,
          estado: true,
          authUser: { createdAt: true },
        },
      }),
      this.usuarioRepository.find({
        where: { rol: 'desarrollador' },
        relations: { authUser: true },
        select: {
          authUserId: true,
          nombres: true,
          apellidos: true,
          correo: true,
          telefono: true,
          estado: true,
          authUser: { createdAt: true },
        },
      }),
    ]);

    const formatUser = (user: Usuario) => ({
      authUserId: user.authUserId,
      nombres: user.nombres,
      apellidos: user.apellidos,
      correo: user.correo,
      telefono: user.telefono,
      estado: user.estado,
      fechaCreacion: user.authUser?.createdAt ?? null,
    });

    return {
      usersAdmin: usersAdmin.map(formatUser),
      usersDesarrolladores: usersDesarrolladores.map(formatUser),
    };
  }
  async usuarioEstaInscritoEnEvento(uid: string, idEvento: number) {
    const inscripcion = await this.dataSource.query(
      `
      SELECT i.id_inscripcion
      FROM "Inscripciones" i
      INNER JOIN "Eventos" e ON e.id_evento = i.id_evento
      WHERE i.id_usuario = $1 AND e.id_evento = $2
      `,
      [uid, idEvento]
    );
    if (inscripcion.length > 0) {
      return ({ mensaje: "El usuario ya se encuentra inscrito en este evento" });
    }
    return false
  }

  async findUserAnonimo() {
    const user = await this.usuarioRepository.findOneBy({ correo: 'anonimo@gmail.com' });
    if (!user) throw new NotFoundException('No se a encontrado el usuario');
    return user;
  }
}