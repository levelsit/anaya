import BaseModel from "./base-model";

export interface ServiceModel extends BaseModel {
    name: string;
    href: string;
    display_order: number;
    is_active: number;
}