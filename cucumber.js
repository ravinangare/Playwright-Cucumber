module.exports = {
    default: {
        require: ["features/step-definitions/*.js","features/step-definitions/hooks.js"],
        timeout: 60000,
        format: ["progress","html:reports/cucumber-report.html"]
    }
};