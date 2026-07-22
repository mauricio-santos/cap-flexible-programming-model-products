sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"santos/fpmproducts/test/integration/pages/ProductSetMain.gen"
], function (JourneyRunner, ProductSetMainGenerated) {
    'use strict';

    const runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('santos/fpmproducts') + '/test/flp.html#app-preview',
        pages: {
			onTheProductSetMainGenerated: ProductSetMainGenerated
        },
        async: true
    });

    return runner;
});

