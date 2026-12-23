/* ==========================================================================
   app.js — Application Entrypoint
   Initializes all UI tabs and interactive modules once scripts are loaded.
   ========================================================================== */

(function bootstrapMezastarApp() {
  initThemeAndTabs();
  initDetailModal();
  initBattleCatchTab();
  initBossCounterTab();
  initPokedexTab();
  initTypeMatrixTab();
  initCustomBuilderTab();
})();
