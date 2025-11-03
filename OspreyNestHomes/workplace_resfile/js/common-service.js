app.service('CommonService', ['$http',
    function ( $http) {
        this.searchGrapvine = function (sendInfo = {}) {
            return $http.post("/workplace/Search_grapevine", sendInfo)
                .then(function (res) {
                    return res;
                })
                .catch(function (err) {
                    warningtoast("Unexpected Issue 123123");
                    throw err;
                });
        },
            this.pageType = function (sendInfo = {}) {
                return $http.post("/workplace/bindCRM_FeedChannelPageType", sendInfo)
                    .then(function (res) {

                        return res;
                    })
                    .catch(function (err) {
                        warningtoast("Unexpected Issue 123123");
                        throw err;
                    });
            }, this.pageCategory = function (sendInfo = {}) {
                return $http.post("/workplace/crm_get_Feed_PageCategory", sendInfo)
                    .then(function (res) {

                        return res;
                    })
                    .catch(function (err) {
                        warningtoast("Unexpected Issue 123123");
                        throw err;
                    });
            }
            this.getAllBusiness = function (sendInfo = {}) {
                return $http.post("/workplace/GetAllBusiness", sendInfo)
                    .then(function (res) {
                        return res;
                    })
                    .catch(function (err) {
                        warningtoast("Unexpected Issue 123123");
                        throw err;
                    });
            }
    }
]);