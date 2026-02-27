/**
 * Gifts Controller — Admin Gifts Management
 */
declare class AdminGiftsController {
    private tableContainer;
    private paginationContainer;
    private searchInput;
    private statusFilter;
    private typeFilter;
    private modal;
    private modalBody;
    private modalTitle;
    private currentPage;
    private totalPages;
    private searchQuery;
    private currentStatus;
    private currentType;
    private editingId;
    init(): Promise<void>;
    private renderSidebar;
    private cacheElements;
    private loadData;
    private bindEvents;
    private openCreateModal;
    private openEditModal;
    private saveEntity;
    private toggleStatus;
    private deleteEntity;
    private collectFormData;
    private showModal;
    private closeModal;
}
export declare const giftsController: AdminGiftsController;
export {};
//# sourceMappingURL=GiftsController.d.ts.map