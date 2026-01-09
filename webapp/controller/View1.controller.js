sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("localizationdemonsp.localizationdemo.controller.View1", {
        onInit: function () {
            const oBundle = this.getOwnerComponent()
                .getModel("i18n")
                .getResourceBundle();

            const sText = oBundle.getText("welcomeText");
            console.log(sText);
        }

    });
});