var app = angular.module("Dashboard", ['angular.filter']).config([
    '$compileProvider',
    function ($compileProvider) {
        $compileProvider.aHrefSanitizationWhitelist(/^\s*(https?|tel|ftp|mailto|chrome-extension|intent):/);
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
app.controller("DashboardController", function ($scope, $http, $timeout, $filter, $compile, $rootScope, DashboardsFactory, $q) {
    //alert("loaded");
    $("#Create_Parameter").modal({
        onOpenEnd: function (modal) {
            // This code will run every time the modal finishes opening
            $(modal).find('select').formSelect();
            M.updateTextFields();
        }
    });

    $(".MobileHTML").hide();
    $scope.html_model = {};
    $scope.parameter_model = {};
    $scope.element_model = {};
    $scope.graph_model = {};
    $scope.parameter_type_model = {};
    $scope.ParameterList = [];
    $scope.dashboard_model = {};
    $scope.child_layout = {};
    $scope.LogUserDetail = { ContactID: "", AgencyID: "", DevelperID: "", EntityFeedChannelID: "", LoginFeedChannelID: "" };
    $scope.dynamic_table = {};
    $scope.dynamic_graph = {};
    $scope.dynamic_graph_styles = {};

    function getUrlParameter(name) {
        var results = new RegExp('[?&]' + name + '=([^&#]*)').exec(window.location.href);
        return results ? decodeURIComponent(results[1]) : null;
    }
    
    var fromKPI = (getUrlParameter('fromKPI') || '').toLowerCase();
    if (fromKPI === 'true') {
        $scope.canEdit = false;
    }
    else {
        $scope.canEdit = true;
    }
    

    // --- KPI / Button configs ---
    $scope.kpiSelection = {};          // per-div current selection (e.g. "sale")
    $scope.layout_button = {};         // form model (Add Elements)
    $scope.layout_button_cfg = {};     // loaded configs keyed by DivID


    var d = new Date();
    var year = d.getFullYear();
    var month = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    var current_date = year + month + day;

    function LoginUserDetails() {
        $.ajax({
            type: "GET",
            url: "/OxyzenCRM/GetLoginUserDetail",
            data: {},
            async: false,
            success: function (response) {
                if (response.ContactID == "" || response.ContactID == undefined || response.ContactID == null) {
                    setTimeout(function () {
                        $("#Model_Welcome").modal("open");
                        $(".toast").remove();
                    }, 100);
                    $(".LoginClose").addClass("hide");
                }
                else {
                    $scope.LogUserDetail.ContactID = response.ContactID;
                    $scope.LogUserDetail.EntityFeedChannelID = response.EntityFeedChannelID;
                    $scope.LogUserDetail.LoginFeedChannelID = response.LoginFeedChannelID;
                    if (response.EntityTypeID == "2") {
                        $scope.LogUserDetail.AgencyID = response.EntityID;
                    }
                    else if (response.EntityTypeID == "1") {
                        $scope.LogUserDetail.DevelperID = response.EntityID;
                    }
                    if (response._ListLoginInfo.length > 0) {
                        $scope.LogUserDetail.LoginName = response._ListLoginInfo[0].name;
                        $scope.LogUserDetail.LoginLogo = response._ListLoginInfo[0].image;
                        $scope.LogUserDetail.LoginMobile = response._ListLoginInfo[0].mobile;
                    }

                }
            }
        })
    }
    LoginUserDetails();

    $scope.PreviewHtml = function () {
        debugger;
        // Get which tab is active ("Desktop_HTML" or "Mobile_HTML")
        var chkHTML = $(".chkHTML:checked").attr("chkType");
        if (!chkHTML) {
            M.toast({ html: "Please select Desktop or Mobile tab first." });
            return;
        }
        // Get the correct property: 'desktop_html' or 'mobile_html'
        var htmlKey = chkHTML.toLowerCase().replace('_html', '') + '_html'; // "desktop_html" or "mobile_html"
        var html = $scope.html_model[htmlKey] || '';
        var result = $compile(html)($scope);

        $("#" + chkHTML).html(result);
    };



    $scope.activeHtmlType = 'desktop'; // update on tab change as before

    $scope.divBuilder = {
        mode: 'desktop',
        modeLabel: 'Desktop',
        currentRow: 0,
        colInput: null,
        columns: [],
        preview: "",
        fullHtml: "",
        finished: false,

        reset: function (mode) {
            this.mode = mode || 'desktop';
            this.modeLabel = (this.mode === 'mobile') ? 'Mobile' : 'Desktop';
            this.currentRow = 0;
            this.colInput = null;
            this.columns = [];
            this.preview = "";
            this.fullHtml = "";
            this.finished = false;
            $scope.$applyAsync();
        },

        addRow: function () {
            if (!this.colInput || this.colInput < 1) {
                M.toast({ html: "Enter valid column count" });
                return;
            }
            this.columns.push(this.colInput);
            this.colInput = null;
            this.currentRow++;
            this.generatePreview();
            $scope.$applyAsync();
        },

        finish: function () {
            this.finished = true;
            this.generateFullHtml();
            $scope.$applyAsync();
        },

        // Build only the <body> layout for preview
        generatePreview: function () {
            let html = '';
            for (let i = 0; i < this.columns.length; i++) {
                html += '<div style="display:flex;gap:10px;margin-bottom:30px;">';
                for (let j = 0; j < this.columns[i]; j++) {
                    html += `<div id="div${i + 1}${j + 1}" style="border:1px solid #90caf9;padding:90px;flex:1;text-align:center;background:#e3f2fd;">
          Div${i + 1}${j + 1}
        </div>`;
                }
                html += '</div>\n';
            }
            this.preview = html;
        },

        // Build the full HTML document for copying/saving
        generateFullHtml: function () {
            let bodyHtml = '';
            for (let i = 0; i < this.columns.length; i++) {
                bodyHtml += '<div style="display:flex;gap:10px;margin-bottom:150px;">';
                for (let j = 0; j < this.columns[i]; j++) {
                    bodyHtml += `<div id="div${i + 1}${j + 1}" style="border:1px solid #90caf9;padding:90px;flex:1;text-align:center;background:#e3f2fd;">
          Div${i + 1}${j + 1}
        </div>`;
                }
                bodyHtml += '</div>\n';
            }
            this.fullHtml = `<!DOCTYPE html>
                <html>
                <head>
                  <meta name="viewport" content="width=device-width, initial-scale=1">
                  <title>Dynamic Div Layout</title>
                  <style>
                    body { font-family: Arial, sans-serif; margin:16px;}
                    /* Custom styling can go here */
                  </style>
                </head>
                <body>
                ${bodyHtml}
                </body>
                </html>`;
        },

        // Save to model (insert into textarea for current mode)
        saveDivLayout: function () {
            if (this.mode === 'desktop') {
                $scope.html_model.desktop_html = this.fullHtml;
            } else {
                $scope.html_model.mobile_html = this.fullHtml;
            }
            $('#dynamicDivBuilderModal').modal('close');
            $scope.$applyAsync();
        }
    };

    $scope.openDivBuilder = function () {
        // Find which radio is selected (Desktop/Mobile)
        var checked = document.querySelector("input[name='HTMLTab']:checked");
        var htmlType = 'desktop'; // Default

        if (checked) {
            var type = checked.getAttribute("chkType"); // Will be "Desktop_HTML" or "Mobile_HTML"
            // Normalize to 'desktop' or 'mobile'
            htmlType = (type && type.toLowerCase().indexOf('mobile') !== -1) ? 'mobile' : 'desktop';
        }

        $scope.activeHtmlType = htmlType; // Set for builder

        $scope.divBuilder.reset(htmlType);
        setTimeout(function () {
            $('#dynamicDivBuilderModal').modal('open');
        }, 50);
    };


    $scope.closeDivBuilder = function () {
        $('#dynamicDivBuilderModal').modal('close');
    };


    $(document).on("click", "#Desktop_HTML div[divType='Parameters'] input,#Mobile_HTML div[divType='Parameters'] input,#Desktop_HTML div[divType='Parameters'] select,#Mobile_HTML div[divType='Parameters'] select", function () {
        debugger;
        $scope.parameter_model = {};
        var DivID = $(this).closest("[divType='Parameters']").attr("id");
        var ParameterID = $(this).attr("name");
        if (!ParameterID) {
            ParameterID = $(this).parent().find("select").attr("name");
        }

        var Type = $(this).attr("type");
        var Parameter_Name = $(this).closest("[divType='Parameters']").find("label").text();

        //$("#Create_Layout_Parameter").modal("open");
        $("#Create_Parameter").modal("open");

        $scope.$apply(function () {

            $scope.parameter_model.divid = DivID;
            $scope.parameter_model.parameter_id = ParameterID;
            $scope.parameter_model.parameter_name = Parameter_Name;

            if (Type == "text") {
                Type = "String";
            }
            else if (Type == "date") {
                Type = "Date";
            }
            else if ($(this).prop('tagName') == "SELECT") {
                Type = "String Options";
            }

            var ind = $scope.Parameter_Types.findIndex(x => x.parameter_type == Type);
            if (ind > -1) {
                $scope.parameter_model.parameter_type_id = $scope.Parameter_Types[ind].parameter_type_id.toString();
            }
            ind = $scope.ParameterList.findIndex(x => x.divid == DivID && x.layoutid == $scope.html_model.layout_id && x.parameterid == ParameterID);
            if (ind > -1) {
                $scope.parameter_model.option_string = $scope.ParameterList[ind].option_string;
                $scope.parameter_model.procedure_name_for_dynamic_options = $scope.ParameterList[ind].procedure_name_for_dynamic_options;
                $scope.parameter_model.parameter_string = $scope.ParameterList[ind].parameter_string;
                $scope.parameter_model.parameter_type_id = $scope.ParameterList[ind].parameter_type_id.toString();
                $scope.parameter_model.default_value = $scope.ParameterList[ind].default_value;
                $scope.parameter_model.parameter_type = $scope.ParameterList[ind].parameter_type;
            }
        });

    });

    $(document).on("click", "#Desktop_HTML div[divType!='Parameters'],#Mobile_HTML div[divType!='Parameters']", function () {
        debugger;
        var divid = $(this).attr("id");
        var divType = $(this).attr("divType");
        if (!$scope.dynamic_table) $scope.dynamic_table = {};
        if (!$scope.dynamic_graph) $scope.dynamic_graph = {};

        if (divid && !divType) {
            $("#Create_Elements").modal("open");
            $scope.insert_update_Graph_Type("Get");
            $scope.Open_Create_Elements_Forms('Add');
            var Layout_ID = $scope.html_model.layout_id;
            var Dashboard_ID = $scope.Selected_Dashboard.dashboard_id;
            if (Layout_ID) {
                insert_update_Layout_Elements("Get", Layout_ID, divid, "0", "", "", "", "", "", Dashboard_ID, "", "", "", "", "", "", "", "","");
                //DashboardsFactory.insert_update_Layout_Buttons("Get", Layout_ID, divid, "", "", "", "");
                loadLayoutButtonFor(Layout_ID, divid);
            }

            $scope.$apply(function () {
                if (!$scope.element_model) {
                    $scope.element_model = {};
                }
                $scope.element_model.divid = divid;
                $scope.dynamic_table.divid = divid;
                $scope.dynamic_graph.divid = divid;
                $scope.insert_update_Dashboard_Dynamic_Table_Style("Get", Layout_ID);
                $scope.insert_update_Dashboard_Dynamic_Graph_Style("Get", Layout_ID);
            });

        }
        else {

        }

    });

    function fnConfirmBoxPopup(message, title) {
        // Return a promise
        return new Promise((resolve, reject) => {
            // Remove any existing confirmation modals to prevent duplicates
            $('#confirmationModal').remove();

            // Create the modal HTML
            const modalHTML = `
            <div id="confirmationModal" class="modal">
                <div class="modal-content">
                    <h4>${title || 'Confirmation'}</h4>
                    <p>${message}</p>
                </div>
                <div class="modal-footer">
                    <a href="#!" class="modal-close waves-effect waves-green btn-flat" id="confirmBtn_Yes">Yes</a>
                    <a href="#!" class="modal-close waves-effect waves-red btn-flat" id="confirmBtn_No">No</a>
                </div>
            </div>
        `;

            // Append the modal to the body
            $('body').append(modalHTML);

            // Initialize the modal with Materialize
            const modalInstance = M.Modal.init(document.querySelector('#confirmationModal'), {
                dismissible: false // User must click a button
            });

            // Set up event listeners for the buttons
            document.querySelector('#confirmBtn_Yes').addEventListener('click', () => {
                resolve(true); // Resolve the promise with 'true' when user clicks "Yes"
            });

            document.querySelector('#confirmBtn_No').addEventListener('click', () => {
                resolve(false); // Resolve the promise with 'false' when user clicks "No"
            });

            // Open the modal
            modalInstance.open();
        });
    }

    function escapeHtml(s) {
        var map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;', '`': '&#x60;' };
        return String(s || '').replace(/[&<>"'`]/g, function (m) { return map[m]; });
    }

    // CSV like: "Label|payload, Label2|payload2"
    // CSV like: "Today|@range='today', 7d|@range='7d'"
    //function parseButtonList(csv) {
    //    return String(csv || '')
    //        .split(',')
    //        .map(function (s) { return s.trim(); })
    //        .filter(Boolean)
    //        .map(function (pair) {
    //            var i = pair.indexOf('|');
    //            if (i === -1) return { label: pair, payload: '' };
    //            return { label: pair.slice(0, i).trim(), payload: pair.slice(i + 1).trim() };
    //        });
    //}

    // turn "For Sale" -> "for_sale"
    function slugifyLabel(s) {
        return String(s || '')
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '_')
            .replace(/^_+|_+$/g, '');
    }

    // CSV like: "Label|id" or "Label|id|layoutId"
    function parseButtonList(csv) {
        return String(csv || '')
            .split(',')
            .map(s => s.trim())
            .filter(Boolean)
            .map(pair => {
                const parts = pair.split('|').map(p => p.trim());
                const label = parts[0] || '';
                const id = parts[1] || slugifyLabel(label);
                const layoutId = parts[2] || ''; // optional
                return { label, id, payload: id, targetLayout: layoutId };
            });
    }

    $scope.btnEditorSimple = {
        rows: [],

        add() {
            $scope.btnEditorSimple.rows.push({ label: '', id: '', layoutId: '' });
            $scope.$applyAsync();
        },

        remove(i) {
            $scope.btnEditorSimple.rows.splice(i, 1);
            $scope.$applyAsync();
        },

        moveUp(i) {
            if (i <= 0) return;
            const r = $scope.btnEditorSimple.rows.splice(i, 1)[0];
            $scope.btnEditorSimple.rows.splice(i - 1, 0, r);
            $scope.$applyAsync();
        },

        ensureId(r) {
            if (r && !r.id) r.id = slugifyLabel(r.label);
        }
    };

    /* PATCH: history-aware layout switching (Back button returns to the previous layout) */
    /* PATCH 1: hash-based layout navigation */
    /* PATCH: history-aware layout switching (Back button returns to the previous layout) */
    $scope.switchToLayoutId = (function () {
        // Ensure we only hook once
        var popstateHooked = false;

        function ensurePopstate() {
            if (popstateHooked) return;
            popstateHooked = true;

            // Back/Forward handler
            window.addEventListener('popstate', function (e) {
                var id = e.state && e.state.layoutId;

                // Fallback: support direct hash navigation #/layout/<id>
                if (!id) {
                    var m = (location.hash || '').match(/^#\/layout\/(\d+)/);
                    if (m) id = m[1];
                }

                if (id) {
                    $scope.$applyAsync(function () {
                        openById(id, /*fromHistory*/ true);
                    });
                }
            });

            // If page loads with a layout in URL hash, open it (no push)
            var m = (location.hash || '').match(/^#\/layout\/(\d+)/);
            if (m) {
                $scope.$evalAsync(function () {
                    openById(m[1], /*fromHistory*/ true);
                });
            }
        }

        function openById(layoutId, fromHistory) {
            var target = ($scope.LayoutList || []).find(function (l) {
                return String(l.layout_id) === String(layoutId);
            });

            if (!target) {
                M.toast({ html: 'Target layout not found' });
                return;
            }

            // Push a history entry unless we’re handling a Back/Forward navigation
            if (!fromHistory) {
                var urlHash = '#/layout/' + layoutId;
                try {
                    history.pushState({ layoutId: String(layoutId) }, '', urlHash);
                } catch (err) {
                    // Very old browsers: degrade to hash only
                    location.hash = urlHash;
                }
            }

            // Open the layout using your existing loader
            $scope.Open_Single_Layout.call({ x: target });
        }

        // Public API
        return function (layoutId, opts) {
            if (!layoutId) return;
            ensurePopstate();
            openById(layoutId, opts && opts.fromHistory);
        };
    })();


    function buttonStyleInline(cfg) {
        var c = (cfg && cfg.ButtonDisplayColor) ? cfg.ButtonDisplayColor : '#1976d2';
        return 'color:' + c + ';border:1px solid ' + c + ';border-radius:20px;padding:4px 12px;margin:6px 0;';
    }

    // PATCH: ensure Button config always has Items/ById so click -> targetLayout works
    function getButtonConfigFor(divid, layoutId) {
        // 1) Per-element wins
        var cfg = ($scope.layout_button_cfg && $scope.layout_button_cfg[divid]) || null;

        // 2) Layout-level default
        if (!cfg) {
            var layoutKey = '__layout__:' + layoutId;
            cfg = ($scope.layout_button_cfg && $scope.layout_button_cfg[layoutKey]) || null;
        }

        // Nothing cached
        if (!cfg) return null;

        // Lazily hydrate Items/ById if missing (works for both PascalCase and camelCase fields)
        if (!cfg.ById) {
            var list = cfg.ButtonNameList || cfg.button_name_list || '';
            var items = parseButtonList(list);
            var byId = {};
            items.forEach(function (it) { byId[it.id] = it; });

            // attach without breaking existing refs
            cfg.Items = cfg.Items || items;
            cfg.ById = byId;
        }

        return cfg;
    }


    function renderChoiceControls(divid, cfg) {
        var items = parseButtonList(cfg.ButtonNameList);
        if (!items.length) return '';
        var t = (cfg.ButtonType || 'radio').toLowerCase();
        var c = (cfg && cfg.ButtonDisplayColor) ? cfg.ButtonDisplayColor : '#1976d2';

        if (t === 'dropdown') {
            return `
      <div class="input-field" style="min-width:180px;margin:6px 0 10px;">
        <select class="layout-choice" data-div="${escapeHtml(divid)}">
          <option value="">-- Select --</option>
          ${items.map(it => `<option value="${escapeHtml(it.payload)}">${escapeHtml(it.label)}</option>`).join('')}
        </select>
        <label>Options</label>
      </div>`;
        }

        // Chips (radio-like)
        return `
    <div class="layout-chips" data-div="${escapeHtml(divid)}" style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0 10px;">
      ${items.map(it => `
        <a href="#!" class="chip layout-chip"
           style="border:1px solid ${c}; color:${c};"
           data-div="${escapeHtml(divid)}"
           data-value="${escapeHtml(it.payload)}">${escapeHtml(it.label)}</a>
      `).join('')}
    </div>`;
    }

    function buildKpiCardHTML(divid, label, displayValue, payload, icon) {
        var ico = icon ? `<span class="material-icons" style="font-size:18px;margin-right:6px;vertical-align:-3px;">${escapeHtml(icon)}</span>` : '';
        return `
    <a href="#!" class="kpi-card" data-div="${escapeHtml(divid)}" data-payload="${escapeHtml(payload)}"
       style="display:block;background:#fff;border:1px solid #e8e8e8;border-radius:12px;box-shadow:0 2px 10px rgba(0,0,0,.04);padding:12px 14px;">
      <div style="display:flex;align-items:center;gap:6px;opacity:.8">${ico}<span>${escapeHtml(label)}</span></div>
      <div style="font-weight:700;font-size:22px;line-height:1.2;margin-top:4px;">${escapeHtml(displayValue)}</div>
    </a>`;
    }


    function drawKpiCards(divid, rows, labelField, valueField, payloadField, icon) {
        var $host = $("#kpi_" + divid);
        if (!$host.length) return;
        var html = `
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:10px;">
      ${rows.map(function (r) {
            return buildKpiCardHTML(
                divid,
                r[labelField],
                r[valueField],
                (payloadField ? r[payloadField] : r[labelField]),
                icon
            );
        }).join('')}
    </div>`;
        $host.html(html);
        $host.slideDown(120);
    }


    // wrapper that redraws one element’s chart (uses existing DrawChart internally)
    function redrawSingleElement(divid, layoutId, dashId) {
        var el = ($scope.LayoutElements || []).find(e => e.divid === divid);
        if (!el) return;
        DrawChart([el], $scope.ParameterList, layoutId, dashId, ""); // our DrawChart accepts array
    }


    $scope.SaveLayoutButtonConfig = function () {
        var layoutId = ($scope.html_model && $scope.html_model.layout_id) || ($scope.Selected_Layout && $scope.Selected_Layout.layout_id);
        var divid = ($scope.element_model && $scope.element_model.divid) || '';
        if (!layoutId || !divid) { M.toast({ html: 'Pick a div first.' }); return; }

        // Build CSV: Label|id|layoutId (layoutId optional)
        var csv = ($scope.btnEditorSimple.rows || [])
            .filter(r => (r.label || '').trim().length)
            .map(r => {
                var label = (r.label || '').trim();
                var id = (r.id || slugifyLabel(label)).trim();
                var lid = (r.layoutId || '').toString().trim();
                return lid ? (label + '|' + id + '|' + lid) : (label + '|' + id);
            })
            .join(', ');

        // Keep the existing config surface identical
        var cfg = angular.copy($scope.layout_button || {});
        cfg.button_type = cfg.button_type || 'radio'; // harmless default
        cfg.button_name_list = csv;
        cfg.button_display_color = cfg.button_display_color || '#1976d2';
        cfg.button_location = cfg.button_location || 'top';

        DashboardsFactory.insert_update_Layout_Buttons(
            'Insert', layoutId, divid,
            cfg.button_type,
            cfg.button_name_list,
            cfg.button_display_color,
            cfg.button_location
        ).then(function () {
            // cache locally for runtime use
            var items = parseButtonList(csv);
            var byId = {};
            items.forEach(it => { byId[it.id] = it; });

            $scope.layout_button_cfg[divid] = {
                DivID: divid,
                Layout_ID: layoutId,
                ButtonType: cfg.button_type,
                ButtonNameList: csv,
                ButtonDisplayColor: cfg.button_display_color,
                ButtonLocation: cfg.button_location,
                Items: items,
                ById: byId
            };

            M.toast({ html: 'Button settings saved' });
        }, function () {
            M.toast({ html: 'Could not save button settings' });
        });
    };

    function loadLayoutButtonFor(layoutId, divid) {
        $scope.layout_button = {};
        return DashboardsFactory.insert_update_Layout_Buttons('Get', layoutId, divid, "", "", "", "").then(function (res) {
            var list = [];
            try { list = $.parseJSON(res.ActionResult.result[0] || '[]'); } catch (e) { }
            var row = list.find(x => (x.DivID || x.divid) === divid) || {};

            // surface config (colour / location) – unchanged
            $scope.layout_button = {
                button_type: row.button_type || 'radio',
                button_name_list: row.button_name_list || '',
                button_display_color: row.button_display_color || '',
                button_location: row.button_location || 'top'
            };

            // ---- new: hydrate editor rows from CSV (Label|id|layoutId) ----
            var items = parseButtonList($scope.layout_button.button_name_list);
            $scope.btnEditorSimple.rows = items.map(it => ({
                label: it.label,
                id: it.id,
                layoutId: it.targetLayout || ''
            }));

            // cache for runtime
            var byId = {};
            items.forEach(it => { byId[it.id] = it; });

            $scope.layout_button_cfg[divid] = {
                DivID: divid,
                Layout_ID: layoutId,
                ButtonType: $scope.layout_button.button_type,
                ButtonNameList: $scope.layout_button.button_name_list,
                ButtonDisplayColor: $scope.layout_button.button_display_color,
                ButtonLocation: $scope.layout_button.button_location,
                Items: items,
                ById: byId
            };

            setTimeout(function () { $('.modal #Create_Elements select').formSelect(); }, 40);
        });
    }

    $(document).on('click', "[name='btnKpiToggle']", function () {
        var divid = $(this).data('div');
        var $host = $("#kpi_" + divid);
        if (!$host.length) return;

        if ($host.is(':visible')) { $host.slideUp(120); return; }

        var layoutId = $scope.Selected_Layout.layout_id;
        var dashId = $scope.Selected_Dashboard.dashboard_id;
        var el = ($scope.LayoutElements || []).find(e => e.divid === divid);
        if (!el) return;

        var procedure_name = el.procedurename;
        if (el.calling_type == "Procedure") procedure_name = el.parameter_string;

        $.each($scope.ParameterList || [], function (_, p) {
            var $els = $("[name='" + p.parameterid + "']");
            var v = ($els.length && $els[0].type === 'radio')
                ? $("input[name='" + p.parameterid + "']:checked").val() || ''
                : ($els.val() || '');
            procedure_name = (procedure_name || '').replace("#" + p.parameterid, "'" + v + "'");
        });

        // UPDATED: support @directive OR #KPI replacement
        var kSel = $scope.kpiSelection[divid];
        if (kSel != null && kSel !== undefined) {
            var s = String(kSel).trim();
            if (s.charAt(0) === '@') {
                var trimmed = (procedure_name || '').trim();
                if (trimmed && trimmed.slice(-1) !== ',') procedure_name += ',';
                procedure_name += ' ' + s;
            } else {
                procedure_name = (procedure_name || '').replace(/#KPI/g, "'" + s + "'");
            }
        }

        if (el.calling_type == "Procedure") {
            procedure_name = "Exec " + el.procedurename + " " + procedure_name;
        }

        var data = exec_Dynamic_Proc(procedure_name) || [];
        var cols = insert_update_Layout_Element_Columns("Get", layoutId, divid, "", "", "", "", dashId, "") || [];

        var gp = {};
        try { if (el.graph_properties_json) { gp = ConvertJsonString($.parseJSON(el.graph_properties_json)); gp = $.parseJSON(gp) || {}; } }
        catch (e) { gp = {}; }
        var kcfg = gp.kpi || {};

        var labelField = kcfg.label_field || el.category_field_name || (cols[0] && cols[0].column_name) || Object.keys(data[0] || {})[0] || 'label';
        var valueField = kcfg.value_field || (cols[1] && cols[1].column_name) || Object.keys(data[0] || {})[1] || labelField;
        var payloadField = kcfg.payload_field || labelField;

        drawKpiCards(divid, data, labelField, valueField, payloadField, (el.kpi_graph_icon_image || 'insights'));
    });


    // Chip (radio) selection changes KPI filter and redraws the chart
    $(document).on('click', '.layout-chip', function () {
        var divid = $(this).data('div'), val = $(this).data('value');
        $(this).closest('.layout-chips').find('.layout-chip').removeClass('blue white-text');
        $(this).addClass('blue white-text');

        $scope.$apply(function () { $scope.kpiSelection[divid] = val; });

        // NEW: if a target layout is configured for this button, switch to it
        var cfg = getButtonConfigFor(divid, $scope.Selected_Layout.layout_id);
        var hit = cfg && cfg.ById && cfg.ById[val];
        if (hit && hit.targetLayout) {
            $scope.switchToLayoutId(hit.targetLayout);
        } else {
            // legacy behaviour
            redrawSingleElement(divid, $scope.Selected_Layout.layout_id, $scope.Selected_Dashboard.dashboard_id);
        }
    });


    // Dropdown selection
    $(document).on('change', 'select.layout-choice', function () {
        var divid = $(this).data('div'), val = $(this).val();
        $scope.$apply(function () { $scope.kpiSelection[divid] = val; });

        var cfg = getButtonConfigFor(divid, $scope.Selected_Layout.layout_id);
        var hit = cfg && cfg.ById && cfg.ById[val];
        if (hit && hit.targetLayout) {
            $scope.switchToLayoutId(hit.targetLayout);
        } else {
            redrawSingleElement(divid, $scope.Selected_Layout.layout_id, $scope.Selected_Dashboard.dashboard_id);
        }
    });


    // Clicking a KPI card filters the graph and redraws it
    $(document).on('click', '.kpi-card', function () {
        var divid = $(this).data('div'), payload = $(this).data('payload');
        $scope.$apply(function () { $scope.kpiSelection[divid] = payload; });

        // Cards usually drive KPI filters only; keep legacy behaviour
        redrawSingleElement(divid, $scope.Selected_Layout.layout_id, $scope.Selected_Dashboard.dashboard_id);
    });



    $scope.Open_Create_Parameters_Forms = function (type, param) {
        if (type === 'Edit' && param) {
            // Clone the parameter object to avoid two-way binding issues
            $scope.parameter_model = angular.copy(param);
            $scope.parameter_model.parameter_name = param.parametername;
            $scope.parameter_model.parameter_id = param.parameterid;
        } else {
            $scope.parameter_model = {};
        }
        // Open the modal
        $('#Create_Parameter').modal('open');
        // Re-initialize Materialize selects and text fields
        setTimeout(function () {
            $('#Create_Parameter select').formSelect();
            M.updateTextFields();
        }, 100);
    };

    $scope.Graph_Detail = [];
    $scope.AddGraphDetails = function () {
        var Column_Name = $scope.graph_detail.column_name;
        var bar_color = $scope.graph_detail.bar_color;
        var bar_title = $scope.graph_detail.bar_title;
        var text_field = $scope.graph_detail.text_field;
        var Column_Style = $scope.graph_detail.column_style;
        $scope.Graph_Detail.push({ column_name: Column_Name, bar_color: bar_color, bar_title: bar_title, text_field: text_field, column_style: Column_Style });
        $scope.graph_detail = {};
    }

    $scope.RemoveGraphDetail = function () {
        var ColumnName = this.x.column_name;
        var ind = $scope.Graph_Detail.findIndex(x => x.column_name == ColumnName);
        if (ind > -1) {
            $scope.Graph_Detail.splice(ind, 1);
        }
    }


    $scope.Open_Create_Layouts_Forms = function (type) {
        if (type == "Add") {
            $scope.html_model = {};
        }
        else if (type == "Delete" || type == "Edit") {
            $scope.html_model = this.x;
            var Desktop_HTML = this.x.desktop_html;
            var result = $compile(Desktop_HTML)($scope);
            $("#Desktop_HTML").html(result);

            var Mobile_HTML = this.x.mobile_html;
            var result = $compile(Mobile_HTML)($scope);
            $("#Mobile_HTML").html(result);
            var Dashboard_ID = 0;
            if (type == "Delete") {
                fnConfirmBoxPopup("Do you want to delete this Layout", "Delete Layout").then((response) => {
                    if (response) {
                        $scope.insert_update_Dashboard_Layout("Delete");
                    }
                });

            }
            else {
                insert_update_Layout_Parameters("Get", $scope.html_model.layout_id, "", "", "", "", "", "", "", "", Dashboard_ID, "");
                $scope.insert_update_Parameter_Types('Get');
            }
        }
    }

    $scope.insert_update_Dashboard_Layout = function (ActionType) {
        var Layout_ID = $scope.html_model.layout_id;
        if (!Layout_ID) {
            Layout_ID = 0;
        }
        var Layout_Name = $scope.html_model.layout_name;
        var DesktopHTML = $scope.html_model.desktop_html;
        var MobileHTML = $scope.html_model.mobile_html;
        var InputPlacement = $scope.html_model.input_placement;
        var LoginFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;

        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var Dashboard_ID = $scope.Selected_Dashboard.dashboard_id;

        DashboardsFactory.insert_update_Dashboard_Layout(ActionType, Layout_ID, Layout_Name, DesktopHTML, MobileHTML,
            LoginFeedChannelID, EntityFeedChannelID, Dashboard_ID, InputPlacement).then(function mySuccess(response) {
                debugger;
                var obj = $.parseJSON(response.ActionResult.result[0]);
                if (ActionType == "Insert" || ActionType == "Delete") {
                    $scope.html_model = {};
                    $scope.Selected_Layout = {};
                    if (ActionType == "Insert") {
                        $scope.Selected_Layout.layout_id = obj[0].layout_id;


                        $scope.insert_update_Layout_Elements(obj[0].layout_id, "Insert", Dashboard_ID);
                        $scope.insert_update_Layout_Parameters(obj[0].layout_id, "Insert", Dashboard_ID);
                        $scope.insert_update_Dashboard_Dynamic_Table_Style("Insert", obj[0].layout_id);
                        $scope.insert_update_Dashboard_Dynamic_Graph_Style("Insert", obj[0].layout_id);
                    }

                    $scope.ClearDynamicDashboard();
                    $("#CreateHTML").modal("close");
                    $scope.insert_update_Dashboard_Layout("Get");
                }
                else {
                    $scope.LayoutList = obj;
                }

            });
    }
    function insert_update_Layout_Events(ActionType, Calling_Layout_ID, DivID, Called_Layout_ID, Column_Name, Dashboard_ID) {
        $.ajax({
            type: "GET",
            url: "/Dashboards/insert_update_Layout_Events",
            asnyc: false,
            data: { ActionType: ActionType, Calling_Layout_ID: Calling_Layout_ID, DivID: DivID, Called_Layout_ID: Called_Layout_ID, Column_Name: Column_Name, Dashboard_ID: Dashboard_ID },
            success: function (response) {

            }
        })
    }


    $scope.Layout_Elements = [];
    $scope.KPI_Elements = [];

    $scope.AddLayoutElements = function () {

        if (!$scope.element_model.graph_type_id) {
            M.toast({ html: 'Please select graph type' });
            return;
        }
        var DivID = $scope.element_model.divid;
        var Graph_Type_ID = $scope.element_model.graph_type_id;
        var Graph_Properties_Json = $scope.element_model.graph_properties_json;
        var Calling_Type = $scope.element_model.calling_type;
        var ProcedureName = $scope.element_model.procedurename;
        var parameter_string = $scope.element_model.parameter_string;
        var category_field_name = $scope.element_model.category_field_name;
        var Graph_Detail = $scope.Graph_Detail;
        var GraphTitle = $scope.element_model.graph_title;
        var DisplayGraphName = $scope.element_model.display_graph_name;
        var axis_name = $scope.element_model.axis_name;
        var download_button_enable = $scope.element_model.download_button_enable;
        var kpi_graph_icon_image = $scope.element_model.kpi_graph_icon_image;
        var kpi_display_font_size = $scope.element_model.kpi_display_font_size;
        var kpi_graph_style_type = $scope.element_model.kpi_graph_style_type;
        var kpi_graph_titles = $scope.element_model.kpi_graph_titles;
        var input_parameters_collected_at = $scope.element_model.input_parameters_collected_at;

        $scope.Layout_Elements.push({
            divid: DivID, Graph_Type_ID: Graph_Type_ID, Graph_Properties_Json: Graph_Properties_Json, ProcedureName: ProcedureName, parameter_string: parameter_string, category_field_name: category_field_name, Graph_Detail: Graph_Detail, Calling_Type: Calling_Type, GraphTitle: GraphTitle, DisplayGraphName: DisplayGraphName, axis_name: axis_name, download_button_enable: download_button_enable, kpi_graph_icon_image: kpi_graph_icon_image, kpi_display_font_size: kpi_display_font_size, kpi_graph_style_type: kpi_graph_style_type, kpi_graph_titles: kpi_graph_titles, input_parameters_collected_at: input_parameters_collected_at
        });
        $scope.Graph_Detail = [];
        var inst = M.Modal.getInstance(document.getElementById('Create_Elements'));
        if (inst) inst.close();
        setTimeout(function () {
            $('.updateleads_select').formSelect();
            M.updateTextFields();
        }, 100);

    }
    $scope.insert_update_Layout_Elements = function (Layout_ID, ActionType, Dashboard_ID) {

        $.each($scope.Layout_Elements, function (i) {
            var obj = $scope.Layout_Elements[i];
            var DivID = obj.divid;
            var Graph_Type_ID = obj.Graph_Type_ID;
            var Graph_Properties_Json = obj.Graph_Properties_Json;
            var Calling_Type = obj.Calling_Type;
            var ProcedureName = obj.ProcedureName;
            var Parameter_String = obj.parameter_string;
            var Category_Field_Name = obj.category_field_name;
            var Graph_Detail = obj.Graph_Detail;
            var GraphTitle = obj.GraphTitle;
            var DisplayGraphName = obj.DisplayGraphName;
            var axis_name = obj.axis_name;
            var download_button_enable = obj.download_button_enable;
            var kpi_graph_icon_image = obj.kpi_graph_icon_image;
            var kpi_display_font_size = obj.kpi_display_font_size;
            var kpi_graph_style_type = obj.kpi_graph_style_type;
            var kpi_graph_titles = obj.kpi_graph_titles;
            var input_parameters_collected_at = obj.input_parameters_collected_at;

            $.each(Graph_Detail, function (k) {
                if (k == 0) {
                    insert_update_Layout_Element_Columns("Delete", Layout_ID, DivID, "", "", "", "", Dashboard_ID, "");
                }
                var Column_Name = Graph_Detail[k].column_name;
                var Bar_Color = Graph_Detail[k].bar_color;
                var Bar_Title = Graph_Detail[k].bar_title;
                var Text_Field = Graph_Detail[k].text_field;
                var Calling_Layout_ID = Graph_Detail[k].calling_layout_id;
                var Column_Style = Graph_Detail[k].column_style;

                insert_update_Layout_Element_Columns("Insert", Layout_ID, DivID, Column_Name, Bar_Color,
                    Bar_Title, Text_Field, Dashboard_ID, Column_Style);

                insert_update_Layout_Events("Insert", Calling_Layout_ID, DivID, Layout_ID, Column_Name, Dashboard_ID);
            });

            if (Parameter_String) {
                Parameter_String = Parameter_String.replace(/'/g, "''");
            }
            if (ProcedureName) {
                ProcedureName = ProcedureName.replace(/'/g, "''");
            }
            insert_update_Layout_Elements(ActionType, Layout_ID, DivID, Graph_Type_ID, Graph_Properties_Json, ProcedureName, Parameter_String,
                Category_Field_Name, Calling_Type, Dashboard_ID, GraphTitle, DisplayGraphName, axis_name, download_button_enable, kpi_graph_icon_image, kpi_display_font_size, kpi_graph_style_type, kpi_graph_titles, input_parameters_collected_at);
        });

    }

    function insert_update_Layout_Elements(ActionType, Layout_ID, DivID, Graph_Type_ID, Graph_Properties_Json, ProcedureName, Parameter_String,
        Category_Field_Name, Calling_Type, Dashboard_ID, GraphTitle, DisplayGraphName, axis_name, download_button_enable, kpi_graph_icon_image, kpi_display_font_size, kpi_graph_style_type, kpi_graph_titles, input_parameters_collected_at) {
        $.ajax({
            type: "GET",
            url: "/Dashboards/insert_update_Layout_Elements",
            data: {
                ActionType: ActionType, Layout_ID: Layout_ID, DivID: DivID, Graph_Type_ID: Graph_Type_ID, Graph_Properties_Json: Graph_Properties_Json, ProcedureName: ProcedureName, Parameter_String: Parameter_String, Category_Field_Name: Category_Field_Name, Calling_Type: Calling_Type, Dashboard_ID: Dashboard_ID, GraphTitle: GraphTitle, DisplayGraphName: DisplayGraphName, axis_name: axis_name, download_button_enable: download_button_enable, kpi_graph_icon_image: kpi_graph_icon_image, kpi_display_font_size: kpi_display_font_size, kpi_graph_style_type: kpi_graph_style_type, kpi_graph_titles: kpi_graph_titles, input_parameters_collected_at: input_parameters_collected_at
            },
            async: false,
            success: function (response) {
                var obj = $.parseJSON(response.ActionResult.result[0]);
                if (ActionType == "Insert" || ActionType == "Delete") {
                    $scope.element_model = {};
                    insert_update_Layout_Elements("Get");
                }
                else {
                    if (DivID) {
                        $scope.element_model = obj[0];
                        setTimeout(function () {
                            $('.updateleads_select').formSelect();
                            M.updateTextFields();
                        }, 1000);

                        insert_update_Layout_Element_Columns("Get", Layout_ID, DivID, "", "", "", "", Dashboard_ID);
                    }
                    else {
                        $scope.LayoutElements = obj;
                    }


                }
            }
        })
    }
    function insert_update_Layout_Element_Columns(ActionType, Layout_ID, DivID, Column_Name, Bar_Color,
        Bar_Title, Text_Field, Dashboard_ID, Column_Style) {
        var result = "";
        $.ajax({
            type: "GET",
            url: "/Dashboards/insert_update_Layout_Element_Columns",
            data: {
                ActionType: ActionType, Layout_ID: Layout_ID, DivID: DivID, Column_Name: Column_Name, Bar_Color: Bar_Color,
                Bar_Title: Bar_Title, Text_Field: Text_Field, 'Dashboard_ID': Dashboard_ID, 'Column_Style': Column_Style
            },
            async: false,
            success: function (response) {
                result = $.parseJSON(response.ActionResult.result[0]);
                if (ActionType == "Get") {

                    $scope.Graph_Detail = result;
                }
            }
        });
        if (ActionType == "Get") {
            return result;
        }

    }

    
    // Shrink any saved/generated parameter html so it doesn’t take a full row
    // Remove grid classes that force full width and add compact sizing
    function normalizeParamHtml(raw) {
        if (!raw) return '';
        var html = String(raw);

        // strip "col s12" etc.
        html = html.replace(/class="([^"]*)\bcol\s+s\d+\b([^"]*)"/g,
            function (_, pre, post) { return 'class="' + (pre + ' ' + post).replace(/\s+/g, ' ').trim() + '"'; });

        // strip exact "input-field col s12"
        html = html.replace(/\binput-field\s+col\s+s12\b/g, 'input-field');

        // remove bare "row" class if present on the same node
        html = html.replace(/class="([^"]*)\brow\b([^"]*)"/g,
            function (_, pre, post) { return 'class="' + (pre + ' ' + post).replace(/\s+/g, ' ').trim() + '"'; });

        // ensure the first input-field container is compact
        html = html.replace(/<div([^>]*class="[^"]*input-field[^"]*"[^>]*)>/i, function (m, attrs) {
            if (/style="/i.test(attrs)) {
                return '<div' + attrs.replace(/style="([^"]*)"/i, function (mm, s) {
                    var n = s + ';margin:0;'; // inner container fills its cell
                    return 'style="' + n + '"';
                }) + '>';
            } else {
                return '<div' + attrs + ' style="margin:0;">';
            }
        });

        return html;
    }

    // --- SCOPE HELPERS ---
    // Where to look for a given param's DOM control
    function findScopeContainer(param) {
        var lvl = (param.input_parameters_collected_at || '').toLowerCase();
        if (lvl === 'element level' && param.divid) {
            return $("#panel_" + param.divid);            // only inside this element's panel
        }
        return $("#DashboardDiv").find("#layoutFilters"); // layout-level bucket
    }

    function findParamInput(param) {
        var $container = findScopeContainer(param);
        if (!$container || !$container.length) return $();
        return $container.find("[name='" + param.parameterid + "']");
    }

    function setParamValue(param, value) {
        var $inp = findParamInput(param);
        if (!$inp.length) return;

        if ($inp[0].type === 'radio') {
            $inp.filter("[value='" + value + "']").prop('checked', true).trigger('change');
        } else {
            $inp.val(value);
            if ($inp[0].tagName === 'SELECT' && $inp.formSelect) {
                $inp.formSelect();
            }
        }
    }


    // Render any param list into rows of exactly N per row (inline styles only)
    function renderParamGrid(items, perRow) {
        perRow = perRow || 4;
        var html = '<div style="width:100%;">';
        for (var i = 0; i < items.length; i += perRow) {
            html += '<div style="display:flex;gap:12px;margin-bottom:8px;">';
            for (var j = 0; j < perRow && (i + j) < items.length; j++) {
                html += '<div style="flex:1 1 0;min-width:0;">' + normalizeParamHtml(items[i + j]) + '</div>';
            }
            // optional spacers to keep widths even when last row < perRow
            for (var k = (items.length - i); k < perRow && k > 0 && k < perRow; k++) {
                html += '<div style="flex:1 1 0;min-width:0;"></div>';
            }
            html += '</div>';
        }
        html += '</div>';
        return html;
    }

    
    function buildLayoutFiltersHtml(paramsArray, placement) {
        placement = (placement || 'top').toLowerCase();
        var cleaned = (paramsArray || []).map(function (p) { return normalizeParamHtml(p); });

        if (placement === 'left' || placement === 'right') {
            var rowDir = (placement === 'left') ? 'row' : 'row-reverse';
            return (
                '<div style="display:flex;flex-direction:' + rowDir + ';gap:16px;">' +
                // fixed ID: #layoutFilters (for scoping/reads)
                '<div id="layoutFilters" data-level="layout" style="min-width:260px;max-width:360px;padding:6px 0 0 0;">' +
                cleaned.join('') +
                '<div style="padding-top:6px;">' +
                '<button type="button" name="btnSearch" is_save="1" class="btn-floating btn-large waves-effect waves-light blue" title="Search">' +
                '<i class="material-icons">search</i>' +
                '</button>' +
                '</div>' +
                '</div>' +
                '<div style="flex:1;min-width:0;"><!-- Charts/Tables --></div>' +
                '</div>'
            );
        }

        // TOP: 4 per row grid inside a fixed ID container
        var grid = renderParamGrid(cleaned, 4);
        return (
            '<div id="layoutFilters" data-level="layout">' +
            grid +
            '<div style="display:flex;justify-content:flex-end;margin:6px 0 10px;">' +
            '<button type="button" name="btnSearch" is_save="1" class="btn-floating btn-large waves-effect waves-light blue" title="Search">' +
            '<i class="material-icons">search</i>' +
            '</button>' +
            '</div>' +
            '</div>'
        );
    }

    $scope.Open_Single_Layout = function () {
        debugger;
        $scope.Selected_Layout = this.x;
        var Layout_ID = this.x.layout_id;
        var Dashboard_ID = $scope.Selected_Dashboard.dashboard_id;
        var inputPlacement = ($scope.Selected_Layout.input_placement || $scope.html_model.input_placement || 'top').toLowerCase();

        if ($scope.Selected_Layout.masterlayout == 1) {
            $("#DashboardDiv").html('<div class="progress"><div class="indeterminate"></div></div>');
            $("#DynamicDashboard").modal("open");
        }

        var promises = [
            DashboardsFactory.getLayoutParameters("Get", Layout_ID, Dashboard_ID),
            DashboardsFactory.getLayoutElements("Get", Layout_ID, Dashboard_ID),
            DashboardsFactory.getLayoutElementColumns("Get", Layout_ID, Dashboard_ID),
            DashboardsFactory.insert_update_Layout_Buttons("Get", Layout_ID, "", "", "", "", "")
        ];

        $q.all(promises).then(function (responses) {
            // raw
            $scope.ParameterList = $.parseJSON(responses[0].ActionResult.result[0] || "[]");
            $scope.LayoutElements = $.parseJSON(responses[1].ActionResult.result[0] || "[]");
            $scope.Graph_Detail = $.parseJSON(responses[2].ActionResult.result[0] || "[]");

            // de-dupe by divid
            (function () {
                const seen = new Set(), out = [];
                ($scope.LayoutElements || []).forEach(e => { if (e && e.divid && !seen.has(e.divid)) { seen.add(e.divid); out.push(e); } });
                $scope.LayoutElements = out;
            })();

            // cache button cfg (layout + per-div)
            function normalizeBtnRow(b, layoutId) {
                return {
                    DivID: (b.DivID || b.divid || ''),
                    Layout_ID: (b.Layout_ID || layoutId),
                    ButtonType: (b.ButtonType || b.button_type || 'radio'),
                    ButtonNameList: (b.ButtonNameList || b.button_name_list || ''),
                    ButtonDisplayColor: (b.ButtonDisplayColor || b.button_display_color || '#1976d2'),
                    ButtonLocation: (b.ButtonLocation || b.button_location || 'top')
                };
            }
            var btnRaw = [];
            try { btnRaw = $.parseJSON(responses[3].ActionResult.result[0] || '[]'); } catch (e) { }
            $scope.layout_button_cfg = {};
            (btnRaw || []).forEach(function (b) {
                var n = normalizeBtnRow(b, Layout_ID);
                var key = n.DivID ? n.DivID : ('__layout__:' + Layout_ID);
                $scope.layout_button_cfg[key] = n;
            });

            // split params by level
            var layoutLevelHtml = [];
            var elementLevelByDiv = {};
            $.each($scope.ParameterList || [], function (_, p) {
                if (!p.generated_html) return;
                var lvl = (p.input_parameters_collected_at || '').toLowerCase();
                if (lvl === 'element level') {
                    if (!elementLevelByDiv[p.divid]) elementLevelByDiv[p.divid] = [];
                    elementLevelByDiv[p.divid].push(p.generated_html);
                } else {
                    layoutLevelHtml.push(p.generated_html);
                }
            });

            // ----- helpers you already have in your file -----
            function renderParamGrid(items, perRow) {
                perRow = perRow || 4;
                var html = '<div style="width:100%;">';
                for (var i = 0; i < items.length; i += perRow) {
                    html += '<div style="display:flex;gap:12px;margin-bottom:8px;">';
                    for (var j = 0; j < perRow && (i + j) < items.length; j++) {
                        html += '<div style="flex:1 1 0;min-width:0;">' + normalizeParamHtml(items[i + j]) + '</div>';
                    }
                    for (var k = (items.length - i); k < perRow && k > 0 && k < perRow; k++) {
                        html += '<div style="flex:1 1 0;min-width:0;"></div>';
                    }
                    html += '</div>';
                }
                html += '</div>';
                return html;
            }
            function buildLayoutFiltersHtml(paramsArray, placement) {
                placement = (placement || 'top').toLowerCase();
                var cleaned = (paramsArray || []).map(function (p) { return normalizeParamHtml(p); });

                if (placement === 'left' || placement === 'right') {
                    var rowDir = (placement === 'left') ? 'row' : 'row-reverse';
                    return (
                        '<div style="display:flex;flex-direction:' + rowDir + ';gap:16px;">' +
                        '<div id="layoutFilters" data-level="layout" style="min-width:260px;max-width:360px;padding:6px 0 0 0;">' +
                        cleaned.join('') +
                        '<div style="padding-top:6px;">' +
                        '<button type="button" name="btnSearch" is_save="1" class="btn-floating btn-large waves-effect waves-light blue" title="Search">' +
                        '<i class="material-icons">search</i>' +
                        '</button>' +
                        '</div>' +
                        '</div>' +
                        '<div style="flex:1;min-width:0;"><!-- Charts/Tables --></div>' +
                        '</div>'
                    );
                }

                var grid = renderParamGrid(cleaned, 4);
                return (
                    '<div id="layoutFilters" data-level="layout">' +
                    grid +
                    '<div style="display:flex;justify-content:flex-end;margin:6px 0 10px;">' +
                    '<button type="button" name="btnSearch" is_save="1" class="btn-floating btn-large waves-effect waves-light blue" title="Search">' +
                    '<i class="material-icons">search</i>' +
                    '</button>' +
                    '</div>' +
                    '</div>'
                );
            }
            // ---------------------------------------------------

            var filtersHtml = buildLayoutFiltersHtml(layoutLevelHtml, inputPlacement);

            // elements + element-level params (+ element search FAB ONLY if element has params)
            var elementsHtml = '';
            var rendered = new Set();
            $.each($scope.LayoutElements, function (_, el) {
                if (!el || !el.divid || rendered.has(el.divid)) return;
                rendered.add(el.divid);

                var showName = (el.display_graph_name && el.graph_name &&
                    el.display_graph_name.toString().toLowerCase() === "yes");
                var graphNameHtml = showName
                    ? '<div class="f18px bold6" style="margin-bottom:5px;text-align:left;">' + (el.graph_name || el.graph_title || '') + '</div>'
                    : '';

                var elementFilters = (elementLevelByDiv[el.divid] || []);
                var hasElementParams = elementFilters.length > 0;

                var elementFiltersHtml = hasElementParams
                    ? ('<div class="element-filters" data-level="element" data-divid="' + el.divid + '" style="margin-bottom:6px;">' +
                        renderParamGrid(elementFilters, 4) +
                        '</div>')
                    : '';

                // ✅ show FAB only when the element has element-level inputs
                var elemSearchFab = hasElementParams ? (
                    '<div style="position:absolute; right:18px; top:64px; z-index:20;">' +
                    '  <button type="button" name="btnElemSearch" class="btn-floating btn-large waves-effect waves-light blue" ' +
                    '          data-div="' + el.divid + '" title="Search for this chart">' +
                    '      <i class="material-icons">search</i>' +
                    '  </button>' +
                    '</div>'
                ) : '';

                elementsHtml += (
                    '<div class="row">' +
                    '<div class="col s12" style="position:relative;">' +
                    '<div id="panel_' + el.divid + '" style="position:relative;min-height:420px;margin-top:40px;">' +
                    graphNameHtml +
                    elementFiltersHtml +
                    elemSearchFab +
                    '<div id="' + el.divid + '" style="min-height:400px;width:100%;"></div>' +
                    '</div>' +
                    '</div>' +
                    '</div>'
                );
            });

            // combine & render
            var finalDashboardHtml =
                (inputPlacement === 'left' || inputPlacement === 'right')
                    ? filtersHtml.replace('<!-- Charts/Tables -->', elementsHtml)
                    : (
                        '<div class="container-fluid" style="padding:15px;">' +
                        filtersHtml +
                        '<hr>' +
                        elementsHtml +
                        '</div>'
                    );

            $("#DashboardDiv").html($compile(finalDashboardHtml)($scope));

            // init materialize
            $('#DashboardDiv select').formSelect();
            M.updateTextFields();

            // cascade (scoped)
            $(document).off('change.paramScope')
                .on('change.paramScope',
                    '#layoutFilters select, #layoutFilters input[type=radio], ' +
                    '.element-filters select, .element-filters input[type=radio]',
                    function () {
                        var pid = $(this).attr('name');
                        $scope.onCascadeChange(pid, this);
                    });

            // ---------- dynamic options (scoped) with proper placeholder ----------
            $.each($scope.ParameterList || [], function (_, obj) {
                if (obj.parameter_type == "Dynamic Options") {
                    var procedure = "Exec " + obj.procedure_name_for_dynamic_options + " " + (obj.parameter_string || "");
                    var ds = exec_Dynamic_Proc(procedure);
                    // ⬇️ placeholder is disabled + selected, so nothing gets auto-picked
                    var opts = "<option value='' disabled selected>--Select--</option>";
                    $.each(ds, function (j) { opts += '<option value="' + ds[j].col + '">' + ds[j].col + '</option>'; });

                    var $select = (function findParamInput(param) {
                        var lvl = (param.input_parameters_collected_at || '').toLowerCase();
                        if (lvl === 'element level' && param.divid) {
                            return $("#panel_" + param.divid).find("[name='" + param.parameterid + "']");
                        }
                        return $("#DashboardDiv").find("#layoutFilters").find("[name='" + param.parameterid + "']");
                    })(obj);

                    if ($select.length) {
                        $select.html($compile(opts)($scope));
                        if ($select.formSelect) $select.formSelect();
                    }
                }
            });
            // ---------------------------------------------------------------------

            // defaults first, then saved values
            function setParamValue(param, value) {
                var $container = (function () {
                    var lvl = (param.input_parameters_collected_at || '').toLowerCase();
                    if (lvl === 'element level' && param.divid) return $("#panel_" + param.divid);
                    return $("#DashboardDiv").find("#layoutFilters");
                })();
                var $inp = $container.find("[name='" + param.parameterid + "']");
                if (!$inp.length) return;
                if ($inp[0].type === 'radio') {
                    $inp.filter("[value='" + value + "']").prop('checked', true).trigger('change');
                } else {
                    $inp.val(value);
                    if ($inp[0].tagName === 'SELECT' && $inp.formSelect) $inp.formSelect();
                }
            }

            // apply defaults (but ONLY when not empty)
            ($scope.ParameterList || []).forEach(function (p) {
                if (p.default_value != null && p.default_value !== '') setParamValue(p, p.default_value);
            });
            $('#DashboardDiv select').formSelect();
            M.updateTextFields();

            $scope.isInitialLoad = true;
            DashboardsFactory.saveLayoutFilterData(
                $scope.LogUserDetail.EntityFeedChannelID,
                $scope.LogUserDetail.LoginFeedChannelID,
                Layout_ID, Dashboard_ID, '', '', '', 'Get'
            ).then(function (res) {
                var saved = [];
                if (res && res.ActionResult && res.ActionResult.result && res.ActionResult.result.length) {
                    saved = $.parseJSON(res.ActionResult.result[0] || '[]');
                }
                if (saved && saved.length) {
                    saved.forEach(function (o) {
                        var svDiv = o.DivID || o.divid || '';
                        var p = ($scope.ParameterList || []).find(function (pp) {
                            if (pp.parameterid !== o.parameterid) return false;
                            var lvl = (pp.input_parameters_collected_at || '').toLowerCase();
                            if (lvl === 'element level') return (pp.divid || '') === svDiv;
                            return !svDiv;
                        });
                        if (p) setParamValue(p, o.default_value);
                    });
                }

                // final init: ensure placeholder stays when no value chosen
                $("#DashboardDiv select").each(function () {
                    var v = $(this).val();
                    if (!v || v === '') {
                        // if the first option is our placeholder, keep it selected
                        var $first = $(this).find('option').first();
                        if ($first.is('[disabled]')) { this.selectedIndex = 0; }
                    }
                }).formSelect();

                M.updateTextFields();

                DrawChart($scope.LayoutElements, $scope.ParameterList, Layout_ID, Dashboard_ID, "");
                $scope.isInitialLoad = false;
            });
        }, function (err) {
            $("#DashboardDiv").html('<div class="card-panel red white-text">Error: Could not load dashboard data.</div>');
            console.error("Error loading dashboard layout:", err);
        });
    };


    $(document).on("click", "[name='btnSearch']", function () {
        debugger;
        var Layout_ID = $scope.Selected_Layout.layout_id;
        var Dashboard_ID = $scope.Selected_Layout.dashboard_id;
        var is_Save = $(this).attr('is_save');

        // Save ONLY layout-level params
        function performSaveActions() {
            var savePromises = [];
            $.each($scope.ParameterList || [], function (_, p) {
                var lvl = (p.input_parameters_collected_at || '').toLowerCase();
                if (lvl === 'element level') return;

                var $container = $("#DashboardDiv").find("#layoutFilters");
                var $target = $container.find("[name='" + p.parameterid + "']");
                if (!$target.length) return;

                var value = ($target[0].type === 'radio')
                    ? $target.filter(':checked').val() || ''
                    : ($target.val() || '');

                savePromises.push(
                    DashboardsFactory.saveLayoutFilterData(
                        $scope.LogUserDetail.EntityFeedChannelID,
                        $scope.LogUserDetail.LoginFeedChannelID,
                        Layout_ID, Dashboard_ID, '',
                        p.parameterid, value, 'Save'
                    )
                );
            });

            Promise.all(savePromises).then(function () {
                DrawChart($scope.LayoutElements, $scope.ParameterList, Layout_ID, Dashboard_ID, "");
            });
        }

        if (is_Save == 1) {
            DashboardsFactory.saveLayoutFilterData(
                $scope.LogUserDetail.EntityFeedChannelID,
                $scope.LogUserDetail.LoginFeedChannelID,
                Layout_ID,
                Dashboard_ID,
                '', '', '', 'Delete'
            ).then(performSaveActions, performSaveActions);
        } else {
            performSaveActions();
        }
    });


    // Element-level Search: save only this element's params and redraw only this element

    $(document).on("click", "[name='btnElemSearch']", function () {
        debugger;
        var divid = $(this).data('div');
        if (!divid) { M.toast({ html: 'Missing div id.' }); return; }

        var Layout_ID = $scope.Selected_Layout.layout_id;
        var Dashboard_ID = $scope.Selected_Dashboard.dashboard_id;

        // Save ONLY this element's params
        var savePromises = [];
        $.each($scope.ParameterList || [], function (_, p) {
            var lvl = (p.input_parameters_collected_at || '').toLowerCase();
            if (lvl !== 'element level' || p.divid !== divid) return;

            var $container = $("#panel_" + divid);
            var $target = $container.find("[name='" + p.parameterid + "']");
            if (!$target.length) return;

            var value = ($target[0].type === 'radio')
                ? $target.filter(':checked').val() || ''
                : ($target.val() || '');

            savePromises.push(
                DashboardsFactory.saveLayoutFilterData(
                    $scope.LogUserDetail.EntityFeedChannelID,
                    $scope.LogUserDetail.LoginFeedChannelID,
                    Layout_ID, Dashboard_ID,
                    divid, p.parameterid, value, 'Save'
                )
            );
        });

        Promise.all(savePromises).then(function () {
            var el = ($scope.LayoutElements || []).find(function (e) { return e.divid === divid; });
            if (!el) { M.toast({ html: 'Chart not found for ' + divid }); return; }
            DrawChart([el], $scope.ParameterList, Layout_ID, Dashboard_ID, "");
        });
    });


    $(document).on("click", "[name='btnPng']", function () {
        debugger;
        var divId = $(this).attr('divid');
        if (!divId) {
            alert("No chart drawn yet!");
            return;
        }
        var chartDiv = document.getElementById(divId);
        if (!chartDiv) {
            alert("Chart not found!");
            return;
        }
        html2canvas(chartDiv).then(function (canvas) {
            var imgData = canvas.toDataURL("image/png");
            var link = document.createElement('a');
            link.href = imgData;
            link.download = "dashboard_chart.png";
            link.download = $scope.Selected_Dashboard.dashboard_name + '_' + divId + '_' + current_date + '.png';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        });
    });


    function DrawChart(LayoutElementsArg, LayoutParameters, Layout_ID, Dashboard_ID, Type) {
        // allow single element
        var LayoutElements = Array.isArray(LayoutElementsArg) ? LayoutElementsArg : [LayoutElementsArg];

        const amGraphFamilies = [
            "Column & Bar", "Line", "XY & Bubble", "Pie & Donut", "Maps",
            "Candlestick & OHLC", "Stock", "Gauges", "Radar & Polar",
            "Hierarchy", "Flow", "Funnel & Pyramid", "Miscellaneous", "Table", "KPI"
        ];

        // ---------- helpers (with logging intent) ----------
        function escapeRegExp(s) { return String(s || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

        // read value of a single input/select (supports radios)
        function readValueByName(name, $scopeArea) {
            var $els = $scopeArea ? $scopeArea.find("[name='" + name + "']") : $("[name='" + name + "']");
            if (!$els.length) return '';
            if ($els[0].type === 'radio') return $scopeArea ? $scopeArea.find("input[name='" + name + "']:checked").val() || '' : $("input[name='" + name + "']:checked").val() || '';
            return $els.val() || '';
        }

        // collect PARAM IDs that are inside a specific element panel (element-level)
        function collectElementParamIds(divid) {
            var ids = [];
            var $area = $("#panel_" + divid);
            $area.find("input[name], select[name], textarea[name]").each(function () {
                var n = this.name;
                if (n && ids.indexOf(n) === -1) ids.push(n);
            });
            return ids.map(function (n) { return { parameterid: n }; });
        }

        // apply a set of parameters to a procedure string using safe token replacement
        // Tokens must be exactly like #paramId, not substrings of larger words
        function applyParamsToProcedure(proc, paramObjs, $scopeArea, logLabel) {
            var s = String(proc || '');
            var before = s;
            // Replace longest names first to avoid partial overlaps
            var list = (paramObjs || [])
                .map(function (p) { return String(p.parameterid || '').trim(); })
                .filter(Boolean)
                .sort(function (a, b) { return b.length - a.length; });

            list.forEach(function (pid) {
                var val = readValueByName(pid, $scopeArea);
                var re = new RegExp('#' + escapeRegExp(pid) + '(?![A-Za-z0-9_])', 'g'); // #pid not followed by word char
                s = s.replace(re, "'" + String(val || '') + "'");
            });
            return s;
        }

        // ----- main loop per element -----
        $.each(LayoutElements, function (j) {
            var obj = LayoutElements[j];
            var DivID = obj.divid;

            // ensure panel wrapper
            var $chartDiv = $('#' + DivID);
            if ($chartDiv.parent().attr('id') !== 'panel_' + DivID) {
                $chartDiv.wrap('<div id="panel_' + DivID + '" style="position:relative; min-height:420px; padding-top:8px;"></div>');
            }
            var $panel = $('#panel_' + DivID);

            // Log DOM inputs present inside this element (name + current value + visible label text)
            (function logDomInputs() {
                var items = [];
                $panel.find("input[name], select[name], textarea[name]").each(function () {
                    var $inp = $(this);
                    var lbl = $inp.closest('.input-field').find('label').first().text().trim();
                    items.push({
                        name: this.name,
                        tag: this.tagName,
                        type: this.type,
                        labelText: lbl,
                        value: (this.type === 'radio') ? $panel.find("input[name='" + this.name + "']:checked").val() || '' : $inp.val()
                    });
                });
            })();

            // ---------- KPI controls host ----------
            var cfg = getButtonConfigFor(DivID, Layout_ID) || {};
            var hasCfg = !!(cfg.ButtonNameList && String(cfg.ButtonNameList).trim().length);
            if (hasCfg && !$panel.find('#kpi_' + DivID).length) {
                var caption = (obj.kpi_graph_titles && String(obj.kpi_graph_titles).trim()) ||
                    (obj.graph_title && String(obj.graph_title).trim()) || 'KPIs';
                var place = (cfg.ButtonLocation || 'top').toLowerCase();
                var hostHtml = `
                <div class="kpi-host" data-location="${place}" style="margin-bottom:8px;">
                    <a class="btn-flat waves-effect"
                       name="btnKpiToggle"
                       data-div="${escapeHtml(DivID)}"
                       style="${buttonStyleInline(cfg)}">
                       ${escapeHtml(caption)}
                    </a>
                    ${renderChoiceControls(DivID, cfg)}
                    <div id="kpi_${escapeHtml(DivID)}" style="display:none;margin-top:8px;"></div>
                </div>`;
                if (place === 'top') { $panel.prepend(hostHtml); }
                else if (place === 'bottom') { $panel.append(hostHtml); }
                else if (place === 'left') { $panel.prepend('<div style="float:left;margin-right:10px;">' + hostHtml + '</div>'); }
                else if (place === 'right') { $panel.prepend('<div style="float:right;margin-left:10px;">' + hostHtml + '</div>'); }
                setTimeout(function () { $panel.find('select.layout-choice').formSelect(); }, 20);
            }

            // ---------- build procedure string with BOTH layout-level & element-level params ----------
            var procedure_name = obj.procedurename;
            if (obj.calling_type == "Procedure") procedure_name = obj.parameter_string;

            // Replace layout-level parameters (if you still keep them in $scope.ParameterList)
            procedure_name = applyParamsToProcedure(procedure_name, $scope.ParameterList || [], /*$scopeArea*/ null, 'layout');

            // Replace element-level parameters found inside this panel only
            var elementParamObjs = collectElementParamIds(DivID);
            procedure_name = applyParamsToProcedure(procedure_name, elementParamObjs, $panel, 'element');

            // --- inject KPI selection (@directive or #KPI placeholder) ---
            var sel = $scope.kpiSelection[DivID];
            if (sel != null && sel !== undefined) {
                var s = String(sel).trim();
                if (s.charAt(0) === '@') {
                    var trimmed = (procedure_name || '').trim();
                    if (trimmed && trimmed.slice(-1) !== ',') procedure_name += ',';
                    procedure_name += ' ' + s;
                } else {
                    var reK = /#KPI(?![A-Za-z0-9_])/g;
                    procedure_name = (procedure_name || '').replace(reK, "'" + s + "'");
                }
            }

            // child layout substitution
            if (Type == "Child") {
                $.each($scope.Graph_Detail || [], function (k) {
                    var y = (k === 0) ? "$YValue" : "$YValue" + k;
                    var v = $scope.child_layout[$scope.Graph_Detail[k].column_name];
                    var reY = new RegExp(escapeRegExp(y) + '(?![A-Za-z0-9_])', 'g');
                    procedure_name = (procedure_name || '').replace(reY, "'" + v + "'");
                });
            }
            if (obj.calling_type == "Procedure") {
                procedure_name = "Exec " + obj.procedurename + " " + procedure_name;
            }

            // ---------- fetch data + columns ----------
            var DataSource = exec_Dynamic_Proc(procedure_name) || [];
            var LayoutColumns = (Type == "Child")
                ? child_insert_update_Layout_Element_Columns("Get", Layout_ID, DivID, "", "", "", "", Dashboard_ID, "") || []
                : insert_update_Layout_Element_Columns("Get", Layout_ID, DivID, "", "", "", "", Dashboard_ID, "") || [];

            
            // ---------- Download button ----------
            var buttonHtml = '';
            var showDownloadButton = (obj.download_button_enable && obj.download_button_enable.toString().toLowerCase() === "yes");
            if (showDownloadButton) {
                var isChart = amGraphFamilies.includes(obj.graph_type) && obj.graph_type !== "Table";
                var nameAttr = isChart ? 'btnPng' : (obj.graph_type === 'Table' ? 'btnExcel' : '');
                if (nameAttr) {
                    buttonHtml = `
                    <div class="chart-table-btn-container" style="position:absolute; top:8px; right:18px; z-index:20;">
                        <button type="button" divid="${DivID}" name="${nameAttr}"
                            class="btn-floating waves-effect waves-light ${isChart ? 'blue' : 'green'}"
                            title="${isChart ? 'Download as Image' : 'Export to Excel'}">
                            <i class="material-icons">${isChart ? 'download' : 'grid_on'}</i>
                        </button>
                    </div>`;
                }
            }
            var $panelNow = $('#panel_' + DivID);
            $panelNow.css('position', 'relative');
            $panelNow.find('.chart-table-btn-container').remove();
            if (buttonHtml) $panelNow.prepend(buttonHtml);

            // ---------- Graph / Table ----------
            var Graph_JSON = {};
            try {
                if (obj.graph_properties_json) {
                    Graph_JSON = ConvertJsonString($.parseJSON(obj.graph_properties_json));
                    Graph_JSON = $.parseJSON(Graph_JSON);
                }
            } catch (e) { Graph_JSON = {}; }

            if (obj.graph_type === "Table") {
                DrawTable(DivID, DataSource, LayoutColumns, Layout_ID);
                return;
            }

            var effectiveType = (String(obj.graph_type || '').toLowerCase() === 'kpi') ? "Column & Bar" : obj.graph_type;

            // style loader
            $scope.dynamic_graph = { divid: DivID };
            $scope.isGraphRecord = false;
            $scope.insert_update_Dashboard_Dynamic_Graph_Style && $scope.insert_update_Dashboard_Dynamic_Graph_Style("Get", Layout_ID);

            function setChartTitle(GJ, el, style) {
                var show = (el.display_graph_name && el.display_graph_name.toString().toLowerCase() === "yes");
                var title = el.graph_title || "";
                if (show && title) {
                    GJ.titles = [{
                        text: title,
                        size: (parseInt(style.title_font_size) || 18),
                        color: (style.font_color || "#000000"),
                        bold: true
                    }];
                }
            }

            function renderGraphWhenReady() {
                if (!($scope.isGraphRecord && $scope.dynamic_graph_styles[DivID])) {
                    setTimeout(renderGraphWhenReady, 100);
                    return;
                }

                var style = $scope.dynamic_graph_styles[DivID] || {};
                var chart = null;
                
                switch (effectiveType) {

                    case "Column & Bar":
                    case "Line": {
                        var isLine = (effectiveType === "Line");
                        Graph_JSON.type = "serial";
                        Graph_JSON.dataProvider = DataSource;
                        Graph_JSON.categoryField = obj.category_field_name || (LayoutColumns[0] && LayoutColumns[0].column_name);
                        
                        var graphs = [];
                        $.each(LayoutColumns, function (k) {
                            var lc = LayoutColumns[k];
                            if (lc.column_name === Graph_JSON.categoryField) return;
                            var g = {
                                title: lc.bar_title,
                                fillAlphas: isLine ? 0 : 0.8,
                                fillColors: lc.bar_color,
                                labelText: "[[value]]",
                                balloonText: lc.text_field,
                                lineAlpha: 1,
                                type: isLine ? "line" : "column",
                                color: (style.font_color || "#000000"),
                                valueField: lc.column_name
                            };
                            if (isLine) { g.lineThickness = 4; g.lineColor = "#000000"; }
                            graphs.push(g);
                        });
                        Graph_JSON.graphs = graphs;

                        if (style.background_color) {
                            Graph_JSON.backgroundColor = style.background_color;
                            Graph_JSON.plotAreaFillColors = style.background_color;
                            Graph_JSON.plotAreaFillAlphas = 1;
                        }
                        if (style.font_family) Graph_JSON.fontFamily = style.font_family;
                        if (style.font_color) Graph_JSON.color = style.font_color;

                        if (!Graph_JSON.categoryAxis) Graph_JSON.categoryAxis = {};
                        if (obj.axis_name) Graph_JSON.categoryAxis.title = obj.axis_name;
                        if (style.axis_label_color) Graph_JSON.categoryAxis.color = style.axis_label_color;
                        if (parseInt(style.axis_label_font_size)) Graph_JSON.categoryAxis.fontSize = parseInt(style.axis_label_font_size);

                        if (style.legend_position) {
                            Graph_JSON.legend = Graph_JSON.legend || { useGraphSettings: true };
                            Graph_JSON.legend.position = style.legend_position;
                        }
                        if (style.border_color) Graph_JSON.borderColor = style.border_color;
                        if (parseInt(style.border_width)) {
                            Graph_JSON.borderAlpha = 1;
                            Graph_JSON.borderThickness = parseInt(style.border_width);
                        }
                        setChartTitle(Graph_JSON, obj, style);
                        chart = AmCharts.makeChart(DivID, Graph_JSON);
                        break;
                    }

                    case "Pie & Donut":
                        Graph_JSON.type = "pie";
                        Graph_JSON.dataProvider = DataSource;
                        Graph_JSON.titleField = (LayoutColumns[0] && LayoutColumns[0].column_name) || "name";
                        Graph_JSON.valueField = (LayoutColumns[1] && LayoutColumns[1].column_name) || "value";
                        Graph_JSON.legend = { position: "bottom", markerType: "circle", markerSize: 16, align: "center", valueText: "[[value]]" };
                        setChartTitle(Graph_JSON, obj, style);
                        chart = AmCharts.makeChart(DivID, Graph_JSON);
                        break;

                    case "XY & Bubble":
                        Graph_JSON.type = "xy";
                        Graph_JSON.dataProvider = DataSource;
                        var xCol = (LayoutColumns[0] && LayoutColumns[0].column_name) || "x";
                        var yCol = (LayoutColumns[1] && LayoutColumns[1].column_name) || "y";
                        var sizeCol = (LayoutColumns[2] && LayoutColumns[2].column_name);
                        Graph_JSON.valueAxes = [
                            { position: "bottom", axisAlpha: 0, title: xCol },
                            { position: "left", axisAlpha: 0, title: yCol }
                        ];
                        var graphConf = { balloonText: "[[" + xCol + "]], [[" + yCol + "]]" + (sizeCol ? ", [[" + sizeCol + "]]" : ""), xField: xCol, yField: yCol, lineAlpha: 0, fillAlphas: 0.8, bullet: "bubble" };
                        if (sizeCol) graphConf.valueField = sizeCol;
                        Graph_JSON.graphs = [graphConf];
                        setChartTitle(Graph_JSON, obj, style);
                        chart = AmCharts.makeChart(DivID, Graph_JSON);
                        break;

                    case "Maps":
                        let mappedAreas = (DataSource || []).map(function (d) {
                            return { id: d.id, value: d.value, title: d.title || d.id };
                        });
                        Graph_JSON.type = "map";
                        Graph_JSON.dataProvider = { map: "indiaLow", areas: mappedAreas };
                        Graph_JSON.areasSettings = { autoZoom: true, selectedColor: "#CC0000", balloonText: "[[title]]: [[value]]" };
                        Graph_JSON.valueLegend = { right: 10, minValue: "Low", maxValue: "High" };
                        setChartTitle(Graph_JSON, obj, style);
                        chart = AmCharts.makeChart(DivID, Graph_JSON);
                        break;

                    case "Candlestick & OHLC": {
                        var catField = obj.category_field_name || (LayoutColumns[0] && LayoutColumns[0].column_name);
                        var fields = (LayoutColumns || []).slice(0, 4).map(function (x) { return x.column_name; });
                        while (fields.length < 4) fields.push(fields[0] || "value");

                        var cData = (DataSource || []).map(function (d) {
                            return {
                                category: (catField ? d[catField] : undefined),
                                open: d[fields[0]], close: d[fields[1]], low: d[fields[2]], high: d[fields[3]]
                            };
                        });
                        Graph_JSON.type = "serial";
                        Graph_JSON.dataProvider = cData;
                        Graph_JSON.categoryField = "category";
                        Graph_JSON.graphs = [{
                            id: "g1", openField: "open", closeField: "close", highField: "high", lowField: "low",
                            type: "candlestick", lineColor: "#0000FF", fillColors: "#FFA500",
                            negativeLineColor: "#FF0000", negativeFillColors: "#00FF00",
                            lineAlpha: 1, fillAlphas: 0.9,
                            balloonText: "<b>[[category]]</b><br>Open: [[open]]<br>Close: [[close]]<br>Low: [[low]]<br>High: [[high]]"
                        }];
                        if (!Graph_JSON.categoryAxis) Graph_JSON.categoryAxis = {};
                        Graph_JSON.categoryAxis.title = obj.axis_name || "Category";
                        setChartTitle(Graph_JSON, obj, style);
                        chart = AmCharts.makeChart(DivID, Graph_JSON);
                        break;
                    }

                    case "Stock":
                        Graph_JSON = {
                            type: "stock", theme: "light",
                            dataSets: [{
                                title: obj.graph_title || "Stock Data",
                                fieldMappings: [{ fromField: "value", toField: "value" }],
                                dataProvider: DataSource, categoryField: "date", color: "#3498db"
                            }],
                            panels: [{
                                showCategoryAxis: true,
                                title: obj.graph_title || "Stock Chart",
                                stockGraphs: [{
                                    id: "g1", valueField: "value", comparable: true, compareField: "value",
                                    showBalloon: true, lineColor: "#f39c12", balloonText: "[[title]]:<b>[[value]]</b>"
                                }],
                                stockLegend: { valueTextRegular: " ", markerType: "none" }
                            }],
                            categoryAxesSettings: { minPeriod: "DD" }
                        };
                        setChartTitle(Graph_JSON, obj, style);
                        chart = AmCharts.makeChart(DivID, Graph_JSON);
                        break;

                    case "Gauges":
                        Graph_JSON.type = "gauge";
                        Graph_JSON.dataProvider = DataSource;
                        var maxValue = 0;
                        (LayoutColumns || []).forEach(function (col) {
                            (DataSource || []).forEach(function (r) {
                                var v = r[col.column_name];
                                if (typeof v === 'number' && v > maxValue) maxValue = v;
                            });
                        });
                        Graph_JSON.axes = [{ axisThickness: 2, axisAlpha: 0.8, tickAlpha: 1, startValue: 0, endValue: Math.ceil((maxValue || 100) * 1.1) }];
                        Graph_JSON.arrows = [{ value: (DataSource[0] || {})[(LayoutColumns[0] || {}).column_name] || 0 }];
                        setChartTitle(Graph_JSON, obj, style);
                        chart = AmCharts.makeChart(DivID, Graph_JSON);
                        break;

                    case "Radar & Polar":
                        Graph_JSON.type = "radar";
                        Graph_JSON.dataProvider = DataSource;
                        Graph_JSON.categoryField = obj.category_field_name || (LayoutColumns[0] && LayoutColumns[0].column_name);
                        var valueFields = [];
                        $.each(LayoutColumns, function (k) {
                            if (LayoutColumns[k].column_name !== Graph_JSON.categoryField) valueFields.push(LayoutColumns[k].column_name);
                        });
                        Graph_JSON.graphs = valueFields.map(function (field) {
                            return { valueField: field, bullet: "round", lineThickness: 2, title: field, fillAlphas: 0.2 };
                        });
                        Graph_JSON.legend = { useGraphSettings: true, position: "right" };
                        setChartTitle(Graph_JSON, obj, style);
                        chart = AmCharts.makeChart(DivID, Graph_JSON);
                        break;

                    default:
                        $("#" + DivID).html('<div style="color:red">Graph type not supported: ' + effectiveType + '</div>');
                }
            }

            renderGraphWhenReady();
        });
    }


    $scope.isTableRecord = false;

    $(document).on("click", "[name='btnExcel']", function () {
        debugger;
        // Get the last drawn table's DivID just like for the chart
        var divId = $(this).attr('divid');
        if (!divId) {
            alert("No table found to export!");
            return;
        }
        var tableDiv = document.getElementById(divId);
        if (!tableDiv) {
            alert("Table container not found!");
            return;
        }

        // Find the first table inside this div (since DrawTable inserts one)
        var table = tableDiv.querySelector("table");
        if (!table) {
            alert("No table element found in the container!");
            return;
        }

        // Create a Blob with the table HTML
        var html = "<html><head><meta charset='UTF-8'></head><body>" + table.outerHTML + "</body></html>";
        var blob = new Blob([html], { type: "application/vnd.ms-excel" });

        // Create a download link and trigger download
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = $scope.Selected_Dashboard.dashboard_name + '_' + divId + '_' + current_date + '.xls';
        //a.download = "table_export.xls";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    });

    function DrawTable(DivID, DataSource, LayoutElementColumns, Layout_ID) {
        debugger;
        if (!$scope.dynamic_table) $scope.dynamic_table = {};
        $scope.dynamic_table.divid = DivID;
        $scope.isTableRecord = false;
        $scope.insert_update_Dashboard_Dynamic_Table_Style("Get", Layout_ID);

        setTimeout(function run() {
            if ($scope.isTableRecord) {
                var obj = $scope.dynamic_table;
                var template = "";

                // ====== PATCH: Table Title/Name from LayoutElements using DivID ======
                var layoutElement = null;
                // Try to get LayoutElements from $scope first
                if ($scope.LayoutElements && Array.isArray($scope.LayoutElements)) {
                    layoutElement = $scope.LayoutElements.find(function (x) { return x.divid === DivID; });
                }
                // If not present, try local variable LayoutElements
                if (!layoutElement && typeof LayoutElements !== "undefined" && Array.isArray(LayoutElements)) {
                    layoutElement = LayoutElements.find(function (x) { return x.divid === DivID; });
                }
                var displayTableName = (layoutElement && layoutElement.display_graph_name && layoutElement.display_graph_name.toString().toLowerCase() === "yes");
                var tableTitle = layoutElement && layoutElement.graph_title || "";
                if (displayTableName && tableTitle) {
                    template += "<div style='text-align:center;font-size:18px;font-weight:bold;padding:8px 0;color:" +
                        (obj.header_font_color || "#333") + ";'>" + tableTitle + "</div>";
                }
                // ====== END PATCH ======

                // ==== Table Render Logic ====
                template += "<table style='text-align:center; border-collapse:collapse; width:100%; border:1px solid #bbb;'>";
                if (obj.header_row) {
                    template += "<thead>";
                    template += "<tr>";
                    $.each(LayoutElementColumns, function (i) {
                        template += "<th style='border:1px solid #ddd; font-weight:" + obj.header_font_weight +
                            ";background-color:" + obj.header_row_color +
                            ";color:" + obj.header_font_color +
                            ";width:50px;text-align:center'>" +
                            LayoutElementColumns[i].bar_title + "</th>";
                    });
                    template += "</tr>";
                    template += "</thead>";
                }

                template += "<tbody>";
                $.each(DataSource, function (i) {
                    var objD = DataSource[i];
                    var color = "";
                    if (i % 2 == 0) {
                        if (obj.banded_row) {
                            color = "style='background-color:" + obj.banded_even_row_color +
                                ";font-weight:" + obj.font_weight +
                                ";color:" + obj.font_color +
                                ";width:50px'";
                        } else {
                            color = "style='background-color:" + obj.row_color +
                                ";font-weight:" + obj.font_weight +
                                ";color:" + obj.font_color +
                                ";width:50px'";
                        }
                    } else {
                        if (obj.banded_row) {
                            color = "style='background-color:" + obj.banded_odd_row_color +
                                ";font-weight:" + obj.font_weight +
                                ";color:" + obj.font_color +
                                ";width:50px'";
                        } else {
                            color = "style='background-color:" + obj.row_color +
                                ";font-weight:" + obj.font_weight +
                                ";color:" + obj.font_color +
                                ";width:50px'";
                        }
                    }
                    template += "<tr " + color + ">";
                    $.each(LayoutElementColumns, function (j) {
                        var col_obj = LayoutElementColumns[j];
                        template += "<td style='border:1px solid #ddd;" + col_obj.column_style + "'>" +
                            objD[col_obj.column_name] + "</td>";
                    });
                    template += "</tr>";
                });
                template += "</tbody>";

                if (obj.footer_row) {
                    template += "<tfoot>";
                    template += "<tr>";
                    $.each(LayoutElementColumns, function (j) {
                        template += "<td style='border:1px solid #ddd; color:" + obj.footer_font_color +
                            ";font-weight:" + obj.footer_font_weight +
                            ";background-color:" + obj.footer_row_color +
                            ";width:50px;text-align:center'>--</td>";
                    });
                    template += "</tr>";
                    template += "</tfoot>";
                }

                var result = $compile(template)($scope);
                $("#" + DivID).html(result);
            } else {
                setTimeout(run, 200);
            }
        });
    }


    $scope.insert_update_Layout_Events = function (ActionType) {
        var Calling_Layout_ID = 0;
        var DivID = $scope.child_layout.divid;
        var Called_Layout_ID = $scope.child_layout.called_layout_id;
        var Column_Name = $scope.child_layout.column_name;
        var Dashboard_ID = $scope.child_layout.dashboard_id;
        DashboardsFactory.insert_update_Layout_Events(ActionType, Calling_Layout_ID, DivID, Called_Layout_ID, Column_Name, Dashboard_ID).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            if (ActionType == "Insert" || ActionType == "Delete") {
                $scope.parameter_type_model = {};
            }
            else {
                $scope.ChildLayouts = obj;
                $scope.DrawChildLayout(obj[0].calling_layout_id);
            }
        })
    }


    $scope.ResetParameterModel = function () {
        $scope.parameter_model = {};
    };

    function ConvertJsonString(string) {
        var result = {};
        $.ajax({
            type: "GET",
            url: "/Dashboards/ConvertJsonString",
            data: { jsonString: string },
            async: false,
            success: function (response) {
                result = response;
            }

        });
        return result;
    }

    function exec_Dynamic_Proc(Procedure_Name) {
        var result = [];

        $.ajax({
            type: "GET",
            url: "/Dashboards/exec_Dynamic_Proc",
            data: { Procedure_Name: Procedure_Name },
            async: false,
            success: function (response) {
                result = $.parseJSON(response.ActionResult.result[0]);
            }

        });
        return result;
    }


    $scope.Open_Create_Elements_Forms = function (type) {
        debugger;
        if (type == "Add") {
            $scope.element_model = {};
            $scope.layout_button = {};
        }
        else if (type == "Delete" || type == "Edit") {
            $scope.element_model = this.x;
            if (type == "Delete") {
                fnConfirmBoxPopup("Do you want to delete this Elements", "Delete Elements").then((response) => {
                    if (response) {
                        $scope.insert_update_Layout_Elements("Delete");
                    }
                });
            }
            else {
                $scope.element_model.parameter_id_string = ($scope.element_model.parameter_id_string || '').split(",");
            }
        }

        // NEW: load Layout Buttons for this element (DivID + Layout_ID)
        var layoutId = ($scope.html_model && $scope.html_model.layout_id) || ($scope.Selected_Layout && $scope.Selected_Layout.layout_id);
        var divid = ($scope.element_model && $scope.element_model.divid) || '';
        if (layoutId && divid) {
            loadLayoutButtonFor(layoutId, divid);
        }
    };


    $scope.updateDateRange = function (paramId) {
        var startEl = document.getElementById(paramId + '__start');
        var endEl = document.getElementById(paramId + '__end');
        var hidden = document.getElementById(paramId);

        var start = startEl ? startEl.value : '';
        var end = endEl ? endEl.value : '';

        if (hidden) {
            hidden.value = (start || end) ? (start + '~' + end) : '';
            // keep cascade behavior consistent
            $scope.onCascadeChange(paramId);
        }
    };


    $scope.OpenInputPopup = function () {
        $("#Create_Layout_Parameter").modal("open");
        insert_update_Layout_Parameters("Get", $scope.html_model.layout_id);
        $scope.insert_update_Parameter_Types('Get');
    }
    $scope.insert_update_Parameter_Types = function (ActionType) {
        var Parameter_Type_ID = $scope.parameter_type_model.parameter_type_id;
        if (!Parameter_Type_ID) {
            Parameter_Type_ID = 0;
        }
        var Parameter_Type = $scope.parameter_type_model.parameter_type;
        if (!Parameter_Type) {
            Parameter_Type = "";
        }
        DashboardsFactory.insert_update_Parameter_Types(ActionType, Parameter_Type_ID, Parameter_Type).then(function mySuccess(response) {
            debugger;
            var obj = $.parseJSON(response.ActionResult.result[0]);
            if (ActionType == "Insert" || ActionType == "Delete") {
                $scope.parameter_type_model = {};
                $scope.insert_update_Parameter_Types("Get");
            }
            else {
                $scope.Parameter_Types = obj;
            }
        });
    }

    $scope.insert_update_Layout_Parameters = function (Layout_ID, ActionType, Dashboard_ID) {
        debugger;
        $.each($scope.ParameterList, function (i) {
            var obj = $scope.ParameterList[i];
            var DivID = obj.divid;
            var Parameter_Name = obj.parametername;
            var Parameter_ID = obj.parameterid;
            var Parameter_Type_ID = obj.parameter_type_id;
            var Option_String = obj.option_string;
            var Default_Value = obj.default_value;
            var Generated_HTML = obj.generated_html;

            var Procedure_Name_For_Dynamic_Options = obj.procedure_name_for_dynamic_options;
            var Parameter_String = obj.parameter_string;
            if (Parameter_String) {
                Parameter_String = Parameter_String.replace(/'/g, "''");
            }
            if (Procedure_Name_For_Dynamic_Options) {
                Procedure_Name_For_Dynamic_Options = Procedure_Name_For_Dynamic_Options.replace(/'/g, "''");
            }

            insert_update_Layout_Parameters(ActionType, Layout_ID, DivID, Parameter_Name, Parameter_ID, Parameter_Type_ID,
                Option_String, Procedure_Name_For_Dynamic_Options, Parameter_String, Default_Value, Dashboard_ID, Generated_HTML);

        });

        $scope.ParameterList = [];
    }

    $scope.RemoveParameterDetail = function () {
        var parameterToDelete = this.x; // Get the specific parameter object to delete

        // Use the existing confirmation popup
        fnConfirmBoxPopup("Are you sure you want to delete this parameter?", "Confirm Deletion")
            .then(function (isConfirmed) {
                if (!isConfirmed) {
                    return; // Exit if user clicks "No"
                }

                // User clicked "Yes", so call the new asynchronous factory method
                DashboardsFactory.deleteLayoutParameter(
                    $scope.html_model.layout_id,
                    parameterToDelete.parameterid,
                    $scope.Selected_Dashboard.dashboard_id
                ).then(function (response) {
                    // --- SUCCESS ---
                    // This code runs only after the server has confirmed the deletion.

                    // Find the index and remove the item from the list.
                    // Angular will automatically update the screen.
                    var ind = $scope.ParameterList.findIndex(p => p.parameterid === parameterToDelete.parameterid);
                    if (ind > -1) {
                        $scope.ParameterList.splice(ind, 1);
                    }

                    // Show the success message.
                    M.toast({ html: 'Parameter deleted successfully!' });

                }, function (error) {
                    // --- ERROR ---
                    // This code runs if the server returns an error.
                    console.error("Failed to delete parameter:", error);
                    M.toast({ html: 'Error: Could not delete the parameter.' });
                });
            });
    };

    $scope.onCascadeChange = function (changedParamId, elem) {
        if ($scope.isInitialLoad) return;

        // Find which exact instance changed
        var $changed = $(elem);
        var isElementScope = $changed.closest('.element-filters').length > 0;
        var scopeDivId = isElementScope ? $changed.closest('.element-filters').data('divid') : '';

        // Find the param object that matches both parameterid and scope
        var baseIdx = $scope.ParameterList.findIndex(function (p) {
            if (p.parameterid !== changedParamId) return false;
            var lvl = (p.input_parameters_collected_at || '').toLowerCase();
            if (isElementScope) return (lvl === 'element level') && (p.divid == scopeDivId);
            return (lvl !== 'element level'); // layout-level
        });
        if (baseIdx === -1) return;

        // Get the selected value (scoped control)
        var baseParam = $scope.ParameterList[baseIdx];
        var $els = findParamInput(baseParam);
        var selectedValue = ($els.length && $els[0].type === 'radio')
            ? $els.filter(':checked').val()
            : $els.val();

        // Update only the parameters that are in the same scope (and after this one)
        for (var i = baseIdx + 1; i < $scope.ParameterList.length; i++) {
            var param = $scope.ParameterList[i];
            var lvl = (param.input_parameters_collected_at || '').toLowerCase();

            if (isElementScope) {
                if (!(lvl === 'element level' && param.divid == scopeDivId)) continue;
            } else {
                if (lvl === 'element level') continue; // skip element-level when layout-level changed
            }

            if (!param.parameter_string || param.parameter_string.trim() === "") continue;

            var paramStr = param.parameter_string.trim();
            if (selectedValue) {
                if (paramStr && !paramStr.endsWith(',')) paramStr += ",";
                paramStr += "@value='" + selectedValue + "'";
            }

            // refresh dynamic options for just this param (scoped)
            var procedure = "Exec " + param.procedure_name_for_dynamic_options + " " + paramStr;
            var data = exec_Dynamic_Proc(procedure);
            var optionsHtml = "<option value='' disabled selected>--Select--</option>";
            $.each(data, function (j, option) {
                optionsHtml += `<option value="${option.col}">${option.col}</option>`;
            });

            var $dropdown = findParamInput(param);
            if ($dropdown.length) {
                $dropdown.html(optionsHtml);
                if ($dropdown.formSelect) $dropdown.formSelect();
            }
        }
    };


    $scope.AddLayoutParameter = function () {
        debugger;

        if (!$scope.parameter_model.parameter_type_id) {
            M.toast({ html: 'Please select parameter type!' });
            return;
        }

        var DivID = $scope.parameter_model.divid;
        var Parameter_Name = $scope.parameter_model.parameter_name;
        var Parameter_ID = $scope.parameter_model.parameter_id;
        var Parameter_Type_ID = $scope.parameter_model.parameter_type_id;
        var Option_String = $scope.parameter_model.option_string;
        var Procedure_Name_For_Dynamic_Options = $scope.parameter_model.procedure_name_for_dynamic_options;
        var Parameter_String = $scope.parameter_model.parameter_string;
        var Default_Value = $scope.parameter_model.default_value;

        var generatedHtml = '';
        var paramTypeObj = $scope.Parameter_Types.find(p => p.parameter_type_id == Parameter_Type_ID);

        if (paramTypeObj) {
            var paramType = paramTypeObj.parameter_type;

            // --- DEFINE ALL HTML WRAPPERS HERE FOR CONSISTENCY ---

            // Wrapper for standard inputs (Text, Number, Date, etc.)
            var inputLabelHtml = `<label for="${Parameter_ID}" class="active" style="font-size: 0.9rem;">${Parameter_Name}</label>`;
            var inputWrapperStart = `<div class="input-field col s12" style="padding-top: 1.2rem; margin: 0;">${inputLabelHtml}`;
            var inputWrapperEnd = `</div>`;

            // Wrapper for select dropdowns, which require a different label structure
            var selectWrapperStart = `<div class="input-field col s12" style="padding-top: 1.2rem; margin: 0;">`;
            var selectLabelHtml = `<label>${Parameter_Name}</label>`;
            var selectWrapperEnd = `${selectLabelHtml}</div>`;

            // --- SWITCH STATEMENT TO BUILD THE CORRECT CONTROL ---

            switch (paramType) {
                case 'String':
                case 'Number':
                case 'Date':
                case 'Month':
                    let inputType = 'text';
                    if (paramType === 'Number') inputType = 'number';
                    if (paramType === 'Date' || paramType === 'Month') inputType = paramType.toLowerCase();
                    generatedHtml = `${inputWrapperStart}<input id="${Parameter_ID}" name="${Parameter_ID}" type="${inputType}" class="validate">${inputWrapperEnd}`;
                    break;

                case 'Year':
                    var currentYear = new Date().getFullYear();
                    var yearOptionsHtml = '<option value="" disabled selected>Select Year</option>';
                    for (var y = currentYear + 2; y >= currentYear - 20; y--) {
                        yearOptionsHtml += `<option value="${y}">${y}</option>`;
                    }
                    generatedHtml = `${selectWrapperStart}<select id="${Parameter_ID}" name="${Parameter_ID}" data-cascade="true" onchange="angular.element(this).scope().onCascadeChange('${Parameter_ID}')">${yearOptionsHtml}</select>${selectWrapperEnd}`;
                    generatedHtml = generatedHtml.replace(/'/g, "''");
                    break;


                case 'String Options':
                case 'Dynamic Options':
                    var optionsHtml = (paramType === 'String Options')
                        ? '<option value="" disabled selected>--Select--</option>'
                        : '<option value="" disabled selected>Loading...</option>';

                    if (paramType === 'String Options' && Option_String) {
                        var options = Option_String.split(',');
                        options.forEach(function (opt) {
                            var trimmedOpt = opt.trim();
                            optionsHtml += `<option value="${trimmedOpt}">${trimmedOpt}</option>`;
                        });
                    }
                    //generatedHtml = `${selectWrapperStart}<select id="${Parameter_ID}" name="${Parameter_ID}">${optionsHtml}</select>${selectWrapperEnd}`;
                    generatedHtml = `${selectWrapperStart}<select id="${Parameter_ID}" name="${Parameter_ID}" data-cascade="true" onchange="angular.element(this).scope().onCascadeChange('${Parameter_ID}')">${optionsHtml}</select>${selectWrapperEnd}`;
                    generatedHtml = generatedHtml.replace(/'/g, "''");

                    break;
                case 'Radio Button': {
                    var items = (Option_String || '')
                        .split(',')
                        .map(function (s) { return s.trim(); })
                        .filter(Boolean);

                    var radios = items.map(function (opt) {
                        return `<label style="margin-right:14px;">
                        <input class="with-gap" type="radio" name="${Parameter_ID}" value="${opt}"
                               onchange="angular.element(this).scope().onCascadeChange('${Parameter_ID}')">
                        <span>${opt}</span>
                    </label>`;
                    }).join('');

                    generatedHtml = `${inputWrapperStart}
                    <div class="mt8" style="display:flex;flex-wrap:wrap;gap:10px;">
                        ${radios || '<span style="opacity:.7;">No options</span>'}
                    </div>
                    ${inputWrapperEnd}`;
                    generatedHtml = generatedHtml.replace(/'/g, "''");
                    break;
                }

                /* ---------------- NEW: Date Range (two date inputs + hidden combined value) ---------------- */
                case 'Date Range': {
                    // Use a non-floating label (no Materialize label) to avoid overlay
                    var labelHtml = `<div class="field-label" style="display:block;margin-bottom:6px;font-size:0.9rem;">${Parameter_Name}</div>`;
                    generatedHtml = `
                    <div class="input-field col s12" style="margin:0;">
                        ${labelHtml}
                        <div class="date-range" style="display:grid;grid-template-columns:1fr 30px 1fr;gap:8px;align-items:center;">
                            <input type="date" class="browser-default" id="${Parameter_ID}__start"
                                   style="min-width:113px;" onchange="angular.element(this).scope().updateDateRange('${Parameter_ID}')">
                            <span style="text-align:center;">to</span>
                            <input type="date" class="browser-default" id="${Parameter_ID}__end"
                                   style="min-width:113px;" onchange="angular.element(this).scope().updateDateRange('${Parameter_ID}')">
                        </div>
                        <!-- Hidden input carries the combined value so existing save code works -->
                        <input type="hidden" name="${Parameter_ID}" id="${Parameter_ID}" data-range-hidden="1" value="">
                    </div>`;
                    generatedHtml = generatedHtml.replace(/'/g, "''");
                    break;
                }


                default:
                    generatedHtml = `${inputWrapperStart}<input id="${Parameter_ID}" name="${Parameter_ID}" type="text" class="validate">${inputWrapperEnd}`;
                    break;
            }
        }

        var ind = $scope.ParameterList.findIndex(x => x.divid == DivID && x.layoutid == $scope.html_model.layout_id && x.parameterid == Parameter_ID);

        if (ind == -1) {
            $scope.ParameterList.push({
                divid: DivID,
                parametername: Parameter_Name,
                parameterid: Parameter_ID,
                parameter_type_id: Parameter_Type_ID,
                option_string: Option_String,
                procedure_name_for_dynamic_options: Procedure_Name_For_Dynamic_Options,
                parameter_string: Parameter_String,
                layoutid: $scope.html_model.layout_id,
                default_value: Default_Value,
                generated_html: generatedHtml
            });
        } else {
            $scope.ParameterList[ind].default_value = Default_Value;
            $scope.ParameterList[ind].generated_html = generatedHtml;
            $scope.ParameterList[ind].parameter_type_id = Parameter_Type_ID;
            $scope.ParameterList[ind].option_string = Option_String;
        }

        $scope.parameter_model = {};
    };
    function insert_update_Layout_Parameters(ActionType, Layout_ID, DivID, Parameter_Name, Parameter_ID, Parameter_Type_ID,
        Option_String, Procedure_Name_For_Dynamic_Options, Parameter_String, Default_Value, Dashboard_ID, Generated_HTML) {
        debugger;
        var encodedHtml = Generated_HTML ? btoa(Generated_HTML) : "";
        $.ajax({
            type: "POST",
            url: "/Dashboards/insert_update_Layout_Parameters",
            data: {
                ActionType: ActionType, Layout_ID: Layout_ID, DivID: DivID, Parameter_Name: Parameter_Name, Parameter_ID: Parameter_ID, Parameter_Type_ID: Parameter_Type_ID,
                Option_String: Option_String, Procedure_Name_For_Dynamic_Options: Procedure_Name_For_Dynamic_Options, Parameter_String: Parameter_String, Default_Value: Default_Value, Dashboard_ID: Dashboard_ID, Generated_HTML: encodedHtml
            },
            async: false,
            success: function (response) {
                var obj = $.parseJSON(response.ActionResult.result[0]);
                if (ActionType == "Insert" || ActionType == "Delete") {
                    $scope.parameter_model = {};
                    //insert_update_Layout_Parameters("Get");
                }
                else {
                    if (DivID) {
                        $scope.parameter_model = obj[0];
                        setTimeout(function () {
                            $('.updateleads_select').formSelect();
                            M.updateTextFields();
                        }, 1000);

                        insert_update_Layout_Parameters("Get", Layout_ID, DivID, "", "", "", "", "", "", "", Dashboard_ID, "");
                    }
                    else {
                        $scope.ParameterList = obj;
                    }


                }
            }
        })
    }

    $scope.insert_update_Graph_Type = function (ActionType) {
        debugger;
        var Graph_Type_ID = $scope.graph_model.graph_type_id;
        if (!Graph_Type_ID) {
            Graph_Type_ID = 0;
        }
        var Graph_Type = $scope.graph_model.graph_type;
        DashboardsFactory.insert_update_Graph_Type(ActionType, Graph_Type_ID, Graph_Type).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            if (ActionType == "Insert" || ActionType == "Delete") {
                $scope.graph_model = {};
                $scope.insert_update_Graph_Type("Get");
            }
            else {
                $scope.GraphTypeList = obj;
            }

        });
    }

    $scope.insert_update_Dashboard = function (ActionType) {

        var Dashboard_ID = $scope.dashboard_model.dashboard_id;
        if (!Dashboard_ID) {
            Dashboard_ID = 0;
        }
        var Dashboard_Name = $scope.dashboard_model.dashboard_name;
        var Is_Active = $scope.dashboard_model.is_active;
        if (Is_Active) {
            Is_Active = 1;
        }
        else {
            Is_Active = 0;
        }
        var Layout_ID = $scope.dashboard_model.layout_id;
        if (!Layout_ID) {
            Layout_ID = 0;
        }
        var User_FeedChannel_ID = $scope.LogUserDetail.LoginFeedChannelID;

        var Entity_FeedChannel_ID = $scope.LogUserDetail.EntityFeedChannelID;

        DashboardsFactory.insert_update_Dashboard(ActionType, Dashboard_ID, Dashboard_Name,
            User_FeedChannel_ID, Entity_FeedChannel_ID, Is_Active, Layout_ID).then(function mySuccess(response) {
                var obj = $.parseJSON(response.ActionResult.result[0]);
                if (ActionType == "Insert" || ActionType == "Delete") {
                    $scope.dashboard_model = {};
                    $scope.insert_update_Dashboard("Get");
                }
                else {
                    $scope.DashboardList = obj;
                }
            });
    }

    $scope.Open_Create_Dashboard_Forms = function (type) {
        debugger;
        if (type == "Add") {
            $scope.dashboard_model = {};
        }
        else if (type == "Delete" || type == "Edit") {
            $scope.dashboard_model = this.x;

            if (type == "Delete") {
                fnConfirmBoxPopup("Do you want to delete this Dashboard", "Delete Layout").then((response) => {
                    if (response) {
                        $scope.insert_update_Dashboard("Delete");
                    }
                });

            }
        }
    }

    $scope.Open_Single_Dashboard = function () {
        $scope.Selected_Dashboard = this.x;
        var Dashboard_ID = this.x.dashboard_id;
        $scope.insert_update_Dashboard_Layout("Get");
        if ($scope.Selected_Dashboard.is_active == true) {
            $("#Create_Layout").modal("open");
        } else {
            var dashName = $scope.Selected_Dashboard.dashboard_name || "This Dashboard";
            M.toast({ html: "Dashboard '" + dashName + "' is Inactive !!" });
        }
    }

    $scope.insert_update_Dashboard("Get");

    $scope.ClearDynamicDashboard = function (type) {
        if (type == "Child") {
            $("#ChildDashboardDiv").html("");
        }
        else {
            $("#DashboardDiv").html("");
            $("#Desktop_HTML").html('<span class="bold6 f30px grptype">Preview Screen</span>');
            $("#Mobile_HTML").html('<span class="bold6 f30px grptype">Preview Screen</span>');

            $("#CreateHTML").modal("close");
        }


    }

    //Child Elements

    $scope.DrawChildLayout = function (LayoutID) {
        var LoginFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;

        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var Dashboard_ID = $scope.Selected_Dashboard.dashboard_id;
        var layout_obj = Child_insert_update_Dashboard_Layout("Get", LayoutID, "", "", "", LoginFeedChannelID, EntityFeedChannelID, Dashboard_ID, "");
        var child_parameters = Child_insert_update_Layout_Parameters("Get", LayoutID, "", "", "", "", "", "", "", "", Dashboard_ID, "");
        var child_ele = child_insert_update_Layout_Elements("Get", LayoutID, "", "", "", "", "", "", "", Dashboard_ID, "", "", "", "", "", "", "", "","");
        //var child_ele_col = child_insert_update_Layout_Element_Columns("Get", LayoutID, "", "", "","", "", Dashboard_ID);
        $scope.ChildLayout = layout_obj[0];
        var result = $compile(layout_obj[0].desktop_html)($scope);

        $("#ChildDashboardDiv").html(result);
        $("#ChildDashboard").modal("open");
        if (child_parameters.length == 0) {
            child_parameters = $scope.ParameterList;
        }
        DrawChart(child_ele, child_parameters, LayoutID, Dashboard_ID, "Child");
    }

    function Child_insert_update_Dashboard_Layout(ActionType, Layout_ID, Layout_Name, DesktopHTML, MobileHTML,
        LoginFeedChannelID, EntityFeedChannelID, Dashboard_ID, InputPlacement) {
        var result = [];
        $.ajax({
            type: "GET",
            url: "/Dashboards/insert_update_Dashboard_Layout",
            data: {
                ActionType: ActionType, Layout_ID: Layout_ID, Layout_Name: Layout_Name, DesktopHTML: DesktopHTML, MobileHTML: MobileHTML,
                LoginFeedChannelID: LoginFeedChannelID, EntityFeedChannelID: EntityFeedChannelID, Dashboard_ID: Dashboard_ID, InputPlacement: InputPlacement
            },
            async: false,
            success: function (response) {
                var obj = $.parseJSON(response.ActionResult.result[0]);
                result = obj;
            }

        });
        return result;
    }
    function Child_insert_update_Layout_Parameters(ActionType, Layout_ID, DivID, Parameter_Name, Parameter_ID, Parameter_Type_ID,
        Option_String, Procedure_Name_For_Dynamic_Options, Parameter_String, Default_Value, Dashboard_ID, Generated_HTML) {
        var result = [];
        $.ajax({
            type: "POST",
            url: "/Dashboards/insert_update_Layout_Parameters",
            data: {
                ActionType: ActionType, Layout_ID: Layout_ID, DivID: DivID, Parameter_Name: Parameter_Name, Parameter_ID: Parameter_ID, Parameter_Type_ID: Parameter_Type_ID,
                Option_String: Option_String, Procedure_Name_For_Dynamic_Options: Procedure_Name_For_Dynamic_Options, Parameter_String: Parameter_String, Default_Value: Default_Value, Dashboard_ID: Dashboard_ID, Generated_HTML: Generated_HTML
            },
            async: false,
            success: function (response) {
                result = $.parseJSON(response.ActionResult.result[0]);

            }
        });
        return result;
    }

    function child_insert_update_Layout_Elements(ActionType, Layout_ID, DivID, Graph_Type_ID, Graph_Properties_Json, ProcedureName, Parameter_String,
        Category_Field_Name, Calling_Type, Dashboard_ID, GraphTitle, DisplayGraphName, axis_name, download_button_enable, kpi_graph_icon_image, kpi_display_font_size, kpi_graph_style_type, kpi_graph_titles, input_parameters_collected_at) {
        var result = [];
        $.ajax({
            type: "GET",
            url: "/Dashboards/insert_update_Layout_Elements",
            data: {
                ActionType: ActionType, Layout_ID: Layout_ID, DivID: DivID, Graph_Type_ID: Graph_Type_ID, Graph_Properties_Json: Graph_Properties_Json,
                ProcedureName: ProcedureName, Parameter_String: Parameter_String, Category_Field_Name: Category_Field_Name, Calling_Type: Calling_Type, Dashboard_ID: Dashboard_ID, GraphTitle: GraphTitle, DisplayGraphName: DisplayGraphName, axis_name: axis_name, download_button_enable: download_button_enable, kpi_graph_icon_image: kpi_graph_icon_image, kpi_display_font_size: kpi_display_font_size, kpi_graph_style_type: kpi_graph_style_type, kpi_graph_titles: kpi_graph_titles, input_parameters_collected_at: input_parameters_collected_at
            },
            async: false,
            success: function (response) {
                result = $.parseJSON(response.ActionResult.result[0]);

            }
        });
        return result;
    }
    function child_insert_update_Layout_Element_Columns(ActionType, Layout_ID, DivID, Column_Name, Bar_Color,
        Bar_Title, Text_Field, Dashboard_ID, Column_Style) {
        var result = [];
        $.ajax({
            type: "GET",
            url: "/Dashboards/insert_update_Layout_Element_Columns",
            data: {
                ActionType: ActionType, Layout_ID: Layout_ID, DivID: DivID, Column_Name: Column_Name, Bar_Color: Bar_Color,
                Bar_Title: Bar_Title, Text_Field: Text_Field, 'Dashboard_ID': Dashboard_ID, 'Column_Style': Column_Style
            },
            async: false,
            success: function (response) {
                result = $.parseJSON(response.ActionResult.result[0]);

            }
        });
        return result;

    }

    $scope.OpenCustomizeGraph = function () {
        $scope.insert_update_Dashboard_Dynamic_Graph_Style("Get", $scope.html_model.layout_id, $scope.dynamic_graph.divid);
        setTimeout(function () {
            $('#Dynamic_Graph_Style').modal('open');
            $scope.OpenCustomizeGraphPreview();
        }, 100);
    };

    $scope.OpenCustomizeGraphPreview = function () {
        // Simple preview: show a colored box with text
        var style = $scope.dynamic_graph;
        var previewHtml = `
        <div style="
            background:${style.background_color || '#fff'};
            color:${style.font_color || '#222'};
            font-family:${style.font_family || 'Arial'};
            border: ${style.border_width || 0}px solid ${style.border_color || '#ccc'};
            padding: 30px;
            text-align: center;
            min-height: 120px;
        ">
            <span style="font-size:${style.title_font_size || 18}px; font-weight:bold;">
                Graph Title Preview
            </span>
            <div style="margin-top:18px; font-size:${style.axis_label_font_size || 12}px; color:${style.axis_label_color || '#888'};">
                Axis Label Preview
            </div>
            <div style="margin-top:18px;">
                Legend Position: <b>${style.legend_position || 'none'}</b>
            </div>
        </div>
    `;
        $("#Dynamic_Graph_HTML").html(previewHtml);
    };

    $scope.SaveGraphStyle = function () {
        // Save the style for the current div and layout
        $scope.insert_update_Dashboard_Dynamic_Graph_Style("Insert", $scope.html_model.layout_id);
        M.toast({ html: "Graph style saved!" });
        $('#Dynamic_Graph_Style').modal('close');
    };

    $scope.DynamicTableArr = [];
    $scope.OpenCustomizeTable = function () {
        $scope.DynamicTableArr = [];
        if (!$scope.dynamic_table) $scope.dynamic_table = {};

        var header_row = $scope.dynamic_table.header_row;
        if (!header_row) {
            header_row = false;
        }
        var header_row_color = $scope.dynamic_table.header_row_color;
        if (!header_row_color) {
            header_row_color = "";
        }
        var header_font_color = $scope.dynamic_table.header_font_color;
        if (!header_font_color) {
            header_font_color = "";
        }
        var header_font_weight = $scope.dynamic_table.header_font_weight;
        if (!header_font_weight) {
            header_font_weight = "";
        }
        var footer_row = $scope.dynamic_table.footer_row;
        if (!footer_row) {
            footer_row = false;
        }
        var footer_row_color = $scope.dynamic_table.footer_row_color;
        if (!footer_row_color) {
            footer_row_color = "";
        }
        var footer_font_color = $scope.dynamic_table.footer_font_color;
        if (!footer_font_color) {
            footer_font_color = "";
        }
        var footer_font_weight = $scope.dynamic_table.footer_font_weight;
        if (!footer_font_weight) {
            footer_font_weight = "";
        }
        var font_color = $scope.dynamic_table.font_color;
        if (!font_color) {
            font_color = "";
        }
        var font_weight = $scope.dynamic_table.font_weight;
        if (!font_weight) {
            font_weight = "";
        }
        var banded_row = $scope.dynamic_table.banded_row;
        if (!banded_row) {
            banded_row = false;
        }
        var row_color = $scope.dynamic_table.row_color;
        if (!row_color) {
            row_color = "";
        }
        var banded_odd_row_color = $scope.dynamic_table.banded_odd_row_color;
        if (!banded_odd_row_color) {
            banded_odd_row_color = "";
        }
        var banded_even_row_color = $scope.dynamic_table.banded_even_row_color;
        if (!banded_even_row_color) {
            banded_even_row_color = "";
        }

        for (var i = 0; i < 5; i++) {
            $scope.DynamicTableArr.push({
                header_row: header_row,
                header_row_color: header_row_color,
                header_font_color: header_font_color,
                header_font_weight: header_font_weight,
                footer_row: footer_row,
                footer_row_color: footer_row_color,
                footer_font_color: footer_font_color,
                footer_font_weight: footer_font_weight,
                font_color: font_color,
                font_weight: font_weight,
                banded_row: banded_row,
                row_color: row_color,
                banded_odd_row_color: banded_odd_row_color,
                banded_even_row_color: banded_even_row_color,
                row_text: "---"
            });
        }
        $("#Dynamic_Table_HTML").html("");
        var template = "";
        template += "<table style='text-align:center'>";
        if ($scope.DynamicTableArr[0].header_row) {
            template += "<thead>";
            template += "<tr>";
            for (var i = 0; i < 5; i++) {
                template += "<th style='font-weight:" + $scope.DynamicTableArr[0].header_font_weight + ";background-color:" + $scope.DynamicTableArr[0].header_row_color + ";color:" + $scope.DynamicTableArr[0].header_font_color + ";width:50px;text-align:center'>" + $scope.DynamicTableArr[0].row_text + "</th>";
            }
            template += "</tr>";
            template += "</thead>";
        }

        template += "<tbody>";
        $.each($scope.DynamicTableArr, function (i) {
            var obj = $scope.DynamicTableArr[i];
            var color = "";
            if (i % 2 == 0) {
                if (obj.banded_row) {
                    color = "style='background-color:" + obj.banded_even_row_color + ";font-weight:" + obj.font_weight + ";color:" + obj.font_color + ";width:50px'";
                }
                else {
                    color = "style='background-color:" + obj.row_color + ";font-weight:" + obj.font_weight + ";color:" + obj.font_color + ";width:50px'";
                }
            }
            else {
                if (obj.banded_row) {
                    color = "style='background-color:" + obj.banded_odd_row_color + ";font-weight:" + obj.font_weight + ";color:" + obj.font_color + ";width:50px'";
                }
                else {
                    color = "style='background-color:" + obj.row_color + ";font-weight:" + obj.font_weight + ";color:" + obj.font_color + ";width:50px'";
                }
            }
            template += "<tr " + color + ">";
            for (var i = 0; i < 5; i++) {

                template += "<td style='text-align:center'>" + obj.row_text + "</td>";
            }
            template += "</tr>";
        });

        template += "</tbody>";
        if ($scope.DynamicTableArr[0].footer_row) {
            template += "<tfoot>";
            template += "<tr>";
            for (var i = 0; i < 5; i++) {
                template += "<td style='color:" + $scope.DynamicTableArr[0].footer_font_color + ";font-weight:" + $scope.DynamicTableArr[0].footer_font_weight + ";background-color:" + $scope.DynamicTableArr[0].footer_row_color + ";width:50px;text-align:center'>" + $scope.DynamicTableArr[0].row_text + "</td>";
            }
            template += "</tr>";
            template += "</tfoot>";
        }

        template += "</table>";
        $("#Dynamic_Table_HTML").html(template);
    }

    $scope.insert_update_Dashboard_Dynamic_Graph_Style = function (ActionType, Layout_ID, DivID) {
        if (!DivID) DivID = $scope.dynamic_graph.divid || "";

        // Define all style variables from $scope.dynamic_graph
        var background_color = $scope.dynamic_graph.background_color || "";
        var font_color = $scope.dynamic_graph.font_color || "";
        var font_family = $scope.dynamic_graph.font_family || "";
        var title_font_size = $scope.dynamic_graph.title_font_size || "";
        var axis_label_color = $scope.dynamic_graph.axis_label_color || "";
        var axis_label_font_size = $scope.dynamic_graph.axis_label_font_size || "";
        var legend_position = $scope.dynamic_graph.legend_position || "";
        var border_color = $scope.dynamic_graph.border_color || "";
        var border_width = $scope.dynamic_graph.border_width || "";

        DashboardsFactory.insert_update_Dashboard_Dynamic_Graph_Style(
            ActionType, Layout_ID, DivID,
            background_color, font_color, font_family, title_font_size,
            axis_label_color, axis_label_font_size, legend_position, border_color, border_width
        ).then(function (response) {
            $scope.isGraphRecord = true;
            var obj = $.parseJSON(response.ActionResult.result[0]);
            if (ActionType === "Get") {
                debugger;
                var data = (obj && obj[0]) ? obj[0] : {};
                data.divid = DivID;
                $scope.dynamic_graph_styles[DivID] = data;
                $scope.dynamic_graph = data;
            }
        });
    };

    $scope.insert_update_Dashboard_Dynamic_Table_Style = function (ActionType, Layout_ID) {
        if (!$scope.dynamic_table) $scope.dynamic_table = {};
        var DivID = $scope.dynamic_table.divid;
        var header_row = $scope.dynamic_table.header_row;
        if (!header_row) {
            header_row = false;
        }
        var header_row_color = $scope.dynamic_table.header_row_color;
        if (!header_row_color) {
            header_row_color = "";
        }
        var header_font_color = $scope.dynamic_table.header_font_color;
        if (!header_font_color) {
            header_font_color = "";
        }
        var header_font_weight = $scope.dynamic_table.header_font_weight;
        if (!header_font_weight) {
            header_font_weight = "";
        }
        var footer_row = $scope.dynamic_table.footer_row;
        if (!footer_row) {
            footer_row = false;
        }
        var footer_row_color = $scope.dynamic_table.footer_row_color;
        if (!footer_row_color) {
            footer_row_color = "";
        }
        var footer_font_color = $scope.dynamic_table.footer_font_color;
        if (!footer_font_color) {
            footer_font_color = "";
        }
        var footer_font_weight = $scope.dynamic_table.footer_font_weight;
        if (!footer_font_weight) {
            footer_font_weight = "";
        }
        var font_color = $scope.dynamic_table.font_color;
        if (!font_color) {
            font_color = "";
        }
        var font_weight = $scope.dynamic_table.font_weight;
        if (!font_weight) {
            font_weight = "";
        }
        var banded_row = $scope.dynamic_table.banded_row;
        if (!banded_row) {
            banded_row = false;
        }
        var row_color = $scope.dynamic_table.row_color;
        if (!row_color) {
            row_color = "";
        }
        var banded_odd_row_color = $scope.dynamic_table.banded_odd_row_color;
        if (!banded_odd_row_color) {
            banded_odd_row_color = "";
        }
        var banded_even_row_color = $scope.dynamic_table.banded_even_row_color;
        if (!banded_even_row_color) {
            banded_even_row_color = "";
        }
        $scope.isTableRecord = false;
        DashboardsFactory.insert_update_Dashboard_Dynamic_Table_Style(ActionType, Layout_ID, DivID,
            header_row, header_row_color, header_font_color, header_font_weight,
            footer_row, footer_row_color, footer_font_color, footer_font_weight,
            banded_row, banded_odd_row_color, banded_even_row_color,
            row_color, font_color, font_weight).then(function mySuccess(response) {
                $scope.isTableRecord = true;
                var obj = $.parseJSON(response.ActionResult.result[0]);
                if (ActionType == "Get") {
                    // Defensive fallback to empty object if server returns nothing
                    var data = (obj && obj[0]) ? obj[0] : {};
                    data.divid = DivID;
                    $scope.dynamic_table = data;
                }

            })
    }
});

app.factory('DashboardsFactory', function ($http, $timeout, $q) {
    return {

        insert_update_Dashboard: function (ActionType, Dashboard_ID, Dashboard_Name,
            User_FeedChannel_ID, Entity_FeedChannel_ID, Is_Active, Layout_ID) {
            var deferred = $q.defer();

            var dataValue = JSON.stringify({
                'ActionType': ActionType, 'Dashboard_ID': Dashboard_ID, 'Dashboard_Name': Dashboard_Name, 'User_FeedChannel_ID': User_FeedChannel_ID,
                'Entity_FeedChannel_ID': Entity_FeedChannel_ID, 'Is_Active': Is_Active, 'Layout_ID': Layout_ID
            });
            $http({ method: 'POST', url: '/Dashboards/insert_update_Dashboard', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        insert_update_Dashboard_Layout: function (ActionType, Layout_ID, Layout_Name, DesktopHTML, MobileHTML, LoginFeedChannelID, EntityFeedChannelID, Dashboard_ID, InputPlacement) {
            var deferred = $q.defer();

            var dataValue = JSON.stringify({
                'ActionType': ActionType, 'Layout_ID': Layout_ID, 'Layout_Name': Layout_Name, 'DesktopHTML': DesktopHTML,
                'MobileHTML': MobileHTML, 'LoginFeedChannelID': LoginFeedChannelID, 'EntityFeedChannelID': EntityFeedChannelID, 'Dashboard_ID': Dashboard_ID, 'InputPlacement': InputPlacement
            });
            $http({ method: 'POST', url: '/Dashboards/insert_update_Dashboard_Layout', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        insert_update_Layout_Parameters: function (ActionType, Layout_ID, DivID,
            Parameter_Name, Parameter_ID, Parameter_Type, Option_String,
            Procedure_Name_For_Dynamic_Options, Parameter_String, Default_Value, Dashboard_ID, Generated_HTML) {
            debugger;
            var deferred = $q.defer();

            var dataValue = JSON.stringify({
                'ActionType': ActionType, 'Layout_ID': Layout_ID, 'DivID': DivID,
                'Parameter_Name': Parameter_Name, 'Parameter_ID': Parameter_ID, 'Parameter_Type': Parameter_Type, 'Option_String': Option_String,
                'Procedure_Name_For_Dynamic_Options': Procedure_Name_For_Dynamic_Options, 'Parameter_String': Parameter_String, 'Default_Value': Default_Value, 'Dashboard_ID': Dashboard_ID, 'Generated_HTML': Generated_HTML
            });
            $http({ method: 'POST', url: '/Dashboards/insert_update_Layout_Parameters', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        insert_update_Parameter_Types: function (ActionType, Parameter_Type_ID, Parameter_Type) {
            var deferred = $q.defer();

            var dataValue = JSON.stringify({
                'ActionType': ActionType, 'Parameter_Type_ID': Parameter_Type_ID, 'Parameter_Type': Parameter_Type
            });
            $http({ method: 'POST', url: '/Dashboards/insert_update_Parameter_Types', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        insert_update_Layout_Elements: function (ActionType, Layout_ID, DivID, Graph_Type_ID, Graph_Properties_Json, ProcedureName, Parameter_String,
            Category_Field_Name, Calling_Type, Dashboard_ID, GraphTitle, DisplayGraphName, axis_name, download_button_enable, kpi_graph_icon_image, kpi_display_font_size, kpi_graph_style_type, kpi_graph_titles, input_parameters_collected_at) {
            var deferred = $q.defer();

            var dataValue = JSON.stringify({
                'ActionType': ActionType, 'Layout_ID': Layout_ID, 'DivID': DivID, 'Graph_Type_ID': Graph_Type_ID, 'Graph_Properties_Json': Graph_Properties_Json,
                'ProcedureName': ProcedureName, 'Parameter_String': Parameter_String, 'Category_Field_Name': Category_Field_Name, 'Calling_Type': Calling_Type,
                'Dashboard_ID': Dashboard_ID, 'GraphTitle': GraphTitle, 'DisplayGraphName': DisplayGraphName, 'axis_name': axis_name, 'download_button_enable': download_button_enable, 'kpi_graph_icon_image': kpi_graph_icon_image, 'kpi_display_font_size': kpi_display_font_size, 'kpi_graph_style_type': kpi_graph_style_type, 'kpi_graph_titles': kpi_graph_titles,'input_parameters_collected_at':input_parameters_collected_at
            });
            $http({ method: 'POST', url: '/Dashboards/insert_update_Layout_Elements', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },

        insert_update_Layout_Element_Columns: function (ActionType, Layout_ID, DivID, Column_Name, Bar_Color, Bar_Title, Text_Field, Dashboard_ID, Column_Style) {
            var deferred = $q.defer();

            var dataValue = JSON.stringify({
                'ActionType': ActionType, 'Layout_ID': Layout_ID, 'DivID': DivID, 'Column_Name': Column_Name, 'Bar_Color': Bar_Color,
                'Bar_Title': Bar_Title, 'Text_Field': Text_Field, 'Dashboard_ID': Dashboard_ID, 'Column_Style': Column_Style
            });
            $http({ method: 'POST', url: '/Dashboards/insert_update_Layout_Element_Columns', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },

        insert_update_Graph_Type: function (ActionType, Graph_Type_ID, Graph_Type) {
            var deferred = $q.defer();

            var dataValue = JSON.stringify({
                'ActionType': ActionType, 'Graph_Type_ID': Graph_Type_ID, 'Graph_Type': Graph_Type
            });
            $http({ method: 'POST', url: '/Dashboards/insert_update_Graph_Type', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        insert_update_Layout_Events: function (ActionType, Calling_Layout_ID, DivID, Called_Layout_ID, Column_Name, Dashboard_ID) {
            var deferred = $q.defer();

            var dataValue = JSON.stringify({
                ActionType: ActionType, Calling_Layout_ID: Calling_Layout_ID, DivID: DivID, Called_Layout_ID: Called_Layout_ID, Column_Name: Column_Name, Dashboard_ID: Dashboard_ID
            });
            $http({ method: 'POST', url: '/Dashboards/insert_update_Layout_Events', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        insert_update_Dashboard_Dynamic_Table_Style: function (ActionType, Layout_ID, DivID,
            Header_Row, Header_Row_Color, Header_Font_Color, Header_Font_Weight,
            Footer_Row, Footer_Row_Color, Footer_Font_Color, Footer_Font_Weight,
            Banded_Row, Banded_Odd_Row_Color, Banded_Even_Row_Color,
            Row_Color, Font_Color, Font_Weight) {
            var deferred = $q.defer();

            var dataValue = JSON.stringify({
                ActionType: ActionType, Layout_ID: Layout_ID, DivID: DivID,
                Header_Row: Header_Row, Header_Row_Color: Header_Row_Color, Header_Font_Color: Header_Font_Color, Header_Font_Weight: Header_Font_Weight,
                Footer_Row: Footer_Row, Footer_Row_Color: Footer_Row_Color, Footer_Font_Color: Footer_Font_Color, Footer_Font_Weight: Footer_Font_Weight,
                Banded_Row: Banded_Row, Banded_Odd_Row_Color: Banded_Odd_Row_Color, Banded_Even_Row_Color: Banded_Even_Row_Color,
                Row_Color: Row_Color, Font_Color: Font_Color, Font_Weight: Font_Weight
            });
            $http({ method: 'POST', url: '/Dashboards/insert_update_Dashboard_Dynamic_Table_Style', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },

        insert_update_Dashboard_Dynamic_Graph_Style: function (ActionType, Layout_ID, DivID,
            Background_Color, Font_Color, Font_Family, Title_Font_Size,
            Axis_Label_Color, Axis_Label_Font_Size, Legend_Position, Border_Color, Border_Width) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                ActionType, Layout_ID, DivID,
                Background_Color, Font_Color, Font_Family, Title_Font_Size,
                Axis_Label_Color, Axis_Label_Font_Size, Legend_Position, Border_Color, Border_Width
            });
            $http({
                method: 'POST',
                url: '/Dashboards/insert_update_Dashboard_Dynamic_Graph_Style',
                data: dataValue,
                async: true
            }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },

        saveLayoutFilterData: function (EntityFeedChannelID, LoginFeedChannelID, Layout_ID, Dashboard_ID, DivID, Parameter_ID, value, ActionType) {
            var deferred = $q.defer();

            var dataValue = JSON.stringify({
                'EntityFeedChannelID': EntityFeedChannelID, 'LoginFeedChannelID': LoginFeedChannelID, 'Layout_ID': Layout_ID, 'Dashboard_ID': Dashboard_ID, 'DivID': DivID, 'Parameter_ID': Parameter_ID, 'value': value, 'ActionType': ActionType
            });
            $http({ method: 'POST', url: '/Dashboards/insert_update_Layout_Parameters_Filter_Data', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },

        // Add these new functions inside the return block of your DashboardsFactory
        // ... existing factory functions ...

        getLayoutParameters: function (ActionType, Layout_ID, Dashboard_ID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'ActionType': ActionType, 'Layout_ID': Layout_ID, 'Dashboard_ID': Dashboard_ID });
            $http({ method: 'POST', url: '/Dashboards/insert_update_Layout_Parameters', data: dataValue }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },

        getLayoutElements: function (ActionType, Layout_ID, Dashboard_ID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'ActionType': ActionType, 'Layout_ID': Layout_ID, 'Dashboard_ID': Dashboard_ID });
            $http({ method: 'POST', url: '/Dashboards/insert_update_Layout_Elements', data: dataValue }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },

        getLayoutElementColumns: function (ActionType, Layout_ID, Dashboard_ID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'ActionType': ActionType, 'Layout_ID': Layout_ID, 'Dashboard_ID': Dashboard_ID });
            $http({ method: 'POST', url: '/Dashboards/insert_update_Layout_Element_Columns', data: dataValue }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        deleteLayoutParameter: function (layoutId, parameterId, dashboardId) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                ActionType: 'Delete',
                Layout_ID: layoutId,
                Parameter_ID: parameterId,
                Dashboard_ID: dashboardId
            });
            // We use the same server endpoint, just with ActionType 'Delete'
            $http({ method: 'POST', url: '/Dashboards/insert_update_Layout_Parameters', data: dataValue })
                .success(deferred.resolve)
                .error(deferred.reject);
            return deferred.promise;
        },

        insert_update_Layout_Buttons: function (ActionType, Layout_ID, DivID, ButtonType, ButtonNameList, ButtonDisplayColor, ButtonLocation) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                ActionType: ActionType, Layout_ID: Layout_ID, DivID: DivID,
                ButtonType: ButtonType, ButtonNameList: ButtonNameList,
                ButtonDisplayColor: ButtonDisplayColor, ButtonLocation: ButtonLocation
            });
            $http({ method: 'POST', url: '/Dashboards/insert_update_Layout_Buttons', data: dataValue })
                .success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },


    }
})