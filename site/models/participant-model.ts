import BaseModel from "./base-model";

export default interface Participant extends BaseModel {
    name: string;
    age: number;
    phone: string;
    email: string;
    is_receiving_services: number;
    service_physician_name: string;
    is_first_time_participant: number;
    allergies: string | null;
    behavior_concerns: string | null;
}