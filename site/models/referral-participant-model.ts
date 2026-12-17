import BaseModel from "./base-model";

export default interface ReferralParticipant extends BaseModel {
    referral_id: number;
    first_name: string;
    last_name: string;
    date_of_birth: string;
    ndis_number: string;
    street_address: string;
    suburb: string;
    state: string;
    postcode: string;
    primary_contact: number;
    phone: string;
    email: string;
    time_zone: string;
    emergency_contact_name: string;
    emergency_contact_phone: string;
    emergency_contact_relationship: string;
}   