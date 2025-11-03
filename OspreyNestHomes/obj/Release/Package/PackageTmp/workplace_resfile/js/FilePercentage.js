

this.onmessage = function (event) {
    var result = "";
    $.ajax({
        type: "GET",
        url: "/workplace/GetPercentageOfFile",
        data: {},
        async: false,
        success: function (response) {
            result = response;
        }
    });
    return result;
}