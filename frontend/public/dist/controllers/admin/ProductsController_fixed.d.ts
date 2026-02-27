/**
 * Products Controller — Admin Products Management with modal edit/create
 */
declare class AdminProductsController {
    private tableContainer;
    private paginationContainer;
    private searchInput;
    private categoryFilter;
    private statusFilter;
    private modal;
    private modalBody;
    private modalTitle;
    private currentPage;
    private totalPages;
    private searchQuery;
    private currentCategoryId;
    private currentStatus;
    private editingProductId;
    private categories;
    private brands;
    private variantsLoaded;
    private giftsLoaded;
    private allGiftsCache;
    init(): Promise<void>;
    private renderSidebar;
    private cacheElements;
    private loadDropdownData;
    private loadProducts;
    private bindEvents;
    private bindSearch;
    private bindFilters;
    private bindPagination;
    private bindTableActions;
    private bindModalControls;
    private bindLogout;
    private openCreateModal;
    private openEditModal;
    private showModal;
    private closeModal;
    private bindTabEvents;
    private handleSave;
    private collectFormData;
    private bindImageEvents;
    private handleSetPrimary;
    private handleSaveImage;
    private handleAddImage;
    private handleDeleteImage;
    private refreshImagesTab;
    private loadVariantsTab;
    private bindVariantEvents;
    private handleSaveVariant;
    private handleEditVariant;
    private resetVariantForm;
    private handleDeleteVariant;
    private loadGiftsTab;
    private bindGiftEvents;
    private handleAddGift;
    private handleRemoveGift;
    private toggleStatus;
    private deleteProduct;
    private showToast;
}
export declare const adminProductsController: AdminProductsController;
export default AdminProductsController;
//# sourceMappingURL=ProductsController_fixed.d.ts.map