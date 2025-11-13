import {FormatEntity} from "./entity/format.entity";
import {Module} from "@nestjs/common";
import {TypeOrmModule} from "@nestjs/typeorm";
import {FormatController} from "./format.controller";
import {FormatService} from "./format.service";

const entity = [FormatEntity];

@Module({
    imports: [
        TypeOrmModule.forFeature(entity)
    ],
    controllers: [FormatController],
    providers: [FormatService],
    exports: [],
})

export class FormatsModule {}