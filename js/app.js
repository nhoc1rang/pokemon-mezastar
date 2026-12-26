/* ==========================================================================
   app.js — Application Entrypoint
   Initializes all UI tabs and interactive modules once scripts are loaded.
   ========================================================================== */

(function bootstrapMezastarApp() {
  initThemeAndTabs();
  if (typeof applyStaticI18n === "function") applyStaticI18n();
  initDetailModal();
  initBattleCatchTab();
  initBossCounterTab();
  initPokedexTab();
  initTypeMatrixTab();
  if (typeof initCompareTab === "function") initCompareTab();
  initCustomBuilderTab();
  if (typeof isEn === "function" && isEn() && typeof translateDynamicContainerToEn === "function") {
    translateDynamicContainerToEn(document.getElementById("builderTab"));
  }
})();
