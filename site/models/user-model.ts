import BaseModel from "./base-model";

export default interface User extends BaseModel {
    id: number;
    name: string;
    email: string;
    role: number;
}