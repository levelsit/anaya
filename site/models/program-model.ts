import BaseModel from "./base-model";


export default interface Program extends BaseModel {
    program_category_id?: number;
    target_age_id: number;
    name: string;
    slug: string;
    description?: string;
    start_date: string;
    end_date: string;
}