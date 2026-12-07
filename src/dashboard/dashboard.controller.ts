import { Controller, Get, Inject, Injectable } from "@nestjs/common";
import { DashboardService } from "./dashboard.service";
import { ApiCookieAuth, ApiOperation, ApiTags } from "@nestjs/swagger";

@Controller('dashboard')
@ApiTags('Dashboard')
@ApiCookieAuth('session')
export class DashboardController {

    constructor(
        private readonly dashboarService: DashboardService
    ) { }

    @Get("datos")
    @ApiOperation({ summary: 'Obtener estadisticas generales del dashboard' })
    obtenerEstadisticas() {
        return this.dashboarService.datosDashboard();
    }
}