(function () {
    'use strict';
    
    var csInterface = new CSInterface();
    
    function init() {
        var today = new Date();
        var dd = String(today.getDate()).padStart(2, '0');
        var mm = String(today.getMonth() + 1).padStart(2, '0');
        var yyyy = today.getFullYear();
        document.getElementById('date').value = mm + '/' + dd + '/' + yyyy;

        var selectedTemplatePath = "";

        document.getElementById('btnBrowse').addEventListener('click', function () {
            var result = window.cep.fs.showOpenDialog(false, false, "Select EPS Template", "", ["eps"]);
            if (result.data && result.data.length > 0) {
                selectedTemplatePath = result.data[0];
                document.getElementById('templatePath').value = selectedTemplatePath;
            }
        });

        document.getElementById('templatePath').addEventListener('click', function () {
            document.getElementById('btnBrowse').click();
        });

        document.getElementById('btnGenerate').addEventListener('click', function () {
            var data = {
                version: document.getElementById('version').value,
                clientName: document.getElementById('clientName').value,
                jobNumber: document.getElementById('jobNumber').value,
                description: document.getElementById('description').value,
                date: document.getElementById('date').value,
                printProcess: document.getElementById('printProcess').value,
                templatePath: selectedTemplatePath,
                extensionPath: csInterface.getSystemPath(SystemPath.EXTENSION)
            };

            var scriptStr = 'generatePanel(' + JSON.stringify(data) + ')';
            
            csInterface.evalScript(scriptStr, function(result) {
                if (result && result !== "Success") {
                    console.error(result);
                    alert("Error: " + result);
                } else {
                    console.log("Panel generated successfully.");
                }
            });
        });
    }
    
    init();
}());
