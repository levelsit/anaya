import BaseModel from "./base-model";
export default interface UserInfo extends BaseModel {
    fname: string;
    lname: string;
    avatar_path?: string | null;
    city?: string | null;
    country?: string | null;
    department?: string | null;
    position?: string | null;
}