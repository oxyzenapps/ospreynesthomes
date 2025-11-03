var app = angular.module("Company", ['angular.filter']).config([
    '$compileProvider',
    function ($compileProvider) {
        $compileProvider.aHrefSanitizationWhitelist(/^\s*(https?|ftp|mailto|chrome-extension|intent):/);
        // Angular before v1.2 uses $compileProvider.urlSanitizationWhitelist(...)
    }
]);
app.filter("trust", ['$sce', function ($sce) {
    return function (htmlCode) {
        return $sce.trustAsHtml(htmlCode);
    }
}]);
app.filter('unsafe', function ($sce) {
    return function (val) {
        return $sce.trustAsHtml(val);
    };
});
app.directive('compileHtml', function ($compile) {
    return {
        restrict: 'AE',
        link: function (scope, element, attr) {
            attr.$observe('ngBindHtml', function () {
                if (attr.ngBindHtml) {
                    $compile(element[0].children)(scope);
                }
            })
        }
    };
});

app.controller("CompanyPage", function ($scope, $http, $timeout, $filter, $compile) {
    ProfileCompanyAdd();
    CompanyProfileComp();
    function ProfileCompanyAdd() {
        $.ajax({
            type: "GET",
            url: "/web/ProfileCompanyAdd",
            async: false,
            success: function (response) {
                var result = $compile(response)($scope);
                $("#ProfileCompany").html(result);
            }
        })
    }
    function CompanyProfileComp() {
        $.ajax({
            type: "GET",
            url: "/web/PartialProfileCompany",
            data: {},
            async: false,
            success: function (response) {
                var result = $compile(response)($scope);
                $("#partial_CompanyProfileCompany").html(result);
            }
        })
    }
    
   
});