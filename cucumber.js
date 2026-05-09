module.exports = {
    default: {
        require: ["features/step-definitions/*.js","features/step-definitions/hooks.js"],
        timeout: 60000,
        headless: false,
        format: ["progress","html:reports/cucumber-report.html"]
    }
};