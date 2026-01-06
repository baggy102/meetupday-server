import { IsEnum, IsString } from 'class-validator';
import { TagType } from '../../entities/tag.entity';

export class CreateTagDto {
  @IsEnum(TagType)
  type: TagType;

  @IsString()
  name: string;
}

