import BaseModel from "./base-model";

export default interface ReferralInfo extends BaseModel {
    referral_id: number;
    referral_reason: string;
    service_delivery_mode: number;
    availability_preferences: string;
    language_preference: string;
    gender_preference: string;
    religious_preference: string;
    spiritual_preference: string;
    cultural_preference: string;
}