import BaseModel from "./base-model";

export default interface Career extends BaseModel {
    title: string;
    slug: string;
    description: string;
    requirements: string;
    location: string;
    work_type: number;
    employment_type: number;
    salary_range: string;
    is_active: boolean;
    posted_at: string;
    expires_at: string;
}