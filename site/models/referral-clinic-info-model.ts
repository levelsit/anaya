import BaseModel from "./base-model";

export default interface ReferralClinicInfo extends BaseModel {
    referral_id: number;
    safety_considerations: number | null;
    medical_history: string | null;
    current_medications: string | null;
    supporting_reports: string | null;
}