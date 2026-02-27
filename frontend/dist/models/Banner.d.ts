/**
 * Banner Model
 */
export interface Banner {
    id: string;
    title: string;
    subtitle: string | null;
    image_url: string;
    link_url: string | null;
    button_text: string | null;
    position: string;
    priority: number;
    is_active: boolean;
    start_date: string | null;
    end_date: string | null;
    created_at: string;
}
//# sourceMappingURL=Banner.d.ts.map