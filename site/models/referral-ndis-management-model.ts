import BaseModel from "./base-model";

export default interface ReferralNdisManagement extends BaseModel {
    referral_id: number;
    plan_type: number;
    plan_start_date: string;
    plan_end_date: string;
    capacity_building_budget_total: number;
    capacity_building_budget_remaining: number;
    core_support_budget_total: number;
    core_support_budget_remaining: number;
    capital_support_budget_total: number;
    capital_support_budget_remaining: number;
    participant_goals: string[];
    medicare_card_number: string;
    medicare_reference_number: string;
    medicare_card_expiry_month: string;
    medicare_card_expiry_year: string;
}