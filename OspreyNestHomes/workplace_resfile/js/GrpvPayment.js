app.controller('GrpvPaymentCtrl', ['$scope', '$rootScope', 'LoginDetails', function ($scope, LoginDetails, $rootScope) {
    $rootScope.logindetails = LoginDetails;
    var paymentSessionId = "";

    $scope.req = function () {
        $.ajax({
            type: "POST",
            url: "/workplace/GrpvPaymentGateway",
            data: null,
             success: function (response) {
                console.log(response)
            }
        })
        
        
    }
 
}])