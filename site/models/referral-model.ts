import BaseModel from "./base-model";

export default interface Referral extends BaseModel {
    reference_number: string;
    refferal_by: number;
    status: number;
}