import BaseModel from "./base-model";

export default interface Form extends BaseModel {
    name: string;
    description?: string;
    slug: string;
    schema: any;
    is_active: boolean;
}