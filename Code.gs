/**
 * IAK Academy - Google Apps Script web app entry point
 * Runtime: Google Apps Script V8
 */

const IAK_CONFIG = Object.freeze({
  title: 'IAK Academy | Learn. Apply. Lead.',
  description: 'تعلّم التسويق بالممارسة مع IAK Academy.'
});

function doGet(e) {
  const template = HtmlService.createTemplateFromFile('index');
  template.pageTitle = IAK_CONFIG.title;
  template.appUrl = ScriptApp.getService().getUrl() || '';
  return template.evaluate()
    .setTitle(IAK_CONFIG.title)
    .addMetaTag('description', IAK_CONFIG.description)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/**
 * Include a partial HTML file inside index.html.
 * Example: <?!= include('style'); ?>
 */
function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

/**
 * Lightweight health check for deployment verification.
 */
function getAppStatus() {
  return {
    ok: true,
    app: 'IAK Academy',
    version: '2026.12.14-core',
    timestamp: new Date().toISOString(),
    url: ScriptApp.getService().getUrl() || ''
  };
}
