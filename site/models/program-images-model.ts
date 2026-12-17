import BaseModel from "./base-model";

export default interface ProgramImages extends BaseModel {
    program_id: number;
    image_path: string;
}