import {Body, Controller, Get, Param, Post} from "@nestjs/common";
import {FormatService} from "./format.service";
import {WtnIdFormatDto} from "./DTO/wtn-id-format.dto";

@Controller('format')
export class FormatController {
    constructor(private readonly formatService: FormatService) {}

    @Get('/get')
    async getAllFormats(): Promise<WtnIdFormatDto[]> {
        return this.formatService.findAll();
    }

    @Get('/get/:fullName')
    async getFormatByName(@Param('fullName') fullName: string): Promise<WtnIdFormatDto> {
        return this.formatService.findOne(fullName);
    }

    @Post('/create')
    async createFormat(@Body() createData: WtnIdFormatDto): Promise<WtnIdFormatDto> {
        return this.formatService.newFormat(createData);
    }
}