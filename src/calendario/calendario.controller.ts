import { Controller, Get, Query } from '@nestjs/common';
import { CommonDecorators } from 'src/common/decorators/common-decorators.decorator';
import { AuthGuard } from 'src/auth/guards/auth.guard';
import { GetCalendarPreviewRequestDto } from './dto/request/get-calendar-preview-request.dto';
import { ApiGetOneCustomResponse } from 'src/common/decorators/modular-api-responses.decorator';
import { GetCalendarPreviewResponseDto } from './dto/response/get-calendar-preview-response.dto';
import { GetCalendarDataResponseDto } from './dto/response/get-calendar-data-response.dto';
import { CalendarioService } from './calendario.service';
import { GetCalendarDataRequestDto } from './dto/request/get-calendar-data-request.dto';

@CommonDecorators('Calendario', AuthGuard)
@Controller('calendario')
export class CalendarioController {
  constructor(private readonly calendarService: CalendarioService) {}

  @Get('previsualizacion')
  @ApiGetOneCustomResponse(
    GetCalendarPreviewResponseDto,
    'Para obtener previsualizacion del calendario y sus eventos.',
  )
  async getPreviewData(
    @Query() request: GetCalendarPreviewRequestDto,
  ): Promise<GetCalendarPreviewResponseDto> {
    const { fechaInicio, fechaFin } = request;

    return await this.calendarService.getCalendarPreview(fechaInicio, fechaFin);
  }

  @Get('data')
  @ApiGetOneCustomResponse(
    GetCalendarDataResponseDto,
    'Para obtener la informacion preliminar del calendario por rango de fecha.',
  )
  async getData(
    @Query() request: GetCalendarDataRequestDto,
  ): Promise<GetCalendarDataResponseDto> {
    const { fechaInicio, fechaFin } = request;

    return await this.calendarService.getCalendarData(fechaInicio, fechaFin);
  }
}
