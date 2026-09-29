import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ContratoService } from './contrato.service';
import { CommonDecorators } from 'src/common/decorators/common-decorators.decorator';
import { AuthGuard } from 'src/auth/guards/auth.guard';
import { RolesGuard } from 'src/roles/guards/roles.guard';
import { RolesEnum } from 'src/roles/enums/roles.enum';
import { Roles } from 'src/roles/decorators/get-roles.decorator';
import {
  ApiCreateResponse,
  ApiGetListResponse,
  ApiUpdateStatusResponse,
} from 'src/common/decorators/modular-api-responses.decorator';
import { CreateContractResponseDto } from './dto/response/create-contract-response.dto';
import { CreateContractRequestDto } from './dto/request/create-contrato.dto';
import { GetUser } from 'src/auth/decorators/get-user.decorator';
import { TransformResponse } from 'src/common/dtos/base-responses.dto';
import { GetContractResponseDto } from './dto/response/get-contract-response.dto';
import { ValidateAdmin } from 'src/common/decorators/validate-admin.decorator';
import { GetContractPagedRequest } from './dto/request/get-contrato-paged.dto';
import { GetContractPagedResponseDto } from './dto/response/get-contract-paged-response.dto';

@Roles(RolesEnum.ADMINGOD, RolesEnum.ADMINISTRADOR)
@CommonDecorators('Contratos', AuthGuard, RolesGuard)
@Controller('contratos')
export class ContratoController {
  constructor(private readonly contratosService: ContratoService) {}

  @Post('locales')
  @ApiCreateResponse(
    CreateContractResponseDto,
    'Para generar un nuevo contrato de arrendamiento y asignar usuarios',
  )
  async create(
    @Body() createContractDto: CreateContractRequestDto,
    @GetUser('sub') sub: number,
    @ValidateAdmin() isAdmin: boolean,
  ): Promise<CreateContractResponseDto> {
    const contract = await this.contratosService.create(
      sub,
      isAdmin,
      createContractDto,
    );

    return TransformResponse.fromEntity<CreateContractResponseDto>(
      CreateContractResponseDto,
      contract,
    );
  }

  @Get('paginacion')
  @ApiGetListResponse(
    GetContractPagedResponseDto,
    'Para obtener todos los contratos y sus datos de manera paginada.',
    false,
  )
  async findAll(
    @Query() request: GetContractPagedRequest,
  ): Promise<GetContractPagedResponseDto> {
    const { total, data } = await this.contratosService.findAll(request);

    return {
      total,
      data: TransformResponse.fromEntityArray<GetContractResponseDto>(
        GetContractResponseDto,
        data,
      ),
    };
  }

  @Patch(':id/finalizar')
  @ApiUpdateStatusResponse('Para finalizar o revocar un contrato activo')
  async revokeContract(
    @Param('id', ParseIntPipe) id: number,
    @GetUser('sub') sub: number,
  ): Promise<void> {
    return await this.contratosService.revokeContract(id, sub);
  }
}
