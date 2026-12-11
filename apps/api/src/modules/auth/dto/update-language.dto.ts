import type { Language } from '@geo/shared-types';
import { IsIn } from 'class-validator';

const LANGUAGES: Language[] = ['ar', 'en'];

export class UpdateLanguageDto {
  @IsIn(LANGUAGES)
  language!: Language;
}
