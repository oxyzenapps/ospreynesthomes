$(document).ready(function () {

   // function isValidMobileNo(mobileno) {
   //     var pattern = /^[6-9]{1}[0-9]{9}$/;
   //     return pattern.test(mobileno);
   // }
    function isValidEmailAddress(emailAddress) {
        var pattern = /^([a-z\d!#$%&'*+\-\/=?^_`{|}~\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]+(\.[a-z\d!#$%&'*+\-\/=?^_`{|}~\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]+)*|"((([ \t]*\r\n)?[ \t]+)?([\x01-\x08\x0b\x0c\x0e-\x1f\x7f\x21\x23-\x5b\x5d-\x7e\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]|\\[\x01-\x09\x0b\x0c\x0d-\x7f\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]))*(([ \t]*\r\n)?[ \t]+)?")@(([a-z\d\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]|[a-z\d\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF][a-z\d\-._~\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]*[a-z\d\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])\.)+([a-z\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]|[a-z\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF][a-z\d\-._~\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]*[a-z\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])\.?$/i;
        return pattern.test(emailAddress);
    }

    $('#fupload').change(function () {
        var mffff = $('#fupload').val();
        if (fupload == '') {
            i = 1;
            $('#fupload').next('span').html('Upload Your Resume').css({ 'color': 'red', 'text-align': 'left' });

            $('#fupload').focus();
        }
        else {
            $('#fupload').next('span').html('')
            $('#fupload').css({ "border": "" });
            $('#txtname').next('span').remove();
        }
    });


    $('#salary').on("input", function () {
        this.value = this.value.replace(/[^0-9]/g, '');
    });
    $('#fullname').on("input", function () {
        this.value = this.value.replace(/[^a-zA-Z ]/g, '');
    });

    $('#mobile').change(function () {
        var mffff = $('#mobile').val();
        if (mffff=="") {
            i = 1;
            $('#mobile').next('span').html('Mobile is not valid').css({ 'color': 'red', 'text-align': 'left' });

            $('#mobile').focus();
        }
        else {
            $('#mobile').next('span').html('')
        }
    });
    $('#email').on("input", function () {
        var ab = $('#email').val();
        if (!isValidEmailAddress(ab)) {
            i = 1;
            $('#email').next('span').html('Email is not valid').css({ 'color': 'red', 'text-align': 'left' });
            $('#email').focus();
        }
        else {
            $('#email').next('span').html('');
            $('#email').css({ "border": "" });
        }
    });

    $('#fullname').change(function () {
        var mffff = $('#fullname').val();
        if (mffff== '') {
            i = 1;
            $('#fullname').next('span').html('Enter Name').css({ 'color': 'red', 'text-align': 'left' });
            $('#fullname').focus();
        }
        else {
            $('#fullname').next('span').html('')
        }
    });

    $('#city').change(function () {
        var mffff = $('#city').val();
        if (mffff == '') {
            i = 1;
            $('#city').next('span').html('Enter City').css({ 'color': 'red', 'text-align': 'left' });
            $('#city').focus();
        }
        else {
            $('#city').next('span').html('')
        }
    });

    $('#currentdesignation').change(function () {
        var mffff = $('#currentdesignation').val();
        if (mffff == '') {
            i = 1;
            $('#currentdesignation').next('span').html('Enter Current Designation').css({ 'color': 'red', 'text-align': 'left' });
            $('#currentdesignation').focus();
        }
        else {
            $('#currentdesignation').next('span').html('')
        }
    });

    $('#grosssalary').change(function () {
        var mffff = $('#grosssalary').val();
        if (mffff == '') {
            i = 1;
            $('#grosssalary').next('span').html('Enter Gross Salary').css({ 'color': 'red', 'text-align': 'left' });
            $('#grosssalary').focus();
        }
        else {
            $('#grosssalary').next('span').html('')
        }
    });



    $('#experience').change(function () {
        var mffff = $('#experience').val();
        if (mffff == '') {
            i = 1;
            $('#experience').next('span').html('Enter Exprience').css({ 'color': 'red', 'text-align': 'left' });
            $('#experience').focus();
        }
        else {
            $('#experience').next('span').html('')
        }
    });

    $('#fupload').change(function () {
        var mffff = $('#fupload').val();
        if (mffff == '') {
            i = 1;
            $('#fupload').next('span').html('Upload File').css({ 'color': 'red', 'text-align': 'left' });
            $('#fupload').focus();
        }
        else {
            $('#fupload').next('span').html('')
        }
    });

    $('#currentemployer').change(function () {
        var mffff = $('#currentemployer').val();
        if (mffff == '') {
            i = 1;
            $('#currentemployer').next('span').html('Enter Current Employer').css({ 'color': 'red', 'text-align': 'left' });
            $('#currentemployer').focus();
        }
        else {
            $('#currentemployer').next('span').html('')
        }
    });

    $("#vehicle4").change(function () {
        if ($(this).is(':checked')) { 
            $("#dvother").show();
        }
        else {
            $("#dvother").hide();
        }
      
    });

    $('#btnsubmit').click(function () {

	
        var i = 0;
		 var salaryinhand = $('#salaryinhand').val();
		  var expectedsalary = $('#expectedsalary').val();
		   var Remark = $('#Remark').val();
        var fullname = $('#fullname').val();
        var email = $('#email').val();
        var mobile = $('#mobile').val();
        var city = $('#city').val();
        var currentdesignation = $('#currentdesignation').val();
        var currentemployer = $('#currentemployer').val();
        var grosssalary = $('#grosssalary').val();
        var experience = $('#experience').val();
        var jobrole = $('#jobrole').val();
        var ddlgender = $('#ddlgender').val();
        var fupload = $('#fupload').val();
		var other_jobrole=$('#other_jobrole').val();
	

        if (fullname == '') {
            i = 1;
            $('#fullname').next('span').html('Enter your Name').css({ 'color': 'red' });
            $('#fullname').focus();
        }
        else {
            $('#fullname').next('span').html('');
            $('#fullname').css({ "border": "" });
        }

        if (city == '') {
            i = 1;
            $('#city').next('span').html('Enter City').css({ 'color': 'red' });
            $('#city').focus();
        }
        else {
            $('#city').next('span').html('');
            $('#city').css({ "border": "" });
        }

        if (currentemployer == '') {
            i = 1;
            $('#currentemployer').next('span').html('Enter Current Employer').css({ 'color': 'red' });
            $('#currentemployer').focus();
        }
        else {
            $('#currentemployer').next('span').html('');
            $('#currentemployer').css({ "border": "" });
        }

        if (currentdesignation == '') {
            i = 1;
            $('#currentdesignation').next('span').html('Enter Current Designation').css({ 'color': 'red' });
            $('#currentdesignation').focus();
        }
        else {
            $('#currentdesignation').next('span').html('');
            $('#currentdesignation').css({ "border": "" });
        }

        if (grosssalary == '') {
            i = 1;
            $('#grosssalary').next('span').html('Enter Gross Salary').css({ 'color': 'red' });
            $('#grosssalary').focus();
        }
        else {
            $('#grosssalary').next('span').html('');
            $('#grosssalary').css({ "border": "" });
        }

        if (experience == '') {
            i = 1;
            $('#experience').next('span').html('Enter Experience').css({ 'color': 'red' });
            $('#experience').focus();
        }
        else {
            $('#experience').next('span').html('');
            $('#experience').css({ "border": "" });
        }

        if (jobrole == '') {
            i = 1;
            $('#jobrole').next('span').html('Select Job Role').css({ 'color': 'red' });
            $('#jobrole').focus();
        }
        else {
            $('#jobrole').next('span').html('');
            $('#jobrole').css({ "border": "" });
        }

        if (ddlgender == '') {
            i = 1;
            $('#ddlgender').next('span').html('Select Gender').css({ 'color': 'red' });
            $('#ddlgender').focus();
        }
        else {
            $('#ddlgender').next('span').html('');
            $('#ddlgender').css({ "border": "" });
        }


        if (!isValidEmailAddress(email)) {
            i = 1;
            $('#email').next('span').html('Email is not valid').css({ 'color': 'red' });
            $('#email').focus();
        }
        else {
            $('#email').next('span').html('')
            $('#email').css({ "border": "" });
        }
        if (mobile=="") {
            i = 1;
            $('#mobile').next('span').html('Mobile is not valid').css({ 'color': 'red' });
            $('#mobile').focus();
        }
        else {
            $('#mobile').next('span').html('')
        }
        if (fupload == '') {
            i = 1;
            $('#fupload').next('span').html('Upload Your Resume').css({ 'color': 'red' });
            $('#fupload').focus();
        }
        else {
            $('#fupload').next('span').html('');
            $('#fupload').css({ "border": "" });
        }

        if (i == 0) {

            var path = '';
            var fileUpload = $('#fupload').get(0);
            var files = fileUpload.files;
            var data1 = new FormData();
            var data2 = $();
            var validExtensions = ['.PDF', '.pdf', '.DOC', '.doc', '.DOCX', '.docx'];
            for (var i = 0; i < files.length; i++) {
                data1.append(files[i].name, files[i]);
                path = files[i].name;


                var fileNameExt = files[i].name.substr(files[i].name.lastIndexOf('.'));

                if (validExtensions.indexOf(fileNameExt) == -1) {
                    alert("Invalid file format!!");
                    $('#btnsubmit').attr("disabled", false);
                    return;
                }


            }

            $.ajax({
                url: "../FileUploadHandler.ashx?type=cv",
                type: "POST",
                data: data1,
                contentType: false,
                processData: false,
                beforeSend: function () {
                    $('#btnsubmit').prop("disabled", true);
                    $('#btnsubmit').html('<i class="fa fa-spinner fa-spin"></i> Please wait...');
                },
                success: function (result) {
                    console.log(result);
                    $.ajax({
                        type: "POST",
                        url: "/Enquiryform",
                        data: { fullname: fullname, txtemail: email, txtmobile: mobile, city: city, jobrole: jobrole, currentdesignation: currentdesignation, experience: experience, currentemployer: currentemployer, grosssalary: grosssalary, Remark: Remark, expectedsalary: expectedsalary, salaryinhand: salaryinhand, ddlgender: ddlgender, myFile: result,other_jobrole:other_jobrole },
                        beforeSend: function () {
                           
                        },
                        complete: function () {
                            $('#btnsubmit').prop("disabled", false);
                            $('#btnsubmit').html('Submit');
                            $('#btnsubmit').prop("disabled", false);
                            
                        },
                        async: true,
                        success: function (response) {
                            if (response =="1") {
                                $('#fullname').val('');
                                $('#email').val('');
                                $('#mobile').val('');
                                $('#city').val('');
                                $('#currentdesignation').val('');
                                $('#experience').val('');
                                $('#currentemployer').val('');
                                $('#grosssalary').val('');
                                $('#jobrole').val('');
                                $('#ddlgender').val('');
                                $('#fupload').val('');
								$('#Submit_Resumesuccessfully_popup').modal('show');
                                $('#Submit_Resumesuccessfully_popup').addClass('in');


                            } else {
                                //  alert('Error')
                            }
                        },
                        error: function (response) {

                        }
                    });
                }
            });
        }
    });

});
    