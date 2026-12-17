import BaseModel from "./base-model";

export interface ServiceStatusModel extends BaseModel {
    key: string;
    label: string;
    text_color: string;
    bg_color: string;
}