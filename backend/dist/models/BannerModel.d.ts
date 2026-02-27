/**
 * Banner interface matching API response format
 */
interface Banner {
    id: string;
    title: string;
    image_url: string;
    redirect_type: 'category' | 'product' | 'url';
    redirect_target: string;
    position: string;
}
/**
 * BannerModel - Handles banner/CMS-related database operations
 */
export declare class BannerModel {
    /**
     * Find banners by position (e.g., 'home_top', 'home_middle')
     */
    static findByPosition(position: string): Promise<Banner[]>;
    /**
     * Find all active banners
     */
    static findAll(): Promise<Banner[]>;
    /**
     * Find banner by ID
     */
    static findById(id: string): Promise<Banner | null>;
}
export {};
//# sourceMappingURL=BannerModel.d.ts.map