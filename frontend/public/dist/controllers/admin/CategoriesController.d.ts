/**
 * Categories Controller — Admin Categories Management
 */
declare class AdminCategoriesController {
    private tableContainer;
    private paginationContainer;
    private searchInput;
    private statusFilter;
    private modal;
    private modalBody;
    private modalTitle;
    private currentPage;
    private totalPages;
    private searchQuery;
    private currentStatus;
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
export declare const categoriesController: AdminCategoriesController;
export {};
//# sourceMappingURL=CategoriesController.d.ts.map