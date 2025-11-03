let ModuleCanvas;
var visitingcardfn = function (obj) {
    // get the canvas DOM element  
    ModuleCanvas = document.getElementById('visitingcard');


    ModuleCanvasctx = ModuleCanvas.getContext("2d");
    ModuleCanvasctx.clearRect(0, 0, ModuleCanvas.width, ModuleCanvas.height);
    obj = (obj == undefined) ? {} : obj;
    if (obj.visitingcardid == 1) {
        ModuleCanvasctx.font = "bold 8pt Roboto";
        ModuleCanvasctx.beginPath();
        ModuleCanvasctx.rect(0, 0, ModuleCanvas.width, ModuleCanvas.height);
        ModuleCanvasctx.fillStyle = "white";
        ModuleCanvasctx.fill();

        ModuleCanvasctx.beginPath();
        ModuleCanvasctx.fillStyle = "black";
        ModuleCanvasctx.font = "bold 8pt Arial";
        ModuleCanvasctx.textAlign = "left";
        ModuleCanvasctx.fillText(obj.executivename, 10, 20);
        ModuleCanvasctx.font = "100 8pt Arial";
        ModuleCanvasctx.textAlign = "left";
        ModuleCanvasctx.fillText(obj.designations, 10, 35);
        ModuleCanvasctx.font = "bold 8pt Arial";
        ModuleCanvasctx.textAlign = "right";
        ModuleCanvasctx.fillText("M: " + obj.mobile_country_code + " " + obj.mobile, ModuleCanvas.width - 10, 20);
        ModuleCanvasctx.textAlign = "right";
        ModuleCanvasctx.font = "8pt Arial";
        ModuleCanvasctx.fillText("E: " + obj.email, ModuleCanvas.width - 10, 35);
        ModuleCanvasctx.textAlign = "center";
        ModuleCanvasctx.font = "6pt Arial";
        ModuleCanvasctx.fillText(obj.addressline1 + obj.addressline2, ModuleCanvas.width / 2, ModuleCanvas.height - 23, ModuleCanvas.width - 20);
        wrapText(ModuleCanvasctx, obj.locality + " " + obj.city + " " + obj.state_name + " " + + obj.pincode + " | " + obj.website_url, ModuleCanvas.width / 2, ModuleCanvas.height - 10, ModuleCanvas.width - 20, 13)
        ModuleCanvasctx.textAlign = "center";
        ModuleCanvasctx.font = "6pt Arial";
        ModuleCanvasctx.fillText(obj.companyname, ModuleCanvas.width / 2, ModuleCanvas.height / 2 + 25);
        var img = new Image;
        img.onload = function () {
            img.width = img.width + 200;
            img.height = img.height + 200;
            var cr_hRatio = ModuleCanvas.width / img.width;
            var cr_vRatio = ModuleCanvas.height / img.height;
            var cr_ratio = Math.min(cr_hRatio, cr_vRatio);
            var cr_centerShift_x = (ModuleCanvas.width - img.width * cr_ratio) - 50 / 2;
            var cr_centerShift_y = (ModuleCanvas.height - img.height * cr_ratio) + 50 / 2;
            ModuleCanvasctx.drawImage(img, 0, 0, img.width, img.height, cr_centerShift_x, cr_centerShift_y, img.width * cr_ratio, img.height * cr_ratio);


            //ModuleCanvasctx.drawImage(img, ModuleCanvas.width / 2 - 70, ModuleCanvas.height / 2 - 15, 140, 30);
        };
        img.src = obj.companylogo;
        img.crossOrigin = "Anonymous"
    } else {

        ModuleCanvasctx.fillStyle = "black";
        ModuleCanvasctx.font = "bold 8pt Arial";
        ModuleCanvasctx.textAlign = "center";
        ModuleCanvasctx.fillText("No Card Issue From Company", ModuleCanvas.width / 2, ModuleCanvas.height / 2);

    }


}
function wrapText(context, text, x, y, maxWidth, lineHeight) {
    var words = text.split(' ');
    var line = '';

    for (var n = 0; n < words.length; n++) {
        var testLine = line + words[n] + ' ';
        var metrics = context.measureText(testLine);
        var testWidth = metrics.width;
        if (testWidth > maxWidth && n > 0) {
            context.fillText(line, x, y);
            line = words[n] + ' ';
            y += lineHeight;
        }
        else {
            line = testLine;
        }
    }
    context.fillText(line, x, y);



}
var CanvasDataDownload = function (obj) {
    if (obj != undefined) {
        if (obj.canvas != undefined) {
            let url = obj.canvas.toDataURL();
            obj.ele.href = url;
            obj.ele.crossOrigin = "anonymous";
            obj.ele.download = (obj.filename == undefined) ? 'Visiting Card' : obj.filename;
        } else {
            console.log("canvas id is missing");
        }
    }
}