import {Injectable, Logger} from "@nestjs/common";
import {InjectRepository} from "@nestjs/typeorm";
import {FormatEntity} from "./entity/format.entity";
import {Repository} from "typeorm";
import {WtnIdFormatDto} from "./DTO/wtn-id-format.dto";

@Injectable()
export class FormatService {
    private readonly logger = new Logger(FormatService.name);
    constructor(
        @InjectRepository(FormatEntity)
        private readonly formatRepository: Repository<FormatEntity>,
    ) {}

    public async findAll(): Promise<FormatEntity[]> {
        this.logger.log("Get all formats found");
        try {
            const formats = await this.formatRepository.find();

            if (formats.length === 0) {
                this.logger.warn("No formats");
            }

            this.logger.log(`Found ${formats.length} formats`);

            return formats;
        } catch (e) {
            this.logger.error('Failed to find a format.', e.stack);
            throw e;
        }
    }

    public async findOne(fullName: string): Promise<WtnIdFormatDto> {
        this.logger.log(`Get format with name: ${fullName}`);
        try {
            const findFormat = await this.formatRepository.findOneBy({
                fullName: fullName
            })

            if (!findFormat) {
                this.logger.warn(`Format with name: ${fullName} not found`);
            }

            // @ts-ignore
            const {id, ...Format} = findFormat;

            return Format;
        } catch (e) {
            this.logger.warn(`Format with name: ${fullName} not found`, e.stack);
            throw e;
        }
    }

    public async newFormat(createData: WtnIdFormatDto): Promise<WtnIdFormatDto> {
        this.logger.log('Add format')
        try {
            const newFormat = this.formatRepository.create({
                fullName: createData.fullName,
                city: createData.city,
                phone: createData.phone,
                email: createData.email,
                type: createData.type,
                target: createData.target
            })

            const saved = await this.formatRepository.save(newFormat);
            this.logger.log(`Saved format with Id: ${saved.id}`);

            const {id, ...Format} = saved;
            return Format;
        } catch (e) {
            this.logger.error('Failed to create format.', e.stack);
            throw e;
        }
    }
}