import BaseModel from "./base-model";

export default interface Term extends BaseModel {
    name: string;
    year: number;
    status: number;
}