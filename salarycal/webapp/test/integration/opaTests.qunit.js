/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["demo/salarycal/salarycal/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
