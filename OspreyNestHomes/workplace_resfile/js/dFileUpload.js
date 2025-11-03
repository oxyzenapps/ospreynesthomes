angular.module('d-FileUpload', [])
.factory("FileUploadService", function ($http, $q, $timeout) {
    return { 
        UploadFile: function (file) {
            var deferred = $q.defer(); 
            var formData = new FormData();
            formData.append("file", file);

            $http.post("/Fileupload/UploadFile", formData,
            {
                withCredentials: true,
                headers: { 'Content-Type': undefined },
                transformRequest: angular.identity
            })
            .success(function (d) {
                deferred.resolve(d);
            })
            .error(function () {
                deferred.reject("File Upload Failed!");
            });
            return deferred.promise;
        }, DeleteFile: function (file) {
            var deferred = $q.defer(); 
            var formData = new FormData();
            formData.append("filePath", file);

            $http.post("/Fileupload/DeleteFile", formData,
            {
                withCredentials: true,
                headers: { 'Content-Type': undefined },
                transformRequest: angular.identity
            })
            .success(function (d) {
                deferred.resolve(d);
            })
            .error(function () {
                deferred.reject("File Upload Failed!");
            });
            return deferred.promise;
        }

    }
})
.directive('dFileUpload', ['FileUploadService', function (FileUploadService) {
    return {
        require: 'ngModel',
        restrict: 'A',
        scope: {},
        link: function (scope, element, attrs, ngModel) { 
            if (!attrs.class && !attrs.ngClass) {
                element.addClass('btn');
            }
            scope.ProgressPercentage = 0;
            scope.setProgress = function (percentage) {
                scope.ProgressPercentage = percentage;
            }
            scope.clear = function (event) {
                scope.setProgress(0);

                FileUploadService.DeleteFile(ngModel.$viewValue).then(function (data) {
                    if (data.ActionResult) {
                        if (data.ActionResult.success == true) {
                            scope.new_d_file_name = undefined;
                            ngModel.$setViewValue(undefined);
                        } else {
                            var ErrorMsg = '<strong>OOps! </strong> ' + data.ActionResult.ErrMsg;
                            var ErrorType = 'danger';
                            $rootScope.ShowErrormsg(ErrorMsg, ErrorType);
                        }
                    } else {
                        var ErrorMsg = '<strong>OOps! </strong> ' + 'error while fetching records from server.';
                        var ErrorType = 'danger';
                        $rootScope.ShowErrormsg(ErrorMsg, ErrorType);
                    }
                })
                        .catch(function (e) {
                            var ErrorMsg = '<strong>OOps! Error</strong> ' + e;
                            var ErrorType = 'danger';
                            $rootScope.ShowErrormsg(ErrorMsg, ErrorType);
                        });


                scope.new_d_file_name = undefined;
                ngModel.$setViewValue(undefined);
                event.stopPropagation();
            }

            var fileField = element.find('input');

            fileField.bind('change', function (event) {
                scope.setProgress(0);
                scope.$evalAsync(function () {
                    //ngModel.$setViewValue(event.target.files[0]);
                    var label = event.target.files[0];
                    if (label)
                        scope.new_d_file_name = label.name;
                    if (label && label.name) {
                        FileUploadService.UploadFile(event.target.files[0]).then(function (data) {

                            if (data.ActionResult) {
                                if (data.ActionResult.success == true) {
                                    if (data.ActionResult.ErrMsg) {
                                        if (data.ActionResult.ErrMsg.length > 0) {
                                            var ErrorMsg = data.ActionResult.ErrMsg;
                                            var ErrorType = data.ActionResult.ErrMsgType;
                                            // $rootScope.ShowErrormsg(ErrorMsg, ErrorType);
                                        }
                                    }
                                    if (data.ActionResult.result && data.ActionResult.result.length > 0) {
                                        scope.setProgress(100);
                                        var JsonResult = angular.fromJson(data.ActionResult.result[0]);
                                        ngModel.$setViewValue(JsonResult.FileName + '@' + JsonResult.OriginalFileName);
                                    }
                                } else {
                                    var ErrorMsg = '<strong>OOps! </strong> ' + data.ActionResult.ErrMsg;
                                    var ErrorType = 'danger';
                                    // $rootScope.ShowErrormsg(ErrorMsg, ErrorType);
                                }
                            } else {
                                var ErrorMsg = '<strong>OOps! </strong> ' + 'error while fetching records from server.';
                                var ErrorType = 'danger';
                                // $rootScope.ShowErrormsg(ErrorMsg, ErrorType);
                            }
                        })
                        .catch(function (e) {
                            var ErrorMsg = '<strong>OOps! Error</strong> ' + e;
                            var ErrorType = 'danger';
                            //$rootScope.ShowErrormsg(ErrorMsg, ErrorType);
                        });
                    } 
                    if (attrs.preview) {
                        var reader = new FileReader();
                        reader.onload = function (e) {
                            scope.$evalAsync(function () {
                                scope[attrs.preview] = e.target.result;
                            });
                        };
                        reader.readAsDataURL(event.target.files[0]);
                    }
                });
            });
            fileField.bind('click', function (e) { 
                scope.setProgress(0);
                e.stopPropagation();
            });
            element.bind('click', function (e) { 
                scope.setProgress(0);
                e.preventDefault();
                fileField[0].click()
            });
        },

        template: '<div class="fileinput fileinput-new dFileUpload" data-provides="fileinput">' +
                            '<span class="btn btn-default btn-file  material-icons">file_upload' +
                                //'<span class="dFileUploadBrowse"></span>' +
                                 '<input type="file" multiple />' +
                                 //'<span class="dFileUploadBrowseClear" ng-click="clear($event)"  ng-show="new_d_file_name"><span class=" text-danger fa fa-times"></span></span>' +
                                //'<label ng-class="{ \'text-success\': new_d_file_name}">{{new_d_file_name||"No file chosen"}}</label>' +
                            '</span>' +
                            '<uib-progressbar  class="progress-striped file-progress" max="100" value="ProgressPercentage" type="success"></uib-progressbar>' +
                        '</div>',
        replace: true,
        transclude: true
    };
}]);