if (typeof JSON !== "object") {
    JSON = {};
    JSON.parse = function(str) { return eval('(' + str + ')'); };
}

function generatePanel(dataObj) {
    try {
        if (app.documents.length === 0) {
            return "No document open.";
        }

        var doc = app.activeDocument;
        var artboard = doc.artboards[doc.artboards.getActiveArtboardIndex()];
        var abRect = artboard.artboardRect;
        var abRight = abRect[2];
        var abTop = abRect[1];
        
        var layerName = "Information Panel";
        var panelLayer;
        try {
            panelLayer = doc.layers.getByName(layerName);
        } catch (e) {
            panelLayer = doc.layers.add();
            panelLayer.name = layerName;
        }

        var epsFilePath = dataObj.templatePath && dataObj.templatePath !== "" ? dataObj.templatePath : dataObj.extensionPath + "/Asset 1.eps";
        var epsFile = new File(epsFilePath);
        var placedEps;
        if (epsFile.exists) {
            placedEps = panelLayer.placedItems.add();
            placedEps.file = epsFile;
            placedEps.width = 2.2391 * 72;
            placedEps.height = 11.6929 * 72;
            placedEps.position = [14.2963 * 72, 0];
        } else {
            var bg = panelLayer.pathItems.rectangle(0, 14.2963 * 72, 2.2391 * 72, 11.6929 * 72);
            bg.fillColor = new NoColor();
            var strokeColor = new RGBColor(); strokeColor.red = 0; strokeColor.green = 0; strokeColor.blue = 0;
            bg.strokeColor = strokeColor;
        }

        var panelLeft = placedEps ? placedEps.position[0] : 14.2963 * 72;
        var panelTop = placedEps ? placedEps.position[1] : 0;
        
        var textLeft = panelLeft + 95; 
        
        function addText(content, left, top, size) {
            var tf = panelLayer.textFrames.add();
            tf.contents = content;
            tf.position = [left, top];
            if (tf.textRange) {
                tf.textRange.characterAttributes.size = size || 9.5;
            }
            return tf;
        }

        var in2pt = 72;
        var textX = 15.4451 * in2pt;
        
        var yShift = 0.1145 * in2pt; 
        
        var vVersion = -(2.1879 * in2pt) + yShift;
        var vClient = -(2.6013 * in2pt) + yShift;
        var vJob = -(2.8419 * in2pt) + yShift;
        var vDesc = -(3.0677 * in2pt) + yShift;
        var vDate = -(3.2935 * in2pt) + yShift;
        var vPrint = -(3.5194 * in2pt) + yShift;
        
        addText(dataObj.version, textX, vVersion, 9.5);
        addText(dataObj.clientName, textX, vClient, 9.5);
        addText(dataObj.jobNumber, textX, vJob, 9.5);
        addText(dataObj.description, textX, vDesc, 9.5);
        addText(dataObj.date, textX, vDate, 9.5);
        addText(dataObj.printProcess, textX, vPrint, 9.5);

        var usedFonts = {};
        for (var i = 0; i < doc.textFrames.length; i++) {
            var tf = doc.textFrames[i];
            if (tf.layer.name === layerName) continue;
            try {
                if (tf.textRanges && tf.textRanges.length > 0) {
                    var fontName = tf.textRange.characterAttributes.textFont.name;
                    usedFonts[fontName] = true;
                }
            } catch (e) {}
        }
        
        var fontY = -(3.7596 * in2pt) + yShift; 
        var fontCount = 0;
        for (var font in usedFonts) {
            if (fontCount > 2) break;
            addText(font, textX, fontY, 8.5);
            fontY -= 12;
            fontCount++;
        }

        var usedColors = [];
        var colorStrings = {};
        
        function addColor(c) {
            if (c.typename === "NoColor") return;
            var cStr = "";
            if (c.typename === "RGBColor") cStr = "R" + Math.round(c.red) + "G" + Math.round(c.green) + "B" + Math.round(c.blue);
            else if (c.typename === "CMYKColor") cStr = "C" + Math.round(c.cyan) + "M" + Math.round(c.magenta) + "Y" + Math.round(c.yellow) + "K" + Math.round(c.black);
            else if (c.typename === "SpotColor") cStr = c.spot.name;
            else if (c.typename === "GrayColor") cStr = "Gray" + Math.round(c.gray);
            
            if (cStr && !colorStrings[cStr]) {
                colorStrings[cStr] = true;
                usedColors.push(c);
            }
        }
        
        for (var j = 0; j < doc.pathItems.length; j++) {
            var pi = doc.pathItems[j];
            if (pi.layer.name === layerName) continue;
            if (pi.filled) addColor(pi.fillColor);
            if (pi.stroked) addColor(pi.strokeColor);
        }

        var colorSpaceStr = (doc.documentColorSpace === DocumentColorSpace.CMYK) ? "CMYK" : "RGB";
        addText(colorSpaceStr, panelLeft + 65, -(4.6 * in2pt) + yShift, 9.5);
        
        var cellW = 12.5; 
        var cellH = 12.5;
        var cellStepX = 14.5; 
        var cellStepY = 14.5;
        
        var gridXStart = 14.3588 * in2pt; 
        var gridYStart = -(4.924 * in2pt);  
        
        var currentGridX = gridXStart;
        var currentGridY = gridYStart;
        var cols = 13;
        var colCount = 0;
        
        var strokeCol = new RGBColor();
        strokeCol.red = 0; strokeCol.green = 0; strokeCol.blue = 0;

        for (var k = 0; k < usedColors.length; k++) {
            if (k >= 26) break;
            
            var rect = panelLayer.pathItems.rectangle(currentGridY, currentGridX, cellW, cellH);
            rect.filled = true;
            rect.fillColor = usedColors[k];
            rect.stroked = true;
            rect.strokeColor = strokeCol;
            rect.strokeWidth = 0.5;
            
            colCount++;
            if (colCount >= cols) {
                colCount = 0;
                currentGridX = gridXStart;
                currentGridY -= cellStepY;
            } else {
                currentGridX += cellStepX;
            }
        }

        return "Success";
    } catch (err) {
        return err.toString() + " at line " + err.line;
    }
}
