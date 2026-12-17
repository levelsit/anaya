import BaseModel from "./base-model";

export interface LocationModel extends BaseModel {
    name: string;
    address: string;
    display_order: number;
}