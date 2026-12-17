import BaseModel from "./base-model";

export default interface ReferralReferrer extends BaseModel {
    referral_id: number;
    full_name: string;
    role_position: string;
    email: string;
    phone_number: string;
    organisation: string;
    participant_relationship: string;
}