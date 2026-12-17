import BaseModel from "./base-model";

export default interface ClinicImages extends BaseModel {
    clinic_id: number;
    image_path: string;
}   