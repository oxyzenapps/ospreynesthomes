(function (angular) {
    'use strict';

    var app;
    try { app = angular.module('Index'); }
    catch (e) { app = angular.module('Index', []); }

    app.controller('ViewCurrentOpeningCtrl', [
        '$scope', '$http', '$timeout',
        function ($scope, $http, $timeout) {
            $scope.selectedJob = null;
            $scope.JobsList = { _BindJobListingValueUnit: [] };

            var geoCache = Object.create(null);
            var geocoder = (window.google && window.google.maps && new google.maps.Geocoder()) || null;

            function hasCoord(v) {
                return v !== undefined && v !== null && v !== '' && v !== '0';
            }

            function tryReverseGeocode(l) {
                if (!geocoder) return false;
                if (!hasCoord(l && l.Latitude) || !hasCoord(l && l.Longitude)) return false;

                var lat = parseFloat(l.Latitude), lng = parseFloat(l.Longitude);
                if (!isFinite(lat) || !isFinite(lng)) return false;

                var key = lat + ',' + lng;
                if (geoCache[key]) return geoCache[key];

                geoCache[key] = '';
                geocoder.geocode({ location: { lat: lat, lng: lng } }, function (results, status) {
                    if (status === 'OK' && results && results.length) {
                        geoCache[key] = results[0].formatted_address || '';
                    } else {
                        geoCache[key] = '';
                    }
                    $scope.$applyAsync();
                });
                return '';
            }

            $scope.formatLocation = function (x) {
                if (!x || !x._BindJobFeedIDLocation) return '';
                var l = x._BindJobFeedIDLocation;
                if (x._LocationText) return x._LocationText;

                if (hasCoord(l.Latitude) && hasCoord(l.Longitude)) {
                    var lat = parseFloat(l.Latitude), lng = parseFloat(l.Longitude);
                    if (isFinite(lat) && isFinite(lng)) {
                        var key = lat + ',' + lng;
                        if (geoCache[key]) {
                            x._LocationText = geoCache[key] || (l.Place || '');
                            return x._LocationText;
                        }
                    }
                }

                var maybeStr = tryReverseGeocode(l);
                if (typeof maybeStr === 'string' && maybeStr) {
                    x._LocationText = maybeStr;
                    return x._LocationText;
                }

                x._LocationText = l.Place || '';
                return x._LocationText;
            };

            // Retrieve the selected job from sessionStorage
            function getSelectedJobFromStorage() {
                try {
                    var jobData = sessionStorage.getItem('selectedJob');
                    if (jobData) { $scope.selectedJob = JSON.parse(jobData); }
                } catch (_) { }
            }
            getSelectedJobFromStorage();

            // Optional: fetch Feed Channel details
            function crm_feed_Get_FeedChannel_Details(FeedChannelID) {
                return $http.get("/Home/crm_feed_Get_FeedChannel_Details?EntityFeedChannelID=" + FeedChannelID)
                    .then(function (res) { $scope.FeedChannel_Details = res.data; });
            }

            // Sidebar list (dynamic “All Jobs” like page 1)
            function GetJobs(ListingByFeedChannelID, ListingID, IgnoreMyListings,
                OnlyNonExpiredListingID, IsPosted, SortOption, SearchString) {
                return $http({
                    method: 'GET',
                    url: '/Home/GetAllListingJobs',
                    params: {
                        ListingByFeedChannelID: ListingByFeedChannelID,
                        ListingCategoryID: 1,
                        ListingID: ListingID,
                        IgnoreMyListings: IgnoreMyListings,
                        OnlyNonExpiredListingID: OnlyNonExpiredListingID,
                        IsPosted: IsPosted,
                        SortOption: SortOption,
                        SearchString: SearchString
                    }
                }).then(function (res) {
                    var data = res && res.data || {};
                    if (Array.isArray(data)) {
                        $scope.JobsList = { _BindJobListingValueUnit: data };
                    } else {
                        if (!Array.isArray(data._BindJobListingValueUnit)) {
                            data._BindJobListingValueUnit = [];
                        }
                        $scope.JobsList = data;
                    }

                    // Warm cache for sidebar items
                    ($scope.JobsList._BindJobListingValueUnit || []).forEach(function (j) {
                        var l = j && j._BindJobFeedIDLocation;
                        if (l && hasCoord(l.Latitude) && hasCoord(l.Longitude)) {
                            tryReverseGeocode(l);
                        }
                    });
                });
            }

            // Keep function name consistent for “View more”
            $scope.SingleJob = function (x) {
                try { sessionStorage.setItem('selectedJob', JSON.stringify(x || {})); } catch (_) { }
                var feedId = (x && x.JobBrandbyFeedChannelID && x.JobBrandbyFeedChannelID !== '0')
                    ? x.JobBrandbyFeedChannelID
                    : (x && x.ListingByFeedChannelID);
                if (feedId) { crm_feed_Get_FeedChannel_Details(feedId); }
            };

            // Initial load for sidebar list (same params as list page)
            GetJobs(226890, 0, '0', '1', '1', '0', '');
        }
    ]);
})(window.angular);
