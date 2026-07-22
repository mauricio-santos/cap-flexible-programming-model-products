import Controller from "sap/fe/core/PageController";
import Context from "sap/ui/model/odata/v4/Context";

/**
 * @namespace santos.fpmproducts.ext.details
 */
export default class Details extends Controller {

    /**
     * Called when a controller is instantiated and its View controls (if available) are already created.
     * Can be used to modify the View before it is displayed, to bind event handlers and do other one-time initialization.
     * @memberOf santos.fpmproducts.ext.details.Details
     */
    // public onInit(): void {
    //     super.onInit(); // needs to be called to properly initialize the page controller
    //}

    /**
     * Similar to onAfterRendering, but this hook is invoked before the controller's View is re-rendered
     * (NOT before the first rendering! onInit() is used for that one!).
     * @memberOf santos.fpmproducts.ext.details.Details
     */
    // public  onBeforeRendering(): void {
    //
    //  }

    /**
     * Called when the View has been rendered (so its HTML is part of the document). Post-rendering manipulations of the HTML could be done here.
     * This hook is the same one that SAPUI5 controls get after being rendered.
     * @memberOf santos.fpmproducts.ext.details.Details
     */
    // public  onAfterRendering(): void {
    //
    //  }

    /**
     * Called when the Controller is destroyed. Use this one to free resources and finalize activities.
     * @memberOf santos.fpmproducts.ext.details.Details
     */
    // public onExit(): void {
    //
    //  }

    private getContext(): Context {
        return this.getView()?.getBindingContext() as Context;
    }

    private getEditFlow() {
        return this.getExtensionAPI().getEditFlow();
    }

    public onSaveButtonPress(): Promise<void> {
        return this.getEditFlow().saveDocument(this.getContext());
    }

    public onEditButtonPress(): Promise<Context | void> {
        return this.getEditFlow().editDocument(this.getContext());
    }

    public onDeleteButtonPress(): Promise<void> {
        return this.getEditFlow().deleteDocument(this.getContext());
    }

    public async onCancelButtonPress(event: Event): Promise<void> {
        const context = this.getContext();
        const isNewDraft = context.getProperty("HasActiveEntity") === false;

        if (isNewDraft) {
            await context.delete();
            this.getExtensionAPI().getRouting().navigateToRoute("ProductSetMain");
            return;
        }

        await this.getEditFlow().cancelDocument(context, {
            skipDiscardPopover: true
        });
    }
}