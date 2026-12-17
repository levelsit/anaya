import BaseModel from "./base-model";

export default interface Post extends BaseModel {
    user_id: number;
    title: string;
    excerpt?: string;
    slug: string;
    featured_image_path?: string;
    content: string;
    minutes_to_read?: number;
    published_at?: string;
    status: number;
}
