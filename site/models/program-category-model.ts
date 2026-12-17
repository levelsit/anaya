import BaseModel from "./base-model";

export default interface ProgramCategory extends BaseModel {
    name: string;
    slug: string;
    description: string | null;
    status: number;
    image_path: string | null;
}