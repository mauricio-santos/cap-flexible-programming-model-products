import Controller from "sap/fe/core/PageController";
import Table from "sap/fe/macros/Table";
import ODataModel from "sap/ui/model/odata/v4/ODataModel";
import Filter from "sap/ui/model/Filter";
import FilterOperator from "sap/ui/model/FilterOperator";
import JSONModel from "sap/ui/model/json/JSONModel";

/**
 * @namespace santos.fpmproducts.ext.main
 */
export default class Main extends Controller {

    /**
     * Called when a controller is instantiated and its View controls (if available) are already created.
     * Can be used to modify the View before it is displayed, to bind event handlers and do other one-time initialization.
     * @memberOf santos.fpmproducts.ext.main.Main
     */
    public onInit(): void {
        super.onInit(); // needs to be called to properly initialize the page controller
        this.getAppComponent()
            .getRouter()
            .getRoute("ProductSetMain")
            ?.attachPatternMatched(this.refreshTable, this);
    }

    /**
     * Similar to onAfterRendering, but this hook is invoked before the controller's View is re-rendered
     * (NOT before the first rendering! onInit() is used for that one!).
     * @memberOf santos.fpmproducts.ext.main.Main
     */
    // public  onBeforeRendering(): void {
    //
    //  }

    /**
     * Called when the View has been rendered (so its HTML is part of the document). Post-rendering manipulations of the HTML could be done here.
     * This hook is the same one that SAPUI5 controls get after being rendered.
     * @memberOf santos.fpmproducts.ext.main.Main
     */
    // public  onAfterRendering(): void {
    //
    //  }

    /**
     * Called when the Controller is destroyed. Use this one to free resources and finalize activities.
     * @memberOf santos.fpmproducts.ext.main.Main
     */
    // public onExit(): void {
    //
    //  }

    private async refreshTable(): Promise<void> {
        await this.discardAbandonedDrafts();
        const table = this.getExtensionAPI().byId("idMainTable") as Table | undefined;
        table?.refresh();
    }

    /**
     * Deletes new drafts that were created but never saved (e.g. the user pressed
     * Create and navigated back without saving). These are drafts with no active
     * sibling (HasActiveEntity === false).
     */
    private async discardAbandonedDrafts(): Promise<void> {
        const model = this.getView()?.getModel() as ODataModel;
        const abandonedDraftFilters = [
            new Filter("IsActiveEntity", FilterOperator.EQ, false),
            new Filter("HasActiveEntity", FilterOperator.EQ, false)
        ];
        const drafts = await model.bindList("/ProductSet", undefined, undefined, abandonedDraftFilters).requestContexts();
        await Promise.all(drafts.map((draft) => draft.delete()));
    }

    public async onCreateActionPress(): Promise<void> {
        await this.getExtensionAPI().getEditFlow().createDocument("/ProductSet", {
            creationMode: "NewPage"
        });
    }
}