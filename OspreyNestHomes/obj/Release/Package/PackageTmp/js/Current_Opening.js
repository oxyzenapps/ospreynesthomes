(function (angular) {
    'use strict';

    // Reuse Index module if it exists; otherwise create it
    var app;
    try { app = angular.module('Index'); }
    catch (e) { app = angular.module('Index', []); }

    app.controller('CurrentOpeningCtrl', [
        '$scope', '$http', '$timeout',
        function ($scope, $http, $timeout) {
            $scope.loading = true;
            $scope.error = null;

            // Shape expected by the view
            $scope.JobsDetail = { _BindJobListingValueUnit: [] };

            // --- simple cache for reverse geocode results: key "lat,lng" -> formatted address
            var geoCache = Object.create(null);
            var geocoder = (window.google && window.google.maps && new google.maps.Geocoder()) || null;

            function hasCoord(v) {
                return v !== undefined && v !== null && v !== '' && v !== '0';
            }

            function tryReverseGeocode(l) {
                // returns true if an async reverse geocode was started
                if (!geocoder) return false;
                if (!hasCoord(l && l.Latitude) || !hasCoord(l && l.Longitude)) return false;

                var lat = parseFloat(l.Latitude), lng = parseFloat(l.Longitude);
                if (!isFinite(lat) || !isFinite(lng)) return false;

                var key = lat + ',' + lng;
                if (geoCache[key]) return geoCache[key]; // return string (already known)
                // mark as pending with empty string; we’ll fill later
                geoCache[key] = '';

                geocoder.geocode({ location: { lat: lat, lng: lng } }, function (results, status) {
                    if (status === 'OK' && results && results.length) {
                        geoCache[key] = results[0].formatted_address || '';
                    } else {
                        geoCache[key] = ''; // keep empty so we’ll fall back to Place
                    }
                    // trigger digest to update any jobs that used this key
                    $scope.$applyAsync();
                });
                return ''; // started async; caller will show fallback until cache fills
            }

            // ---- helper exposed to the view: picks coord->address (if available) else Place
            $scope.formatLocation = function (x) {
                if (!x || !x._BindJobFeedIDLocation) return '';
                var l = x._BindJobFeedIDLocation;

                // If we previously computed & stored a display value, use it first
                if (x._LocationText) return x._LocationText;

                // 1) if we already have a cached value for coords, use it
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

                // 2) Kick off reverse geocode if possible (non-blocking)
                var maybeStr = tryReverseGeocode(l);
                if (typeof maybeStr === 'string' && maybeStr) {
                    x._LocationText = maybeStr;
                    return x._LocationText;
                }

                // 3) Fallback to Place (from your payload)
                x._LocationText = l.Place || '';
                return x._LocationText;
            };

            function setError(err) {
                console.error('Error fetching jobs:', err);
                $scope.error = (err && err.status === -1)
                    ? 'Request blocked by browser (CORS / mixed content).'
                    : ('Failed to load jobs (' + (err && err.status || 'network') + ').');
            }

            function GetJobs(ListingByFeedChannelID, ListingID, IgnoreMyListings,
                OnlyNonExpiredListingID, IsPosted, SortOption, SearchString) {
                $scope.loading = true;

                $http({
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
                })
                    .then(function (res) {
                        var data = res && res.data || {};
                        if (Array.isArray(data)) {
                            $scope.JobsDetail = { _BindJobListingValueUnit: data };
                        } else {
                            if (!Array.isArray(data._BindJobListingValueUnit)) {
                                data._BindJobListingValueUnit = [];
                            }
                            $scope.JobsDetail = data;
                        }

                        // Optionally warm up cache (non-blocking)
                        ($scope.JobsDetail._BindJobListingValueUnit || []).forEach(function (j) {
                            var l = j && j._BindJobFeedIDLocation;
                            if (l && hasCoord(l.Latitude) && hasCoord(l.Longitude)) {
                                tryReverseGeocode(l);
                            }
                        });
                    })
                    .catch(setError)
                    .finally(function () { $scope.loading = false; });
            }

            // Store selected job (for detail page) and optionally prefetch channel details
            $scope.SingleJob = function (x) {
                try { sessionStorage.setItem('selectedJob', JSON.stringify(x || {})); } catch (_) { }
                var feedId = (x && x.JobBrandbyFeedChannelID && x.JobBrandbyFeedChannelID !== '0')
                    ? x.JobBrandbyFeedChannelID
                    : (x && x.ListingByFeedChannelID);
                if (feedId) { crm_feed_Get_FeedChannel_Details(feedId); }
            };

            function crm_feed_Get_FeedChannel_Details(FeedChannelID) {
                $http({
                    method: 'GET',
                    url: '/Home/crm_feed_Get_FeedChannel_Details',
                    params: { EntityFeedChannelID: FeedChannelID }
                }).then(function (res) {
                    $scope.FeedChannel_Details = res && res.data;
                }).catch(function (err) {
                    console.warn('FeedChannel details failed:', err);
                });
            }

            // Expose with the exact same name
            $scope.GetJobs = GetJobs;

            // Initial load
            GetJobs(226890, 0, '0', '1', '1', '0', '');
        }
    ]);
})(window.angular);
