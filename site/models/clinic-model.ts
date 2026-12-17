import BaseModel from "./base-model";

export default interface Clinic extends BaseModel {
    name: string;
    address: string;
    phone: string;
    person_in_charge: string;
}