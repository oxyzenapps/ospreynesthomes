var taskboardGlobal, feedchannelid, loginfeedchannelid, currentTaskfolderid, currentTempId, currentTempIdDefault = null, currentTaskfolderListid = 0, currentTaskfolderTaskid = null, grpvcdnpath = "https://cdn.grapevine.work/grapevine.work", appurl = "http://localhost:58980", currentSortOption = 0, currentParentTaskCardID = 0, dsk, mob, CurrentDateScaleGnatt = 2, LastUsedEntityFeedChannelID; // https://grapevine.work
var actstsRefres = false;
function folderUpdPrfrs_obj(LastUsedFolderID) {
    if (LastUsedFolderID == undefined) {
        LastUsedFolderID = currentTaskfolderid
    }
    var x = {
        FeedByID: null,
        LastUsedMediaButtonID: 0,
        LastUsedActivityButtonID: 0,
        LastUsedListingButtonID: 0,
        LastUsedListingCategoryID: 0,
        LastUsedListingTopicID: 0,
        LastUsedVisibilityID: 0,
        UpdateAudio: 0,
        AudioStatus: 0,
        LastUsedFolderID: LastUsedFolderID
    }
    return x
}
function taskBoardFolderpath(url) {
    var x = url.replace(grpvcdnpath, "");
    return x;
}

function UserEntity() {
    $(".USerEntityPic").attr("src", $("#user_image").val())
    $(".USerEntityName").text($("#user_name").val())

}
function folderpreferenceupdated(updatstatus) {
    if (updatstatus == true) {
        ResponseTaskBoardFolderDetails("get", currentTaskfolderid);
        taskboardGlobal = null;
        CopyFLTemplate()
        AndroidNotification({ ToFeedChannelID: feedchannelid, msg: $("#taskfoldername").val() + " folder Created" })
        $("#createFolder").modal("close")
        donetoast("Your Folder is Created")
  } else if (updatstatus == false) {
        setTimeout(function () { errortoast("Unexpected error  (78978)") })
    }
}
function CopyFLTemplate() {
    setTimeout(function () {
        statustoast("we are setting your  template")
        if (usefltempid != undefined) {

            taskboardfolderActionAG(taskfolderfieldobj("Copy from Template", currentTaskfolderid, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, usefltempid), "CopyFLTemplateRet");

        }
    }, 10);
}
function CopyFLTemplateRet(updatstatus) {
    usefltempid = undefined;
    if (updatstatus == true) {
        setTimeout(function () { donetoast("Your template is set  with created folder") }, 10);
    } else if (updatstatus == false) {
        setTimeout(function () { errortoast("Unexpected error  (09732)") })
    }
}

function TbObjs(obj) {
    let i;
    if (notblank(loginfeedchannelid) == true && notblank(feedchannelid) == true) {
          i =  {
            url: (obj.url == undefined)?"/workplace/TaskboardAction":'',
            LoginFeedChannelID: (obj.LoginFeedChannelID == undefined) ? loginfeedchannelid : obj.LoginFeedChannelID,
            FeedChannelID: (obj.FeedChannelID == undefined) ? feedchannelid : obj.FeedChannelID,
                 }

        Object.assign(i, obj);
    }
    return i;
}


app.run(function ($window, $rootScope) {
    $rootScope.online = navigator.onLine;
    $window.addEventListener("offline", function () {
        $rootScope.$apply(function () {
            $("body").addClass("filter_grysc");
            setTimeout(function () { statustoast('Your Lost Internet Connection', '<i class="material-icons mt2 blue-text">network_check</i>', "2000") }, 100)

        });
    }, false);
    $window.addEventListener("online", function () {
        $rootScope.$apply(function () {
            $("body").removeClass("filter_grysc")
            setTimeout(function () { statustoast('You back  to  online', '<i class="material-icons mt2 blue-text green-text">wifi</i>', "2000") }, 100)
        });
    }, false);
});


app.directive("bottomsheetheader", function () {
    return {
        compile: function (element, attr) {
            var searchBar = '';
            var searchhtml = '<div class="padding5px"><div class="searchbar flex_dir_unset brds30px    padding5pxtb  border_none grey lighten-3">' +
                '<input type="text" placeholder="Search.." ng-model="' + attr.searchngmodal + '" required>' +
                '<a href="#!" class="box20px mw20px showonvalid  circle waves-effect ml5px c_nat_black" ng-click="' + attr.searchclearngclick + '"><i class="material-icons  box20px point-flex f15px point-flex">close</i></a>' +
                '<a href="#!" class="box35px mw35px invalid_disable wh100 circle waves-effect point-flex blue-text ml5px"><i class="material-icons">search</i></a>' +
                '</div></div>'

            if (attr.searchngmodal != undefined) {
                searchBar = searchhtml
            }
            element.html('<div class="stickytop mb5px grey lighten-5"><div class="d-flex alignv mb5px mw30px borderbottom1pxed padding10px ">' +
                '<a href = "#!" class= "box30px shadow_softele  mw35px brds5px waves-effect white point-flex modal-close-is mr5px"zms><i class="material-icons">close</i></a>' +
                '<div class="fg1 ml10px f20px text_ellipse1lines bold_ex ">' + attr.headername + '</div>' +
                '</div>' + searchBar + '</div >');

        }
    }
});

app.directive("myoption", function ($compile) {
    return {
        compile: function (ele, attr) {

            return {
                pre: function (scope, ele, attr) {
                    var checkedunchecked, ngchange, onchange, ngmodel, ngclick = " ", myclasses = " ";
                    if (attr.checked != undefined) {
                        checkedunchecked = 'checked'
                    }

                    if (attr.myngchange != undefined) {
                        ngchange = 'ng-change="' + attr.myngchange + '"'
                    }
                    if (attr.myngmodel != undefined) {
                        ngmodel = 'ng-model="' + attr.myngmodel + '"'
                    }
                    if (attr.myonchange != undefined) {
                        onchange = "onchange='" + attr.myonchange + "'"
                    }
                    if (attr.mychangeon != undefined) {
                        onchange = 'changeon="' + attr.mychangeon + '"'
                    }
                    if (attr.ngClick != undefined || attr.myngclick != undefined) {
                        var x;
                        if (attr.myngclick != undefined) {
                            x = attr.myngclick
                        } else {
                            x = attr.ngClick
                        }
                        ngclick = 'ng-click="' + x + '"'
                    } else if (attr.myonclick != undefined) {
                        ngclick = "onclick='" + attr.myonclick + "'";
                    }
                    if (attr.myclass != undefined) {
                        myclasses = attr.myclass
                    }
                    var html = '<div class="paddinglr5px"><div class="cr_toggle relative mb10px padding5px overflow_hidden brds5px  d-flex alignv">' +
                        '<input  type = "' + attr.mytype + '" name="' + attr.myname + '"  value="' + attr.myvalue + '"' + checkedunchecked + ' class= "cr_input ' + myclasses + ' "' + ngclick + onchange + " " + ngchange + " " + attr.myattr + " " + ngmodel + '>' +
                        '<div class="cr_active wh100 absolute blue topleft0px lighten-3 zindex_minus">' +
                        '<i class="fa fa-check scalezero_ani  right-align just_fend blue-text flex_end absolute topright0px d-flex alignv fa-5x wh100 right-align" aria-hidden="true"></i>' +
                        '</div>' +
                        '<div class="d-flex w100 text_ellipse1lines z-depth-1 bold4  borderbottom1pxed alignv padding10px5px bg_tran_white">' + attr.mytext + '</div> </div ></div>'
                    html = html.replace(/<--/g, "{{")
                    html = html.replace(/-->/g, "}}")
                    ele.html(html)
                    $compile(ele.contents())(scope);
                }
            }
        }
    };
});
app.directive("modalbottomselect", function ($compile) {
    return {
        compile: function (ele, attr) {
            var optype, closemodal, footercontainer, myonchangeattr, myonchangeattr, myclasses = "";
            if (attr.headername == undefined) {
                attr.headername = ""
            }
            if (attr.optiontype != undefined) {
                optype = attr.optiontype
                closemodal = ''
            } else {
                optype = 'radio'
                closemodal = 'modal-close-is'
            }
            if (attr.optiontext != undefined) {
                var a = attr.optiontext.replace(/AGBL/g, "{{")
                var b = a.replace(/AGBR/g, "}}")
                var optext = b
            }
            if (attr.optionval != undefined) {
                var a = attr.optionval.replace(/AGBL/g, "{{")
                var b = a.replace(/AGBR/g, "}}")
                var opval = b
            }
            if (attr.footercontent != undefined) {
                footercontainer = attr.footercontent;
            } else {
                footercontainer = ""
            }
            if (attr.myonchange != undefined) {
                myonchangeattr = 'myonchange = "' + attr.myonchange + '"'
            }
            else if (attr.myngchange != undefined) {
                myonchangeattr = 'myngchange = "' + attr.myngchange + '"'
            }
            else {
                myonchangeattr = " ";
            }
            if (attr.myngclick != undefined) {
                myngClickoattr = 'myngclick= "' + attr.myngclick + '"'
                // myngClickoattr = " ";
            } else if (attr.myonclick != undefined) {
                myngClickoattr = 'myonclick= "' + attr.myonclick + '"'
            }
            else {
                myngClickoattr = " ";
            }
            if (attr.myclass != undefined) {
                myclasses = attr.myclass
            }
            return {
                pre: function (scope, ele, attr) {


                    ele.html(' <div class="modal bottom-sheet brds15pxlrt mxhight90" id="' + attr.modalid + '">' +
                        '<bottomsheetheader searchclearngclick = "optionfilter=null" searchngmodal = "optionfilter" headername = "' + attr.headername + '" ></bottomsheetheader>' +
                        '<div myclass="' + closemodal + myclasses + '"  myoption myname="' + attr.modalid + '" ' + myonchangeattr + myngClickoattr + ' mytype="' + optype + '" myvalue="' + opval + '" mytext="' + optext + '" ng-repeat="op in ' + attr.optionrepeat + ' |  filter:optionfilter" ng-if="' + attr.optionngif + '"></div>' +
                        footercontainer);

                    $compile(ele.contents())(scope);
                }
            }
        }
    };
});
var FLtempoption = ' <li class="mh_inherit"><a href="#AddEditFLTemplateName" class="modal-trigger black-text padding10px"ng-if="FLTemplate.taskfolderid == undefined"><i class="fa-file-o fa grey-text   f20px  text-darken-1 relative"><i class="material-icons absolute topright0px f15px white  ml5pxminus">add</i></i>  Save as Template</a></li>' +
    ' <li class="mh_inherit"><a href="#AddEditFLTemplateName" class="modal-trigger black-text padding10px"ng-if="FLTemplate.taskfolderid == folderdetails.taskfolderid &&  FLTemplate.tasklistid == 0"><i class="fa-file-o fa grey-text   f20px  text-darken-1 relative"><i class="material-icons absolute topright0px f15px white  ml5pxminus">edit</i></i>  Rename Template</a></li>' +
    ' <li class="mh_inherit"><a onclick="ConfirmDeleteFLTemplate()" href="#!" class="black-text padding10px" ng-if="FLTemplate.taskfolderid == folderdetails.taskfolderid &&  FLTemplate.tasklistid == 0"><i class="fa-file-o fa grey-text   f20px  text-darken-1 relative"><i class="material-icons absolute topright0px f15px white  ml5pxminus">delete</i></i>  Delete  Template</a></li>'
app.directive("taskboardfolderoption", function () {
    return {
        compile: function (ele, attr) {
            var folderidno = attr.myid.replace("folderdot-id", "");
            var listfromtemp = "'CopyListFLTemp'"
            ele.html(' <ul class="dropdown-content wfc" optionlistid="' + folderidno + '" id="' + attr.myid + '">' +
                ' <li class= "mh_inherit grey-text text-darken-2 grey lighten-4 d-flex alignv padding5px f20px" >' +
                ' <a href="#!" class="fc_inherit box30px mw30px       fz_inherit circle waves-effect point-flex material-icons">attach_file </a>' +
                ' <a href="#!" class="fc_inherit box30px mw30px mauto fz_inherit circle waves-effect point-flex material-icons">edit</a>' +
                ' <a href="#!" class="fc_inherit box30px mw30px mauto fz_inherit circle waves-effect point-flex material-icons">archive</a>' +
                ' <a href="#select_foldername_task" class="modal-trigger red-text   box30px mw30px        fz_inherit circle waves-effect point-flex material-icons" ng-click="taskboardfolderdetails(' + "'get'" + ',0)">delete</a>' +
                '  </li >' +
                '<li class="mh_inherit"><a href="#createFolder" class="black-text modal-trigger padding10px"><i class="material-icons grey-text f20px   text-darken-1">add</i> New Folder</a></li>' +
                ' <li class="mh_inherit"><a href="#createFolderlist" class="modal-trigger black-text  padding10px"><i class="material-icons grey-text   f20px  text-darken-1 relative"> list_alt<i class="material-icons absolute bottomright0px f10px white mb2px ml5pxminus">add</i></i> New List</a></li>' +
                ' <li class="mh_inherit"><a href="#FLTemplateList" class="black-text padding10px modal-trigger" ng-click="FLselctionFun = ' + listfromtemp + '"><i class="fa fa-magic grey-text f20px  text-darken-1"></i> List From Templates</a></li>' +
                ' <li class="mh_inherit"><a href="#!" class="black-text padding10px d-flex alignv"><i class="  grey-text box20px border1pxinherit brds5px point-flex f20px  text-darken-1 relative"><i class="material-icons  f15px ">stop</i></i>  Edit folder  Statuses</a></li>' +
                ' <li class="mh_inherit"><a href="#!" class="black-text padding10px"><i class="fa-file-o fa grey-text   f20px  text-darken-1 relative"><i class="material-icons absolute topright0px f15px white  ml5pxminus">edit</i></i>  Custom fields</a></li>' +
                ' <li class="mh_inherit"><a href="#!" class="black-text padding10px"><i class="fa fa-file-o grey-text   f20px  text-darken-1 relative"><i class="material-icons absolute bottomright0px f10px white mb2px ml5pxminus">east</i></i> Move</a></li>' +
                ' <li class="mh_inherit"><a href="#!" class="black-text padding10px"><i class="fa fa-files-o grey-text f20px  text-darken-1"></i> Copy </a></li>' +
                ' <li class="mh_inherit"><a href="#!" class="black-text padding10px"><i class="material-icons grey-text f20px  text-darken-1">sort_by_alpha</i> Reorder Lists A-Z</a></li>' +
                FLtempoption +
                '<li class="mh_inherit"><a href="#!" class="black-text    padding10px" clickon="FolderReportPrintDataAG({FeedChannelid:' + attr.folderfeedid + ',TaskFolderID:' + folderidno + ',fname:' + String("'" + attr.foldername+"'")+'})"><i class="material-icons grey-text f20px  text-darken-1">print</i> Print</a></li>' +
                '<li class="mh_inherit padding5px"><a href="#!" class="black-text grey brds20px lighten-4 padding10px" clickon="TBshare({casetype:' + String("'sharefolder'") + ',name:' + String("'Foldername'") + ',id:12})"><i class="material-icons grey-text f20px  text-darken-1">share</i> Shareing &amp; Permission</a></li>' +
                '</ul > ');
        }
    };
});
app.directive("taskboardlistoption", function ($compile) {
    return {
        compile: function (ele, attr) {
            return {
                pre: function (scope, ele, attr) {
                    var  listobj = attr.listobj

                    var listidno = attr.myid.replace("listdot-id", "");
                    ele.html('<ul   class="dropdown-content fixed-im wfc" optionlistid="' + listidno + '" id="' + attr.myid + '">' +
                '<li class= "mh_inherit grey-text text-darken-2 grey lighten-4 d-flex alignv padding5px f20px" >' +
                '<a href="#!" class="fc_inherit box30px mw30px       fz_inherit circle waves-effect point-flex material-icons">attach_file </a>' +
                '<a href="#createFolderlist" class="modal-trigger fc_inherit box30px mw30px mauto fz_inherit circle waves-effect point-flex material-icons">edit</a>' +
                '<a href="#!" class="fc_inherit box30px mw30px mauto fz_inherit circle waves-effect point-flex material-icons">mail</a>' +
                '<a href="#!" class="fc_inherit box30px mw30px mauto fz_inherit circle waves-effect point-flex material-icons">archive</a>' +
                        '<a href="#!" ng-click="TbListDel({TaskFolderID:' + listobj + '.taskfolderid,TaskListID:' + listobj + '.tasklistid, ListName:' + listobj +'.listname})" class="red-text   box30px mw30px        fz_inherit circle waves-effect point-flex material-icons">delete</a>' +
                ' </li >' +
                '<li class="mh_inherit"><a href="#!" class="black-text padding10px"><i class="material-icons grey-text f20px   text-darken-1">info</i>List Info</a></li>' +
                '<li class="mh_inherit"><a href="#!" class="black-text padding10px"><i class="material-icons grey-text f20px   text-darken-1">library_add_check</i> Unselect All</a></li>' +
                '<li class="mh_inherit"><a href="#createFolderlist" class="modal-trigger black-text padding10px"><i class="material-icons grey-text f20px   text-darken-1">add</i> New List</a></li>' +
                '<li class="mh_inherit"><a href="#createNewTasks" class="modal-trigger black-text padding10px"><i class="material-icons grey-text f20px   text-darken-1">add_task</i> New Task</a></li>' +
                '<li class="mh_inherit"><a href="#!" class="black-text padding10px"><i class="fa fa-magic grey-text f20px  text-darken-1"></i> List From Templates</a></li>' +
                '<li class="mh_inherit"><a href="#!" class="black-text padding10px d-flex alignv"><i class="  grey-text box20px border1pxinherit brds5px point-flex f20px  text-darken-1 relative"><i class="material-icons  f15px ">stop</i></i>  Edit folder  Statuses</a></li>' +
                '<li class="mh_inherit"><a href="#!" class="black-text padding10px"><i class="fa-file-o fa grey-text   f20px  text-darken-1 relative"><i class="material-icons absolute topright0px f15px white  ml5pxminus">edit</i></i>  Custom fields</a></li>' +
                '<li class="mh_inherit"><a href="#!" class="black-text padding10px"><i class="fa fa-file-o grey-text   f20px  text-darken-1 relative"><i class="material-icons absolute bottomright0px f10px white mb2px ml5pxminus">east</i></i> Move</a></li>' +
                '<li class="mh_inherit"><a href="#!" class="black-text padding10px"><i class="fa fa-files-o grey-text f20px  text-darken-1"></i> Copy </a></li>' +
                //  FLtempoption +
                '<li class="mh_inherit"><a href="#!" class="black-text padding10px"><i class="material-icons grey-text f20px  text-darken-1">settings_suggest</i> Automations</a></li>' +
                '<li class="mh_inherit"><a href="#!" class="black-text padding10px"><i class="material-icons grey-text f20px  text-darken-1">star_outline</i> Add to Favorite</a></li>' +
                //'<li class="mh_inherit"><a href="#!" class="black-text    padding10px" clickon="ListReportPrintDataAG({FeedChannelid:' + attr.listfeedid + ',TaskListID:' + listidno + '})"><i class="material-icons grey-text f20px  text-darken-1">print</i> Print</a></li>' +
                '</ul> ');
            $compile(ele.contents())(scope);
                }

              }
                }
    };
});

app.directive("taskboardtaskoption", function () {
    return {
        compile: function (ele, attr) {
            var Taskidno = attr.myid.replace("taskdot-id", "");
            var TaskfeedID = attr.feedid;

            ele.html('<ul class="dropdown-content fixed-im  wfc" optiontaskid="' + Taskidno + '" id="' + attr.myid + '">' +
                '<li dfghfd="' + TaskfeedID + '" class= "mh_inherit grey-text text-darken-2 grey lighten-4 d-flex alignv padding5px f20px" >' +
                '<a href="#!" class="fc_inherit box30px mw30px       fz_inherit circle waves-effect point-flex material-icons">open_in_new </a>' +
                '<a href="#!" class="fc_inherit box30px mw30px       fz_inherit circle waves-effect point-flex"><div class="  grey-text box20px mzero mw20px borderbottom1pxinherit brds5px point-flex f20px  text-darken-2 relative"><i class="material-icons  f15px ">south_east</i></div> </a>' +
                '<a href="#!" class="fc_inherit box30px mw30px       fz_inherit circle waves-effect point-flex material-icons">attach_file </a>' +
                '<a href="#!" class="fc_inherit box30px mw30px mauto fz_inherit circle waves-effect point-flex material-icons">edit</a>' +
                '<a href="#!" class="fc_inherit box30px mw30px mauto fz_inherit circle waves-effect point-flex material-icons">mail</a>' +
                '<a href="#!" class="fc_inherit box30px mw30px mauto fz_inherit circle waves-effect point-flex material-icons">archive</a>' +
                '<a href="#!" class="red-text   box30px mw30px        fz_inherit circle waves-effect point-flex material-icons" clickon="DeleteTask(' + Taskidno + ')">delete</a>' +
                ' </li >' +
                '<li class="mh_inherit"><a href="#!" class="black-text padding10px"><i class="  grey-text box20px border1pxinherit brds5px point-flex f20px  text-darken-1 relative"><i class="material-icons  f15px ">subdirectory_arrow_right</i></i>Convert to Subtask</a></li>' +
                '<li class="mh_inherit"><a href="#taskDependences" class="modal-trigger black-text padding10px"  clickon="SelfTaskDependencies(' + Taskidno + ')"><i class="fa fa-tasks grey-text f20px   text-darken-1"></i> Dependences</a></li>' +
                '<li class="mh_inherit"><a href="#!" class="black-text padding10px"><i class="material-icons grey-text f20px   text-darken-1">add</i> New Task</a></li>' +
                '<li class="mh_inherit"><a href="#!" class="black-text padding10px"><i class="fa fa-file-o grey-text   f20px  text-darken-1 relative"><i class="material-icons absolute bottomright0px f10px white mb2px ml5pxminus">east</i></i>  Add to List</a></li>' +
                '<li class="mh_inherit"><a href="#!" class="black-text padding10px MoveTaskToOtherList"><i class="fa fa-file-o grey-text   f20px  text-darken-1 relative MoveTaskToOtherList"><i class="material-icons absolute bottomright0px f10px white mb2px ml5pxminus">east</i></i> Move</a></li>' +
                '<li class="mh_inherit"><a href="#!" class="black-text padding10px CopyTaskToList"><i class="fa fa-files-o grey-text f20px  text-darken-1"></i> Duplicates </a></li>' +
                '<li class="mh_inherit"><a href="#!" class="black-text padding10px"><i class="fa-file-o fa grey-text   f20px  text-darken-1 relative"><i class="material-icons absolute topright0px f15px white  ml5pxminus">crop_portrait</i></i>  Merge</a></li>' +
                '<li class="mh_inherit"><a href="#!" class="black-text padding10px"><i class="material-icons grey-text f20px  text-darken-1">archive</i> Archive</a></li>' +
                '<li class="mh_inherit"  ng-if="GetFilterValue(AlltaskAssignFriends,' + "'feedchannelid'" + ',' + TaskfeedID + ').taskcardid  == ' + Taskidno +'"><a href="#!" class="black-text padding10px"><i class="material-icons grey-text f20px  text-darken-1">arrow_circle_up</i> Add to LineUp  </a></li>' +     
                '<li class="mh_inherit"><a href="#TaskPrioritySelection" class="modal-trigger black-text padding10px" clickon="GetTaskPriority({taskname:' + String("'"+ attr.taskname+"'") + ',TaskCardID:' + Taskidno + ',TaskListID:' + attr.listid+'})"><i class="material-icons grey-text f20px  text-darken-1  fa fa-rotate-180">low_priority</i> Set Priority </a></li>' +     
                //'<li class="mh_inherit padding5px"><a href="#!" class="black-text    padding10px" clickon="TaskReportPrintDataAG({FeedChannelid:' + TaskfeedID + ',TaskCardID:' + Taskidno+'})"><i class="material-icons grey-text f20px  text-darken-1">print</i> Print</a></li>' +
                '<li class="mh_inherit padding5px"><a href="#!" class="black-text grey brds20px lighten-4 padding10px" clickon="TBshare({casetype:' + String("'sharetask'") + ',name:' + String("'" + attr.taskname + "'") + ',id:12})"><i class="material-icons grey-text f20px  text-darken-1">share</i> Shareing &amp; Permission</a></li>' +
                '</ul>');
                $compile(ele.contents())(scope); //xxxxxxxxxxxxxxxxxx
        }
    };
});

app.directive("statustype", function () {
    return {
        compile: function (ele, attr) {
            ele.html('<div class="f13px bold4 grey-text grey lighten-4 d-flex alignv padding5px brds5px text-darken-4  bold4 mb5px">' +
                '<i class="material-icons f15px mr10px" style="color:' + attr.typecolor + '">stop_circle</i> ' + attr.typename + '  </div >')

        }
    }
});
app.directive("taskcardDirective", function ($compile) {
    return {
        compile: function (ele, attr) {

            return {
                pre: function (scope, ele, attr) {
                    var taskcard, folderpathAddress, subdatacontent = " ";
                    if (attr.repeatin != undefined) {
                        taskcard = attr.repeatin
                        folderpathHtml = '<div class= "grey lighten-4 brds5px  f10px d-flex-inline white" >' +
                            '<div class="paddinglr5px  bold4  padding2pxtb whitespace_nowrap">  Workspace</div> /' +
                            '<div class="paddinglr5px fg bold4   padding2pxtb center-align whitespace_nowrap">Space</div> /' +
                            '<div class="paddinglr5px  bold4   padding2pxtb d-flex alignv "> <span class="text_ellipse1lines">{{' + taskcard + '.taskfoldername}}</span></div> /' +
                            '<div class="paddinglr5px  bold4   padding2pxtb d-flex alignv text_ellipse1lines"> <span class="text_ellipse1lines">{{' + taskcard + '.listname}}</span></div>' +
                           
                            '</div>'
                        tasksubdataActionHtml = '<div class="d-flex alignv padding5pxtb" ng-class="{hide:taskdateinfo}">' +
                            '<div class="fg1">' +
                            '<div class="brds5px overflow_hidden    border1pxinherit blue-text d-flex-inline alignv   relative">' +
                            '<input type="checkbox" parenttaskid="{{' + taskcard + '.taskcardid}}" onchange="GetAllTask(0)" ng-model="subtaskmoreinfo" class="waves-effect absolute-im wh100 pointer_all" />' +
                            '<i class="material-icons white f15px padding5px"> device_hub </i>' +
                            '<div class="d-flex alignv rightsideeffect" ng-if="subtaskmoreinfo">' +
                            '<span class="paddinglr5px brds5px f13px border1pxccc grey-text darken-2" ng-repeat="c in folderSubtasklistCountInfo" ng-if="c.columnid===folderlist.tasklistid">  {{ c.cnt }}</span>' +
                            '<a href="#createNewTasks" class="waves-effect modal-trigger z15  material-icons" textchangetarget="CreateNewTaskTitle" textchange="New Sub Task">add</a>' +
                            '</div>' +
                            '</div>' +
                            '</div>' +
                            '<a href="#attchdocuments" class="brds5px  waves-effect  border1pxinherit orange-text point-flex ml5px  paddinglr5px modal-trigger" ng-click="SeeMoreStorageFiles(' + taskcard + '.taskfeedchannelactivityid)"><i class="material-icons padding5pxtb f15px mr5px"> attach_file </i> Attach </a>' +
                            '<a href="#CheckList"  class="modal-trigger brds5px  waves-effect  border1pxinherit green-text point-flex  ml5px  paddinglr5px" clickon="GetCheckList({ActivityID:{{' + taskcard + '.taskfeedchannelactivityid }}, ChecklistID:0})"  ng-click="TemptaskactivityidUpdate(' + taskcard + '.taskfeedchannelactivityid)"><i class="material-icons padding5pxtb f15px mr5px"> checklist   </i>Check List</a>' +
                            '</div>'
                        tasksubtaskHtml = '<div class="bordertop_ccc upwardeffect" ng-if="subtaskmoreinfo">' +
                            '<div class="italic grey-text bold mtb5px">Subtasks</div>' +
                            '<div class="mx50vh overflow_auto">' +
                            '<div class="borderbottom1pxed " ng-repeat="suntaskinfo in foldertaskdetails" ng-if="suntaskinfo.parenttaskcardid === ' + taskcard + '.taskcardid" style="--strips-order:{{$index / 1000}};">' +
                            '<div taskcard-directive repeatin="suntaskinfo"></div>' +
                            '</div>' +
                            ' <a href="#createNewTasks" textchangetarget="CreateNewTaskTitle" textchange="New Sub Task" class="btn-small modal-trigger waves-effect waves-light point-flex alignv blue mtb10px"><i class="material-icons mr5px">add</i> Subtask</a>' +
                            '</div>' +
                            '</div></div>'



                        if (attr.folderpath == 'true') {
                            folderpathAddress = folderpathHtml
                        } else {
                            folderpathAddress = " "
                        }
                        if (attr.subdata == 'true') {
                            subdatacontent = tasksubdataActionHtml + tasksubtaskHtml
                        }
                        var taskdateinfoClass = "'z-depth-3  brds5px mb10px border1pxinherit scalezero_ani padding10px white'"
                        var dflexClass = "'d-flex'";
                        var cardinfoRecordtype = "'CardInfo'";
                        ele.html('<div class="relative paddinglr5px white "  style="border-left:2px solid {{' + taskcard + '.bgcolor}}"> <div class="absolute-im d-flex alignv padding2px"style="right:0px;top:0px"><canvas class=" grpv-icons vam grpv-triangle   light-green accent-4" height="10" width="10"  ng-if="' + taskcard + '.mycard == 1"></canvas><a href="#TaskPrioritySelection" class="modal-trigger waves-effect"  clickon="GetTaskPriority({taskname:' + String("'{{" + taskcard + ".taskcardname}}'") + ',TaskCardID:{{' + taskcard + '.taskcardid}},TaskListID:{{' + taskcard + '.tasklistid}}})"><i class="material-icons f10px" style="color:{{' + taskcard + '.prioritycolor}}">outlined_flag</i></a></div>' + folderpathAddress + '<div class= "d-flex alignv relative padding5pxtb" tasklfolderlistid = "{{' + taskcard + '.tasklistid}}" taskid = "{{' + taskcard + '.taskcardid}}" > ' +
                            '<a href = "#select_foldertaskStatus" class= "waves-effect modal-trigger fc_inherit   mr5px circle   bold4  d-flex-inline alignv material-icons vam" ng-repeat="sts in ActivityMyTemplatesStatusDetailsfn(' + taskcard + '.taskactivitystatustemplateid)" ng-if= "sts.taskactivitystatusid ===  ' + taskcard + '.taskactivitystatusid && sts.taskactivitystatustemplateid  ==' + taskcard + '.taskactivitystatustemplateid" clickon = "AddEditActivityStsTemp({{' + taskcard + '.taskactivitystatustemplateid ' + String(" +','+ ") + taskcard + '.feedchannelid ' + String(" +','+ ") + taskcard + '.taskfolderid ' + String(" +','+ ") + taskcard + '.tasklistid }})" style = "color:{{sts.taskactivitystatuscolorcode}}!important" >stop</a>' +
                            '<a href="#taskboardSingleTask" parenttaskid="0"  class="fg1 fc_inherit modal-trigger f15px bold text_ellipse1lines" clickon="GetAllTask({{' + taskcard + '.taskcardid}},undefined,' + cardinfoRecordtype + ')">{{ ' + taskcard + '.cardname }}</a>' +
                            '<div>' +
                            '<a href="#assignpeople_task" class="modal-trigger waves-effect   brds2px d-flex alignv" clickon="taskAssignedfrindsList({{folderdetails.taskfolderid}})">' +
                            '<div class="imgellupse sm">' +
                            '<img class="vam" src="{{z.logo}}" ng-repeat="z in AlltaskAssignFriends | limitTo:2" ng-if="z.taskcardid === ' + taskcard + '.taskcardid && z.tasklistid === ' + taskcard + '.tasklistid">' +
                            '</div>' +
                            '<span class="box20px mt2 ml5pxminus    vam  material-icons blue white-text circle point-flex border1pxinherit f10px">person_add</span>' +
                            '</a>' +
                            '</div>' +
                            '<div class="point-flex box30px mw30px waves-effect ml5px cr_toggle fc_inherit circle">' +
                            '<input type="checkbox" name="df" class="cr_input ChangeOnElement" changeon="taskexpandchange({taskid:{{' + taskcard + '.taskcardid}}})" ng-model="taskexpand">' +
                            '<i class="material-icons cr_default f17px">expand_more</i>' +
                            ' <i class="material-icons cr_active f17px">expand_less</i>' +
                            '</div>' +
                            '<a href="#taskdot-id{{' + taskcard + '.taskcardid}}" class="point-flex dropdown-trigger box30px mw30px fc_inherit circle waves-effect"><i class="material-icons f17px">more_vert</i></a>' + 
                            '<taskboardtaskoption taskname="{{' + taskcard + '.cardname}}"  listid="{{' + taskcard + '.tasklistid}}" myid="taskdot-id{{' + taskcard + '.taskcardid}}" feedId="{{' + taskcard + '.feedchannelid}}"></taskboardtaskoption>' +
                            ' </div>' +
                            //collaspe section
                            '<div class="overflow_hidden">' +
                            '<div class="upwardeffect" ng-if="taskexpand">' +
                            '<div>' +
                            '<div class="grey lighten-4 padding5px brd5px taskcardcustfieldscreen{{' + taskcard + '.taskcardid}}" ng-if="taskviewdetails[0].DisplayCustomIDFieldsList.length > 0">'+
                            '<div class="d-flex mb5px borderbottom1pxed"><div class="fg1 bold4  text_ellipse1lines"><span tgcr_target="hide" class="grey-text text-darken-2 taskcardcustfieldScrenBe{{' + taskcard + '.taskcardid}}"> Custom fields </span> <span tgcr_target="hide" class="hide f20px bold taskcardcustfieldScrenBe{{' + taskcard + '.taskcardid}}">{{ ' + taskcard + '.cardname }}</span></div><div class="box25px  waves-effect circle point-flex  cr_toggle blue-text ml5px"><input type="checkbox" class="onid_target cr_input" tgcr_input id="taskcardcustfieldScrenBe{{' + taskcard + '.taskcardid}}" tgfullscreenclass="taskcardcustfieldscreen{{' + taskcard + '.taskcardid}}"  class="cr_input closest"><div class="cr_default"><i class="material-icons wh100 point-flex">fullscreen</i></div><div class="cr_active"><i class="material-icons  wh100 point-flex">close_fullscreen</i></div></div></div>'+
                            '<div tgcr_target="mxhight150px h100per"  class="overflow_auto  onempanses_show mxhight150px overflow_auto hasupdate  taskcardcustfieldScrenBe{{' + taskcard + '.taskcardid}}" ngifcon="taskviewdetails[0].DisplayCustomIDFieldsList"  taskCustomfield fieldtaskid="{{' + taskcard + '.taskcardid}}"></div>' +
                            '</div>'+
                            '<div class="d-flex alignv black-text bordertop1pxed">' +
                            '<div class="fg1">' +
                            '<div class="" style="border-color:{{folderlist.listcolorcode}}!important" ng-class="{' + taskdateinfoClass + ': taskdateinfo}">' +
                            '<div class="d-none just_fend" ng-class="{' + dflexClass + ':taskdateinfo}">' +
                            '<a href="#!" class="box25px  waves-effect circle point-flex material-icons" style="color:{{ folderlist.listcolorcode}}!important" ng-click="taskdateinfo=false">close</a>' +
                            '</div>' +
                            '<div class="d-flex-inline alignv w100">' +
                            '<fieldset class="grey fg1 relative mzero lighten-5 fg1 padding2px d-inline border1pxinherit" ng-class="{' + "'red-text'" + ': ' + taskcard + '.pastdue==1}">' +
                            '<legend class="f12px  fc_inherit ml5px">Due Date Time</legend>' +
                            '<div class="f15px bold4 d-flex alignv   fc_inherit    paddinglr5px">' +
                            '<i class="fa fa-calendar-check-o mr5px"></i><div class="d-inline fc_inherit relative waves-effect  overflow_hidden pickerbox"> <input value="{{' + taskcard + '.duedatetime}}" type="text" id="duedateid{{' + taskcard + '.taskcardid}}"  changeon="ScheduleTask({{' + taskcard + '.taskcardid}},' + String("'#duedateid{{" + taskcard + ".taskcardid}}'") + ',' + String("'#duetimeid{{" + taskcard + ".taskcardid}}'") + ',' + String("'sdd'") + ')"class="text w100 datepicker   browser-default outline_none border_none" readonly></div>' +
                            '<i class="fa fa-clock-o mlr5px"></i><div class="d-inline fc_inherit relative waves-effect overflow_hidden pickerbox"> <input value="{{' + taskcard + '.dtime}}" id="duetimeid{{' + taskcard + '.taskcardid}}" changeon="ScheduleTask({{' + taskcard + '.taskcardid}},' + String("'#duedateid{{" + taskcard + ".taskcardid}}'") + ',' + String("'#duetimeid{{" + taskcard + ".taskcardid}}'") + ',' + String("'sdd'") + ')" type="text" class="text w100 timepicker browser-default outline_none border_none" readonly></div>' +
                            '<div class="fg1 right-align" ng-if="taskdateinfo == true">' +
                            '<i class="material-icons ml5px blue-text   f15px">edit</i>' +
                            ' </div>' +
                            '</div>' +
                            '<input type="checkbox" class="waves-effect wh100-im absolute-im topleft0px pointer_all" ng-model="taskdateinfo" ng-class="{hide: taskdateinfo}">' +
                            '</fieldset>' +

                            '<div class="cr_toggle box35px mw35px blue-text border1pxinherit brds5px ml5px mt10px point-flex boxsize_cb" ng-class="{hide: taskdateinfo}">' +
                            '<input type="checkbox" class="cr_input ChangeOnElement" ng-checked="TaskTimervalues.SessionUpdateType == 0"  changeon="taskTimer({btnaction:{{TaskTimervalues.btnaction}},listID:{{' + taskcard + '.tasklistid}},taskname:' + String("'") + '{{ ' + taskcard + '.cardname }}'+String("'")+',taskID:{{' + taskcard + '.taskcardid}},oncondition:true})">' +
                            '<div class="cr_default material-icons">play_arrow</div>' +
                            '<div class="cr_active red-text material-icons">pause</div>' +
                            '</div>' +
                            '</div>' +
                            '<div ng-if="taskdateinfo == true">' +
                            '<fieldset class="grey  w100 lighten-5 fg1 padding2px d-inline border1pxinherit">' +
                            '<legend class="f12px  fc_inherit ml5px">Start Date Time</legend>' +
                            '<div class="f15px bold4 d-flex alignv   fc_inherit    paddinglr5px">' +
                            '<i class="fa fa-calendar-check-o mr5px"></i><div class="d-inline fc_inherit relative waves-effect  overflow_hidden pickerbox"> <input value="{{' + taskcard + '.startdatetime}}" id="duedateid{{' + taskcard + '.taskcardid}}"  changeon="ScheduleTask({{' + taskcard + '.taskcardid}},' + String("'#duedateid{{" + taskcard + ".taskcardid}}'") + ',' + String("'#duetimeid{{" + taskcard + ".taskcardid}}'") + ',' + String("'ssd'") + ')" type="text" class="text w100 datepicker browser-default outline_none border_none" readonly></div>' +
                            '<i class="fa fa-clock-o mlr5px"></i><div class="d-inline fc_inherit relative waves-effect overflow_hidden  pickerbox">    <input value="{{' + taskcard + '.stime}} " type="text" id="duetimeid{{' + taskcard + '.taskcardid}}"  changeon="ScheduleTask({{' + taskcard + '.taskcardid}},' + String("'#duedateid{{" + taskcard + ".taskcardid}}'") + ',' + String("'#duetimeid{{" + taskcard + ".taskcardid}}'") + ',' + String("'ssd'") + ')"class="text w100 timepicker browser-default outline_none border_none" readonly></div>' +
                            '<div class="fg1 right-align">' +
                            '<i class="material-icons ml5px blue-text   f15px">edit</i>' +
                            '</div>' +
                            '</div>' +
                            '</fieldset>' +
                            '<fieldset class="grey  w100 lighten-5 fg1 padding2px d-inline border1pxinherit">' +
                            '<legend class="f12px  fc_inherit ml5px">Actual Start Date </legend>' +
                            '<div class="f15px bold4 d-flex alignv   fc_inherit    paddinglr5px">' +
                            '<i class="fa fa-calendar-check-o mr5px"></i><div class="d-inline fc_inherit relative waves-effect  overflow_hidden pickerbox"> <input value="{{' + taskcard + '.actualstart}}" type="text"  id="duedateid{{' + taskcard + '.taskcardid}}"  changeon="ScheduleTask({{' + taskcard + '.taskcardid}},' + String("'#duedateid{{" + taskcard + ".taskcardid}}'") + ',' + String("'#duetimeid{{" + taskcard + ".taskcardid}}'") + ',' + String("'sas'") + ')" class="text w100 datepicker browser-default outline_none border_none" readonly></div>' +
                            '<i class="fa fa-clock-o mlr5px"></i><div class="d-inline fc_inherit relative waves-effect overflow_hidden pickerbox"> <input value="{{' + taskcard + '.astime}} " type="text"               id="duetimeid{{' + taskcard + '.taskcardid}}"  changeon="ScheduleTask({{' + taskcard + '.taskcardid}},' + String("'#duedateid{{" + taskcard + ".taskcardid}}'") + ',' + String("'#duetimeid{{" + taskcard + ".taskcardid}}'") + ',' + String("'sas'") + ')"  class="text w100 timepicker browser-default outline_none border_none" readonly></div>' +
                            '<div class="fg1 right-align">' +
                            '<i class="material-icons ml5px blue-text   f15px">edit</i>' +
                            '</div>' +
                            '</div>' +
                            '</fieldset>' +
                            '<fieldset class="grey  w100 lighten-5 fg1 padding2px d-inline border1pxinherit">' +
                            '<legend class="f12px  fc_inherit ml5px"> Actual End Date</legend>' +
                            '<div class="f15px bold4 d-flex alignv   fc_inherit    paddinglr5px">' +
                            '<i class="fa fa-calendar-check-o mr5px"></i><div class="d-inline fc_inherit relative waves-effect  overflow_hidden pickerbox"> <input value="{{' + taskcard + '.actualend}}" type="text"  id="duedateid{{' + taskcard + '.taskcardid}}"  changeon="ScheduleTask({{' + taskcard + '.taskcardid}},' + String("'#duedateid{{" + taskcard + ".taskcardid}}'") + ',' + String("'#duetimeid{{" + taskcard + ".taskcardid}}'") + ',' + String("'sae'") + ')" class="text w100 datepicker browser-default outline_none border_none" readonly></div>' +
                            '<i class="fa fa-clock-o mlr5px"></i><div class="d-inline fc_inherit relative waves-effect overflow_hidden pickerbox"> <input value="{{' + taskcard + '.aetime}} " type="text"             id="duetimeid{{' + taskcard + '.taskcardid}}"  changeon="ScheduleTask({{' + taskcard + '.taskcardid}},' + String("'#duedateid{{" + taskcard + ".taskcardid}}'") + ',' + String("'#duetimeid{{" + taskcard + ".taskcardid}}'") + ',' + String("'sae'") + ')"  class="text w100 timepicker browser-default outline_none border_none" readonly></div>' +
                            '<div class="fg1 right-align">' +
                            '<i class="material-icons ml5px blue-text   f15px">edit</i>' +
                            '</div' +
                            '</div>' +
                            '</fieldset>' +
                            '</div>' +
                            '</div>' +
                            '</div>' +
                            '</div>' +
                            subdatacontent +
                            '<div class="hide z-depth-3  mb10px border1pxinherit scalezero_ani padding5px10px white taskcardcustfieldscreen{{' + taskcard + '.taskcardid}}" style="color:{{ folderlist.listcolorcode}}!important" ng-class="{on:listcustfieldsbox == true}">' +
                            '<div class="d-flex flex_col wh100">' +
                            '<div class="d-flex mb5px borderbottom1pxed">' +
                            '<div class="fg1 bold4  text_ellipse1lines"><span ng-class="{hide:ontaskfullscreen}" class="grey-text text-darken-2"> Custom fields </span> <span ng-class="{on:ontaskfullscreen}" class="hide f20px bold">{{ ' + taskcard + '.cardname }} </span></div>' +
                            '<div class= "box25px  waves-effect circle point-flex  cr_toggle blue-text ml5px"><input type="checkbox" tgfullscreenClass="taskcardcustfieldscreen{{' + taskcard + '.taskcardid}}" ng-model="ontaskfullscreen" class="cr_input closest"><div class="cr_default"><i class="material-icons wh100 point-flex">fullscreen</i></div><div class="cr_active"><i class="material-icons  wh100 point-flex">close_fullscreen</i></div></div>' +
                            '<a href = "#!" class= "box25px  waves-effect circle point-flex material-icons ml5px" style = "color:{{ folderlist.listcolorcode}}!important" ng-click="listcustfieldsbox=false" ng-class="{hide:ontaskfullscreen == true}"> close</a >' +
                            '</div > ' +
                            '</div ></div > ');
                        $compile(ele.contents())(scope);
                    }
                    else {
                        setTimeout(function () { warningtoast("Define Repeat Var") }, 1)
                    }
                }
            }
        }
    }
});
app.directive("taskcustomfield", function ($compile) {
    return {
        compile: function (ele, attr) {

            return {
                pre: function (scope, ele, attr) {
                    var ngifattr= '';
                    if (attr.ngifcon != undefined) {
                       
                        ngifattr = 'ng-if="GetFilterValue('+ attr.ngifcon +','+String("'own'")+',k.fieldid,true) == true"'; 
                       }

                    var InpAdress = "'customfieldsInpID{{$parent.$parent.$index}}'"
                    var optext3 = "<div class='d-flex alignv'><div class='box20px circle mw20px blue mr10px' style='background:AGBLop.optioncolorAGBR!important'></div><div class='fg1'>AGBLop.optionnameAGBR</div></div>"
                    var foorercontent3 = "<div class='padding10px white'><a href='#!' class='btn modal-close-is d-block stickybottom blue waves-effect '>Done</a></div>"
                    var optext4 = "<div class='d-flex alignv'><div class='box20px circle mw20px pink mr10px'></div><div class='fg1'>AGBLop.optionnameAGBR</div></div>"
                    ele.html('<div  class="padding5px white   brds2px mb10px ansestor z-depth-1 customFieldsDataRecord" CustomfieldID="{{k.fieldid}}" ng-repeat="k in  ExistingCustomField" ' + ngifattr + '>' +
                        '<div class=" bold grey-text paddinglr5px text-darken-1 f13px d-flex "><span class="text_ellipse1lines">{{ k.fieldname }}</span><a href="#!" class="orange-text f10px mrlpx fa fa-asterisk" ng-if="k.required == true"> </a> </div>' +
                        '<div ng-if="k.customfieldtypeid == 4">' +
                        '<div class="domclickmodalbox">' +
                        '<input type="text" class="customFieldsData" hidden id="customfieldsInpID{{$index}}" ng-class="{requiredField:k.required == true}">' +
                        '<a href="#!" domclickmodal="DrpcustomfieldsID{{$index}}" class="d-flex alignv padding5px">' +
                        '<div class="fg1">'+
                        '<div ng-repeat="v in GetFilterValue(singlecardsCustomFieldsVal,' + String("'fieldid'") + ',k.fieldid).fieldvalue.split(' + String("','") + ') track by $index" ng-if="v == 1">' +
                        '<div class=" waves-effect   white-text box35px w100-im d-flex alignv paddinglr5px shadow_none   blue brds5px"  id="customfieldsInpID{{$parent.$parent.$index}}-text"      style="background:{{GetFilterValue(singlecardsCustomFieldsVal,' + String("'fieldid'") + ',k.fieldid).optioncolors.split(' + String("','") + ')[$index] }}!important"><span class="ansestor" ng-if="singlecardsCustomFieldsVal.length != 0">{{GetFilterValue(singlecardsCustomFieldsVal,' + String("'fieldid'") + ',k.fieldid).optionvalue}}</span> <span class="anses">Choose your option </span> </div>' +
                        '</div>' +
                        '<div  id="customfieldsInpID{{$index}}-text"   ng-if="singlecardsCustomFieldsVal.length == 0" class=" waves-effect   white-text box35px w100-im d-flex alignv paddinglr5px shadow_none   blue brds5px"><span class="ansestor" ng-if="singlecardsCustomFieldsVal.length != 0">{{GetFilterValue(singlecardsCustomFieldsVal,' + String("'fieldid'") + ',k.fieldid).optionvalue}}</span> <span class="anses">Choose your option </span> </div>' +
                        '</div>'+
                        '<div class="box35px mw35px waves-effect material-icons  border1pxinherit  point-flex ml10px brds5px">expand_more</div>' +
                        '</a>' +
                        '<div modalbottomselect modalid="DrpcustomfieldsID{{$index}}" headername="{{k.fieldname}}" myonchange="customfieldsOptionChange($(this),' + InpAdress + ')" optionrepeat="AllFieldOption" optionval="AGBLop.optionnameAGBR,AGBLop.optioncolorAGBR" optiontext="' + optext3 + '" optionngif="k.fieldid == op.optionfieldid"></div>' +
                        '</div>' +
                        '</div>' +
                        '<div ng-if="k.customfieldtypeid == 1 ||  k.customfieldtypeid == 2 ||  k.customfieldtypeid == 7  ||  k.customfieldtypeid == 8 ||  k.customfieldtypeid == 9 ||   k.customfieldtypeid == 11 || k.customfieldtypeid == 14 || k.customfieldtypeid == 17">' +
                        '<div class="d-flex   padding5px">' +
                        //9090909090909090
                        '<div class="fg1 waves-effect grey-text  border1pxinherit bold brds5px pickerbox">' +
                        '<input  type="text" placeholder="Choose Date" ng-class="{requiredField:k.required == true}" class="datepicker customFieldsData outline_none paddinglr5px box35px w100-im border_none browser-default" ng-if="k.customfieldtypeid == 1" value="{{GetFilterValue(singlecardsCustomFieldsVal,' + String("'fieldid'") + ',k.fieldid).fieldvalue}}" style="background:{{k.fieldcolor}}">' +
                        '<input  type="text" placeholder="Choose time" ng-class="{requiredField:k.required == true}" class="timepicker customFieldsData outline_none paddinglr5px box35px w100-im border_none browser-default" ng-if="k.customfieldtypeid == 2" value="{{GetFilterValue(singlecardsCustomFieldsVal,' + String("'fieldid'") + ',k.fieldid).fieldvalue}}" style="background:{{k.fieldcolor}}">' +
                        '<input type="email" placeholder="ex: mymail@you.me.com" onchange="validationRet($(this))" invalidmsg="Please Enter Valid Email <br> ex: <b> mymail@you.me.com </b>" ng-class="{requiredField:k.required == true}" class="customFieldsData outline_none paddinglr5px box35px w100-im border_none browser-default" ng-if="k.customfieldtypeid == 9" value="{{GetFilterValue(singlecardsCustomFieldsVal,' + String("'fieldid'") + ',k.fieldid).fieldvalue}}" style="background:{{k.fieldcolor}}">' +
                        '<input type="number"  placeholder="Enter Amount in INR" ng-class="{requiredField:k.required == true}" class=" outline_none paddinglr5px box35px w100-im border_none browser-default customFieldsData" ng-if="k.customfieldtypeid == 11" value="{{GetFilterValue(singlecardsCustomFieldsVal,' + String("'fieldid'") + ',k.fieldid).fieldvalue}}" style="background:{{k.fieldcolor}}">' +
                        '<input type="number" placeholder="10 digit number" maxcount="10" invalidmsg="Only 10 digit mobile number is valid"  ng-class="{requiredField:k.required == true}"class=" outline_none paddinglr5px box35px w100-im border_none browser-default customFieldsData" ng-if="k.customfieldtypeid == 14" value="{{GetFilterValue(singlecardsCustomFieldsVal,' + String("'fieldid'") + ',k.fieldid).fieldvalue}}" style="background:{{k.fieldcolor}}">' +
                        '<input type="text" placeholder="Enter {{k.fieldname | lowercase }} "  ng-class="{requiredField:k.required == true}"class="outline_none paddinglr5px box35px w100-im border_none browser-default customFieldsData" ng-if="k.customfieldtypeid == 7" value="{{GetFilterValue(singlecardsCustomFieldsVal,' + String("'fieldid'") + ',k.fieldid).fieldvalue}}" style="background:{{k.fieldcolor}}">' +
                        '<input type="url" placeholder="ex: www.example.com " onchange="validationRet($(this))" invalidmsg="Please Enter Valid URL   <br>ex: <b>www.example.com </b>" ng-class="{requiredField:k.required == true}" class="customFieldsData outline_none paddinglr5px box35px w100-im border_none browser-default" ng-if="k.customfieldtypeid == 17"  value="{{GetFilterValue(singlecardsCustomFieldsVal,' + String("'fieldid'") + ',k.fieldid).fieldvalue}}"  style="background:{{k.fieldcolor}}">' +
                        '<textarea maxcountdisplay="taskdiscription" maxcount="150" invalidmsg="150 Character Limit" ng-class="{requiredField:k.required == true}" class="materialize-textarea mzero vam shadow_none border_none padding5px customFieldsData" ng-if="k.customfieldtypeid == 8" style="background:{{k.fieldcolor}}">{{GetFilterValue(singlecardsCustomFieldsVal,' + String("'fieldid'") + ',k.fieldid).fieldvalue}}</textarea>' +
                        '<div class="right-align f13px bold3 paddinglr5px" ng-if="k.customfieldtypeid == 8"> <span class="taskdiscription">0</span>  /  150</div>' +
                        '</div>' +
                        '<div class="box35px mw35px blue-text waves-effect   border1pxinherit  point-flex ml10px brds5px fa fa-calendar" ng-if="k.customfieldtypeid == 1"></div>' +
                        '<div class="box35px mw35px blue-text waves-effect   border1pxinherit  point-flex ml10px brds5px fa fa-clock-o" ng-if="k.customfieldtypeid == 2"></div>' +
                        '<div class="box35px mw35px blue-text waves-effect   border1pxinherit  point-flex ml10px brds5px material-icons" ng-if="k.customfieldtypeid == 7">text_fields</div>' +
                        '<div class="box35px mw35px blue-text waves-effect   border1pxinherit  point-flex ml10px brds5px fa fa-text-width" ng-if="k.customfieldtypeid == 8"></div>' +
                        '<div class="box35px mw35px blue-text waves-effect   border1pxinherit  point-flex ml10px brds5px fa  fa-envelope-o" ng-if="k.customfieldtypeid == 9"></div>' +
                        '<div class="box35px mw35px blue-text waves-effect   border1pxinherit  point-flex ml10px brds5px fa fa-inr" ng-if="k.customfieldtypeid == 11"></div>' +
                        '<div class="box35px mw35px blue-text waves-effect   border1pxinherit  point-flex ml10px brds5px fa fa-phone" ng-if="k.customfieldtypeid == 14"></div>' +
                        '<div class="box35px mw35px blue-text waves-effect   border1pxinherit  point-flex ml10px brds5px material-icons" ng-if="k.customfieldtypeid == 17">language</div>' +
                        '</div>  </div>' +
                        '<div class="leastCrbox CrStringbox" ng-if="k.customfieldtypeid == 6 || k.customfieldtypeid == 18">' +
                        '<div class="cr_toggle " ng-repeat="l in AllFieldOption" ng-if="k.fieldid == l.optionfieldid">' +
                        '<input type="checkbox" class="cr_input customFieldsData leastCrEle CrStringEle" ng-class="{requiredField:k.required == true}" ng-if="k.customfieldtypeid == 6"   ng-checked="GetFilterValue(singlecardsCustomFieldsVal,' + String("'fieldid'") + ',k.fieldid).fieldvalue.split(' + String("','") + ')[l.optionfieldIndex] ==1">' +
                        '<input type="radio" name="option-{{k.fieldid}}" class="cr_input customFieldsData leastCrEle CrStringEle" ng-class="{requiredField:k.required == true}" ng-if="k.customfieldtypeid == 18" ng-checked="GetFilterValue(singlecardsCustomFieldsVal,' + String("'fieldid'") + ',k.fieldid).fieldvalue.split(' + String("','") + ')[l.optionfieldIndex] ==1">' +
                        '<div class="cr_default">' +
                        '<div class="d-flex alignv padding5px intract">' +
                        '<div class="fg1 waves-effect box35px w100-im d-flex alignv paddinglr5px shadow_none  border1pxinherit blue-text  brds5px"><span class="black-text bold4">{{ l.optionname }}</span></div>' +
                        '<div class="box35px mw35px waves-effect  border1pxinherit  point-flex ml10px brds5px blue-text">' +
                        '<i class=" material-icons    relative z1 grey-text text-lighten-3" ng-if="k.customfieldtypeid == 6">done</i>' +
                        '<i class=" material-icons    relative z1 grey-text text-lighten-3" ng-if="k.customfieldtypeid == 18">radio_button_checked</i>' +
                        '</div>  </div>  </div>' +
                        '<div class="cr_active overflow_hidden blue-text">' +
                        '<div class="d-flex alignv padding5px intract">' +
                        '<div class="fg1 waves-effect box35px w100-im    d-flex alignv paddinglr5px shadow_none  border1pxinherit    relative  brds5px">' +
                        '<div class="absolute topleft0px blue opacity_p1 wh100"></div>' +
                        '<span class="blue-text   bold4">{{ l.optionname }}</span>' +
                        '</div>' +
                        '<div class="box35px mw35px waves-effect      border1pxinherit  point-flex ml10px brds5px">' +
                        '<i class=" material-icons  upwardeffect relative z1" ng-if="k.customfieldtypeid == 6">done</i>' +
                        '<i class=" material-icons  scalezero_ani relative z1" ng-if="k.customfieldtypeid == 18">radio_button_checked</i>' +
                        '</div> </div> </div>  </div>  </div>' +
                        '<div class="leastCrbox CrStringbox" ng-if="k.customfieldtypeid == 24">' +
                        '<div class="d-flex alignv padding5px bordernone_lastele borderbottom1pxed" ng-repeat="l in AllFieldOption" ng-if="k.fieldid == l.optionfieldid">' +
                        '<div class="fg1  box35px w100-im d-flex alignv paddinglr5px shadow_none "><span class="black-text bold4">{{ l.optionname }}</span></div>' +
                        '<div class="switch">' +
                        '<label>' +
                        '<input type="checkbox" class="customFieldsData leastCrEle CrStringEle" ng-class="{requiredField:k.required == true}" ng-checked="GetFilterValue(singlecardsCustomFieldsVal,' + String("'fieldid'") + ',k.fieldid).fieldvalue.split(' + String("','") + ')[l.optionfieldIndex] ==1">' +
                        '<span class="lever mzero"></span>' +
                        '</label>' +
                        '</div>' +
                        '</div>' +
                        '</div>' +
                        '<div class="mt5" ng-if="k.customfieldtypeid == 3">' +
                        '<div class="d-flex   padding5px">' +
                        '<a href="#!" domclickmodal="DrpcustomfieldsID{{$index}}" class="fg1   waves-effect   white-text box35px w100-im d-flex alignv paddinglr5px shadow_none   blue brds5px intract"> Choose Multiple Label </a>' +
                        '<div class="fg1 d-flex  alignv hide wrap">' +
                        '<div class="d-flex-inline alignv whitespace_nowrap   grey lighten-4 chip" ng-repeat="l in AllFieldOption" ng-if="k.fieldid == l.optionfieldid">' + // customFieldMultiopt
                        '{{ l.optionname }}  <span ng-repeat="m in  customFieldMultiopt track by $index"> {{m.cusIds}}</span>' +
                        '<i class="material-icons close">close</i>' +
                        '</div>  </div>' +
                        '<input type="text" class="customFieldsData" hidden id="customfieldsInpID{{$index}}" ng-class="{requiredField:k.required == true}">' +
                        '<a href="#!" domclickmodal="DrpcustomfieldsID{{$index}}" class="box35px mw35px waves-effect    border1pxinherit  point-flex ml10px brds5px intract">' +
                        '<span class="relative paddinglr5px">' +
                        '<i class="material-icons white circle f13px absolute  bottomright0px">expand_more</i>' +
                        '<i class="fa fa-tags "></i>' +
                        '</span>' +
                        '</a>' +
                        '</div>' +
                        '<div modalbottomselect modalid="DrpcustomfieldsID{{$index}}" headername="{{k.fieldname}}" myonchange="customfieldsOptionChange($(this),' + InpAdress + ',1)" optionrepeat="AllFieldOption" optiontype="checkbox" optionval="AGBLop.optionnameAGBR,AGBLop.optioncolorAGBR" optiontext="' + optext3 + '" optionngif="k.fieldid == op.optionfieldid"></div>' + //footercontent="' + foorercontent3+'"
                        '</div>' +
                        '<div ng-if="k.customfieldtypeid == 15">' +
                        '<div class="padding5pxtb f25px d-flex alignv">' +
                        '<div class="padding5px10px d-flex alignv box30px w100-im">' +
                        '<div class="rangeslider onvalue_range brds20px">' +
                        '<div class="range_timeline    brds30px"></div>' +
                        '<input type="range" class="range_striker    browser-default customFieldsData" ng-class="{requiredField:k.required == true}" min="0" max="100" value="{{GetFilterValue(singlecardsCustomFieldsVal,' + String("'fieldid'") + ',k.fieldid).fieldvalue}}">' +
                        '</div> </div> </div>  </div>' +
                        '<div ng-if="k.customfieldtypeid == 16">' +
                        '<div class="padding5pxtb   f25px d-flex alignv" cr_series="ratingvalue">' +
                        '<input type="text" hidden class="ratingvalue customFieldsData" >' +
                        '<div class="cr_toggle waves-effect brds5px mr10px"  ng-repeat="l in AllFieldOption" ng-if="k.fieldid == l.optionfieldid">' +

                        '<input type="checkbox" class="cr_input" value="{{l.optionname }}"ng-checked="GetFilterValue(singlecardsCustomFieldsVal,' + String("'fieldid'") + ',k.fieldid).fieldvalue.split(' + String("','") + ')[l.optionfieldIndex] ==1">' +
                        '<div class="cr_default filter_grysc">{{ l.optioncolor }}</div>' +
                        '<div class="cr_active scalezero_ani">{{ l.optioncolor }}</div>' +
                        '</div>' +
                        '</div>' +
                        '</div>' +
                        '<div class="mt5  pickerbox" ng-if="k.customfieldtypeid == 26 || k.customfieldtypeid == 25">' +
                        '<div class="d-flex waves-effect alignv fc_inherit  padding5px relative" ng-repeat="l in AllFieldOption" ng-if="k.fieldid == l.optionfieldid">' +
                        '<a href="#SpecificCompanyDetails" ng-if="k.customfieldtypeid == 26" class="modal-trigger wh100 absolute-im waves-effect topleft0px" clickon="GetCompanyDetails({{AllFieldOption[$index].FieldCompanyDetail.PageFeedChannelID}})"></a>' +
                        '<a href="#SpecificPeopleDetails" ng-if="k.customfieldtypeid == 25" class="modal-trigger wh100 absolute-im waves-effect topleft0px" clickon="GetPeopleDetails({{AllFieldOption[$index].FieldCompanyDetail.Applicant_ID}},{{AllFieldOption[$index].FieldCompanyDetail.FeedChannelID}})"></a>' +
                        '<div class="border1pxinherit circle grey-text mr10px ">' +
                        '<img src="{{AllFieldOption[$index].FieldCompanyDetail.CompanyLogo}}" alt_firstleter="{{SingleFieldCompanyDetails.name.trim().substring(0,1)}}" class="box30px mw30px waves-effect coversize  z2 circle materialboxed ownprop" ng-if="k.customfieldtypeid == 26">' +
                        '<img src="{{SinglePeopleProfileDetails.Logo}}" alt_firstleter="{{SinglePeopleProfileDetails.Title.trim().substring(0,1)}}" class="box30px mw30px waves-effect coversize  z2 circle materialboxed ownprop" ng-if="k.customfieldtypeid == 25">' +
                        '</div>' +
                        '<div class="fg1  bold4  f15px">' +
                        '<span ng-if="k.customfieldtypeid == 26">  {{ AllFieldOption[$index].FieldCompanyDetail.name }} </span>' +
                        '<span ng-if="k.customfieldtypeid == 25">  {{ AllFieldOption[$index].FieldCompanyDetail.Title }} </span>' +
                        '</div>' +
                        '<div class="box35px mw35px waves-effect blue-text   border1pxinherit  point-flex ml10px brds5px">' +
                        '<span class="relative padding5px10px">' +
                        '<span class="border2pxinherit point-flex box15px-im white circle white-text  absolute  bottomright0px">' +
                        '<i class="fa fa-info-circle f10px blue-text"></i>' +
                        '</span>' +
                        '<i class="fa fa-building-o" ng-if="k.customfieldtypeid == 26"></i>' +
                        '<i class="fa fa-user" ng-if="k.customfieldtypeid == 25"></i>' +
                        '</span>' +
                        '</div>' +
                        '</div>' +
                        '</div>' +
                        '<div class="mt5  pickerbox" ng-if="k.customfieldtypeid == 27">' +
                        '<div class="d-flex   fc_inherit  padding5px relative">' +
                        '<div class="fg1  bold4 grey lighten-4  f15px relative overflow_hidden" id="mylocation" dompx_prop="height" dompx_value="2.4"> </div>' +
                        '<a href="#!" class="box35px mw35px waves-effect blue-text   border1pxinherit  point-flex ml10px brds5px OpenMap ">' +
                        '<i class="material-icons">edit_location_alt</i>' +
                        '</a>' +
                        '</div>' +
                        '</div>' +
                        '<div class="mt5" ng-if="k.customfieldtypeid == 20  || k.customfieldtypeid ==  21 || k.customfieldtypeid ==  22">' +
                        '<div class="padding5px fileuploadbtn">' +
                        '<input type="file" class="mce_inpclear customFieldsData" ng-class="{requiredField:k.required == true}" accept="image/*" ng-if="k.customfieldtypeid == 20">' +
                        '<input type="file" class="mce_inpclear customFieldsData" ng-class="{requiredField:k.required == true}" accept="audio/*" ng-if="k.customfieldtypeid == 21">' +
                        '<input type="file" class="mce_inpclear customFieldsData" ng-class="{requiredField:k.required == true}" accept="video/*" ng-if="k.customfieldtypeid == 22">' +
                        '<div class="d-flex">' +
                        '<div class="relative z15 mr10px">' +
                        '<img src="/workplace_resfile/images/icons/addimage.png" class="coversize  vam  box50px mw50px brds5px fileuploadimg materialboxed" altimg="/workplace_resfile/images/icons/addimage.png"   ng-if="k.customfieldtypeid == 20 && GetFilterValue(singlecardsCustomFieldsVal,' + String("'fieldid'") + ',k.fieldid).fieldvalue == ' + String("''") + ' || singlecardsCustomFieldsVal.length == 0 && k.customfieldtypeid == 20">' +
                        '<img src="' + grpvcdnpath+'{{GetFilterValue(singlecardsCustomFieldsVal,' + String("'fieldid'") + ',k.fieldid).fieldvalue}}" class="coversize  vam  box50px mw50px brds5px fileuploadimg materialboxed" altimg="/workplace_resfile/images/icons/addimage.png"   ng-if="k.customfieldtypeid == 20 && GetFilterValue(singlecardsCustomFieldsVal,' + String("'fieldid'") + ',k.fieldid).fieldvalue != ' + String("''") + ' && singlecardsCustomFieldsVal.length != 0 && k.customfieldtypeid == 20">' +
                        '<img src="../workplace_resfile/images/mp3_play_img.gif" class="coversize  vam  box50px mw50px brds5px" ng-if="k.customfieldtypeid == 21">' +
                        '<img src="../workplace_resfile/images/icons/videoplayer.svg" class="coversize  vam  box50px mw50px brds5px" ng-if="k.customfieldtypeid == 22">' +
                        '<span class="material-icons f15px bg_tran_black_light white-text absolute bottomright0px" ng-if="k.customfieldtypeid == 20">  zoom_in   </span>' +
                        '</div>' +
                        '<div kd="{{GetFilterValue(singlecardsCustomFieldsVal,' + String("'fieldid'") + ',k.fieldid).fieldvalue}}" class="fu_default fg1 mce_clearstyle d-none" ng-class="{' + String("'active'") + ':GetFilterValue(singlecardsCustomFieldsVal,' + String("'fieldid'") + ',k.fieldid).fieldvalue == ' + String("''") + '  || singlecardsCustomFieldsVal.length == 0}" ng-if="k.customfieldtypeid == 20">' +
                        '<div class="brds5px wh100   shadow_none   blue lighten-5 blue-text point-flex bold   text_ellipse1lines">Choose Image</span></div>' +
                        '</div>' +
                        '<div kd="{{GetFilterValue(singlecardsCustomFieldsVal,' + String("'fieldid'") + ',k.fieldid).fieldvalue}}"  class="fu_default fg1 mce_clearstyle d-none" ng-class="{' + String("'active'") + ':GetFilterValue(singlecardsCustomFieldsVal,' + String("'fieldid'") + ',k.fieldid).fieldvalue == ' + String("''") + ' || singlecardsCustomFieldsVal.length == 0}" ng-if="k.customfieldtypeid == 21">' +
                        '<div class="brds5px wh100   shadow_none   blue lighten-5 blue-text point-flex bold   text_ellipse1lines">Choose Audio</span></div>' +
                        '</div>' +
                        '<div kd="{{GetFilterValue(singlecardsCustomFieldsVal,' + String("'fieldid'") + ',k.fieldid).fieldvalue}}"  class="fu_default fg1 mce_clearstyle d-none" ng-class="{' + String("'active'") + ':GetFilterValue(singlecardsCustomFieldsVal,' + String("'fieldid'") + ',k.fieldid).fieldvalue == ' + String("''") + '  || singlecardsCustomFieldsVal.length == 0}" ng-if="k.customfieldtypeid == 22">' +
                        '<div class="brds5px wh100   shadow_none   blue lighten-5 blue-text point-flex bold   text_ellipse1lines">Choose Video</span></div>' +
                        '</div>' +
                        '<div class="fu_active d-none fg1 mce_clearstyle" ng-class="{' + String("'active'") + ':GetFilterValue(singlecardsCustomFieldsVal,' + String("'fieldid'") + ',k.fieldid).fieldvalue != ' + String("''") + '  && singlecardsCustomFieldsVal.length != 0}" ng-if="k.customfieldtypeid == 20">' +
                        '<div class="d-flex alignv wh100"> <div class="brds5px fg1  left-align  shadow_none     grey-text text_ellipse1lines  bold4 fileuploadimgName  text-darken-3">{{GetFilterValue(singlecardsCustomFieldsVal,' + String("'fieldid'") + ',k.fieldid).fieldvalue.replace("/taskboard/"," ")}}</div><i class="material-icons box25px mw25px ml10px point-flex blue-text f20px">edit</i></div>' +
                        '</div>' +
                        '<div class="fu_active d-none fg1 mce_clearstyle" ng-class="{' + String("'active'") + ':GetFilterValue(singlecardsCustomFieldsVal,' + String("'fieldid'") + ',k.fieldid).fieldvalue != ' + String("''") + ' && singlecardsCustomFieldsVal.length != 0}" ng-if="k.customfieldtypeid == 21">' +
                        '<div class="d-flex alignv wh100"> <div class="brds5px fg1  left-align  shadow_none     grey-text text_ellipse1lines  bold4 fileuploadimgName  text-darken-3">{{GetFilterValue(singlecardsCustomFieldsVal,' + String("'fieldid'") + ',k.fieldid).fieldvalue.replace("/taskboard/"," ")}}</div><i class="material-icons box25px mw25px ml10px point-flex blue-text f20px">edit</i>'+
                        '<a class="d-flex blue circle relative alignv box35px mw35px relative z101 ml10px fileuploadaudio" audio_reciever_self="' + grpvcdnpath + '{{GetFilterValue(singlecardsCustomFieldsVal,' + String("'fieldid'") + ',k.fieldid).fieldvalue}}" ng-if="k.customfieldtypeid == 21">' +
                        '<div class="c_white absolute topleft0px wh100 point-flex">' +
                        '<i class="fa fa-play vam songmode_icon"></i>' +
                        '<div class="timeline_bar_self_play white opacity_3"></div>' +
                        '</div>' +
                        '</a>' +
                        '</div > ' +
                        '</div>' +
                        '<div class="fu_active d-none fg1 mce_clearstyle" ng-class="{' + String("'active'") + ':GetFilterValue(singlecardsCustomFieldsVal,' + String("'fieldid'") + ',k.fieldid).fieldvalue != ' + String("''") + ' && singlecardsCustomFieldsVal.length != 0}" ng-if="k.customfieldtypeid == 22">' +
                        '<div class="d-flex alignv wh100"> <div class="brds5px fg1  left-align  shadow_none     grey-text text_ellipse1lines  bold4 fileuploadimgName  text-darken-3">{{GetFilterValue(singlecardsCustomFieldsVal,' + String("'fieldid'") + ',k.fieldid).fieldvalue.replace("/taskboard/"," ")}}</div><i class="material-icons box25px mw25px ml10px point-flex blue-text f20px">edit</i>' +
                        '<a href="#!" class="d-flex blue circle relative waves-effect point-flex alignv box35px mw35px white-text relative z101 ml10px fileuploadvideo instantvideoplayers" SelectedVideoUrl="' + grpvcdnpath + '{{GetFilterValue(singlecardsCustomFieldsVal,' + String("'fieldid'") + ',k.fieldid).fieldvalue}}" ng-if="k.customfieldtypeid == 22">  <i class="fa fa-play vam"></i></a>' +
                        '</div > ' +
                        '</div>' +
                        '</div > </div > </div >' +
                        '<div class="center-align">'+
                        '<a href = "#!" class= "btn-small  hide mtb10px waves-effect waves-light brds30px orange scalezero_ani updatecustomfieldsTrigger">Update</a>'+
                        '</div >'+
                        '</div > ');
                    $compile(ele.contents())(scope);
                }

            }
        }
    }
});
app.directive("taskcalender", function ($compile) {
    return {
        compile: function (ele, attr) {
            return {
                pre: function (scope, ele, attr) {
                    ele.html('<div class="wh100 preps1k">' +
                        '<div class= "flip_ele" ng-class="{' + String("'right_flip'") + ':todaytaskView == true}" >' +
                        '<div class="front_flip">' +
                        '<div class="wh100 white d-flex flex_col relative ">' +
                        '<div class="mb10px">' +
                        '<div class="d-flex alignv padding10px5px">' +
                        '<a href="#!" class="box30px circle point-flex mw30px material-icons waves-effect">chevron_left</a>' +
                        '<div class="f25px point-flex center-align fg1 blue-text bold_ex text-capitalize">' +
                        '<a href="#!" domclickmodal="CalendersMonths" class="intract waves-effect brds5px paddinglr5px" ng-repeat="months in CalenderMonths" ng-if="months.monthNo == CalenderSelectedMonth"> {{ months.monthName }} </a> ' +
                        '<a href="#!" domclickmodal="CalendersYear" class="intract waves-effect brds5px paddinglr5px">{{ CalenderSelectedYear }}</a>' +
                        '<i class="material-icons">arrow_drop_down</i> ' +
                        '</div>' +
                        '<a href="#!" class="box30px mw30px circle point-flex material-icons waves-effect">chevron_right</a>' +
                        '</div>' +
                        '<table class="browser-default w100 center-align">' +
                        '<tr class="grey-text   text-uppercase bold"><td ng-repeat="m in weekdays">{{ m.dayName.slice(0, 3) }}</td></tr>' +
                        '<tr class="black-text   text-uppercase bold4" ng-repeat="week in CalenderDays">' +
                        '<td ng-repeat="days in CalenderDays[$index] track by $index"><a href="#!" class="box30px hoverable circle mauto point-flex  fc_inherit" ng-click="OndaySelect(days)" ng-class="{' + String("'blue white-text'") + ': CalenderSelectedMonth == CalenderCurrentMonth && CalenderSelectedYear == CalenderCurrenrtYear && days == CalenderCurrenrtDay,' + String("'waves-effect'") + ': days != ' + String("'',") + String("'border1pxinherit blue-text'") + ':OndaySelection==days &&  days != ' + String("''") + '}">{{ days }} <i class="material-icons f5px blue-text absolute bottomleft0px w100 center-align" ng-repeat="x in  foldertaskdetails" ng-if="OndaySelection!=days && x.ddate == days' + String("+'-'+") + 'GetCalenderMonthProp(CalenderSelectedMonth).slice(0,3)' + String("+'-'+") + 'CalenderSelectedYear | lowercase">circle</i></a></td>' +
                        '</tr>' +
                        '</table>' +
                        '</div>' +
                        '<div class="right-align paddinglr10px">' +
                        '<div class="paddinglr10px cr_toggle d- brds30px bold f15px white-text  blue waves-effect waves-light ">' +
                        '<input type="checkbox" class="cr_input ng-pristine ng-untouched ng-valid" ng-model="todaytaskView">' +
                        ' View All Task' +
                        '</div>' +
                        '</div>' +
                        '<div class="f15px bold paddinglr10px mb10px">TASK - <span ng-if="OndaySelection !=CalenderCurrenrtDay && OndaySelection !=CalenderCurrenrtDay - 1 && OndaySelection != CalenderCurrenrtDay + 1">{{ OndaySelection }} <span ng-repeat="months in CalenderMonths" ng-if="months.monthNo == CalenderSelectedMonth"> {{ months.monthName }} </span> {{ CalenderSelectedYear }} </span> <span ng-if="OndaySelection == CalenderCurrenrtDay">Today</span><span ng-if="OndaySelection == CalenderCurrenrtDay - 1">Yesterday</span> <span ng-if="OndaySelection == CalenderCurrenrtDay + 1">Tomorrow</span> </div>' +
                        '<div class="grey-text text-darken-1 fg1 bold overflow_auto">' +
                        '<a href="#taskboardSingleTask" parenttaskid="0" clickon="GetAllTask({{x.taskcardid}},undefined,' + String("'CardInfo'") + ')" class="modal-trigger waves-effect row mzero mb0-im d-flex ansestor" ng-class="{' + String("'red-text'") + ': x.pastdue==1}" ng-repeat="x in  foldertaskdetails" ng-if="x.ddate == OndaySelection' + String("+'-'+") + 'GetCalenderMonthProp(CalenderSelectedMonth).slice(0,3)' + String("+'-'+") +'CalenderSelectedYear | lowercase">' +
                        '<div class="col s3 padding5pxtb whitespace_nowrap">{{ x.dtime }}</div>' +
                        '<div class="col s1">' +
                        '<div class="h100per w2px grey lighten-2 relative">' +
                        '<i class="material-icons absolute wh100 point-flex f10px grey-text text-lighten-2">circle</i> ' +
                        '</div> </div>' +
                        '<div class="col s8 alignv_s text_ellipse1lines">{{ x.cardname }}  </div>' +
                        '</a>' +
                        '<div class="anses wh100">' +
                        '<div class="wh100 point-flex f15px relative">' +
                        '<img src="../workplace_resfile/images/listingsplash.png" loading="lazy" class="wh100 opacity_p1 absolute-im topleft0px coversize op_bottom">' +
                        '<span class="relative z1">  No Task</span>' +
                        '</div>  </div>  </div>  </div>  </div>' +
                        '<div class="back_flip">' +
                        '<div class="white wh100 d-flex flex_col ">' +
                        '<div class="d-flex alignv padding10px5px stickytop  white mb10px">' +
                        '<a href="#!" class="box35px mw35px circle waves-effect material-icons blue-text  point-flex" ng-click="todaytaskView  = false">date_range</a>' +
                        '<div class="bold_ex f25px   center-align fg1 text-capitalize"><span ng-repeat="months in CalenderMonths" ng-if="months.monthNo == CalenderSelectedMonth"> {{ months.monthName }}</span> {{ CalenderSelectedYear }}</div>' +
                        '<span class="mw35px"></span>' +
                        '</div>' +
                        '<div class="fg1 overflow_auto">' +
                        '<div class="grey-text text-darken-1 bold mb10px">' +
                        '<div ng-repeat="week in CalenderDays">' +
                        '<div ng-repeat="days in CalenderDays[$index] track by $index">' +
                        '<div class="row mb0-im d-flex" ng-repeat="x in  foldertaskdetails" ng-if="x.ddate == days' + String("+'-'+") + ' GetCalenderMonthProp(CalenderSelectedMonth).slice(0,3)' + String("+'-'+") +'CalenderSelectedYear | lowercase"> ' +
                        '<div class="col s2 padding5pxtb center-align">' +
                        '<div class="f20px bold_ex">{{ days }}</div>' +
                        '<div class="f13px bold4 text-uppercase">{{ GetCalenderWeekday(CalenderSelectedMonth, days, CalenderSelectedYear).slice(0, 3) }}</div>' +
                        '</div>' +
                        '<div class="col s1">' +
                        '<div class="h100per w2px grey lighten-2 relative">' +
                        '<i class="material-icons absolute w100-im box50px point-flex f10px grey-text text-lighten-2">circle</i>' +
                        '</div></div>' +
                        '<div class="col s9 alignv_s">' +
                        '<a href="#taskboardSingleTask" parenttaskid="0" clickon="GetAllTask({{y.taskcardid}},undefined,' + String("'CardInfo'") + ')" class="modal-trigger waves-effect padding10px d-flex alignv   brds5px mb10px" ng-repeat="y in  foldertaskdetails" ng-if="y.ddate == days' + String("+'-'+") + 'GetCalenderMonthProp(CalenderSelectedMonth).slice(0,3)' + String("+'-'+") +'CalenderSelectedYear | lowercase" ng-class="{' + String("'red white-text'") + ': y.pastdue==1,' + String("'grey lighten-4 black-text'") + ': y.pastdue==0}">' +
                        '<div class="fg1 text_ellipse1lines"> {{ y.cardname }} </div>' +
                        '<span class="ml5px">{{ y.dtime }}</span>' +
                        '</a>' +
                        '</div> </div>  </div> </div> </div>  </div>  </div> </div>  </div>  </div>');
                              
                    $compile(ele.contents())(scope);
                }

            }
        }
    }


});
 
app.controller('taskboardMainCtrl', function ($scope, $interval, reqaction, $timeout, $http, $compile, $q) {

    $scope.SortOption = [{ id: "0", name: " Status " },{ id: "1", name: "Task Name " },{ id: "2", name: "Assignees" },   { id: "3", name: " Priority " },   { id: "4", name: "Due Date" },  { id: "5", name: " Start Date " },   { id: "6", name: "Date Created " },  { id: "7", name: "Date Updated " }, { id: "8", name: "Date closed " },   { id: "9", name: " Time Tracked " },  { id: "10", name: " Time Estimate " },  { id: "11", name: " ID" },  { id: "12", name: " Index" }]
    $scope.ComValuer = undefined;
    $scope.ComValuerUpdate = function (v) { $scope.ComValuer = v; }
    $scope.folderListView = "1";
    $scope.TemptaskactivityidUpdate = function (v) { $scope.Temptaskactivityid = v }
 
    $scope.FolderMainViewname = function (val) {
        val = (val == undefined) ? parseInt($scope.folderListView) : val
        switch (val) {
            case 1:
                val = "Board View"
                break;
            case 2:
                val = "List View"
                break;
            case 3:
                val = "Box View"
                break;
            case 4:
                val = "Gantt View "
                break;
            case 5:
                val = "Calender View"
                break;
        }
        return val
    }
    $scope.blankcommas = ' ';
      $scope.assignValue = function (assignparato, assignval) {
        assignparato = assignval
    }

    $scope.countLoop = function (countvalue, start) {
        if (start == undefined) {
            start = 0
          }
      var x = []
        for (var i = 0; i <= parseInt(countvalue) + parseInt(start); i++) {
            if (i >= start) {
                x.push(i)
            }

        }
        return x
    }


    $scope.rightsidepanelToggle = function (val) {
        $scope.rightsidepanel = val
    }
    $scope.rightsidepanel = false;
    $scope.leftsidemenuToggle = function (val) {
        $scope.leftsidemenu = val
    }
    $scope.leftsidemenu = false;
    $scope.TaskShorting = currentSortOption;
    $scope.WindowWidth = $(window).width();
    if ($scope.WindowWidth > 769) {
        $scope.dsk = true
        dsk = true
        $scope.mob = false
        mob = false
    } else {
        $scope.dsk = false
        dsk = false
        $scope.mob = true
        mob = true
    }
    $scope.dataScaleSelection = CurrentDateScaleGnatt;
    $scope.datescale = [{ "name": "Hour", "value": "0" }, { "name": "Day", "value": "1" }, { "name": "Week", "value": "2" }, { "name": "Month", "value": "3" }, { "name": "Year", "value": "4" }]
    $scope.TaskShortingVal = [{ "shortingvalue": "0", "shortingname": "List" }, { "shortingvalue": "1", "shortingname": "Status" }, { "shortingvalue": "2", "shortingname": "Assignee" },/* { "shortingvalue": "3", "shortingname": "Tags" },*/ { "shortingvalue": "3", "shortingname": "Due date" }, { "shortingvalue": "4", "shortingname": "Custom Field" }]
    // calender { "monthNo": "1", "monthName": "March" }


    $scope.CommaStringCreater = function (copyno, type, copyitem, seprator) {
        var x = CommaStringCreater(copyno, type, copyitem, seprator);
        return x;
    }
    $scope.parseInt = parseInt
     $scope.ArrayUpdateScope = function (obj) {
        if (obj.ev.currentTarget.checked == true) {
            obj.arr.push(obj.pv)
        } else if (obj.ev.currentTarget.checked == false) {

            var indexitem = obj.arr.filter(function (item) {
                if (item == obj.pv) {
                    return item;
                }
            });
            var rindex = obj.arr.indexOf(indexitem[0])
            obj.arr.splice(rindex, 1);
        }



    }
    $scope.Stringto = function (x) {
        return "'" + x + "'";
    }
     $scope.GetFilterValue = function (array, thisfind, onthis, boolean) {
        if (thisfind == 'rer') {
            var x = 9
        }
        $scope.filvalue = array.filter(function (item) {
            var x = Object.keys(item);
            var y = x.filter(function (item) {
                return (item == thisfind);
            });
            var objindexval = x.indexOf(y[0])
            var val = Object.values(item);
            if (thisfind == 'own') {
                if (item == onthis) {
                    return item
                };
            } else {
                if (val[objindexval] == onthis) {
                    return item
                };
            }

        });

        var z;
        if (boolean == true) {
            if ($scope.filvalue[0] == undefined) {
                z = false
            } else {
                z = true

            }
        } else {
            z = $scope.filvalue[0]
        }

        return z
    };
    $scope.GetEleInfo = function (ele) {
        var x = {
            length: $(ele).length
        }
        return x
    }
    $scope.GetDTString = function (format) {
        var dateobj = new Date()
        if (format == "obj") {
            
            var x = {
                d : dateobj.getDate(),
                dd :  (dateobj.getDate() < 10) ? "0" + dateobj.getDate() : dateobj.getDate(),
                MM: $scope.GetCalenderMonthProp(dateobj.getMonth()),
                Mm : $scope.GetCalenderMonthProp(dateobj.getMonth()).slice(0, 3),
                yy : dateobj.getFullYear(),
                time : dateobj.toLocaleTimeString(),
            }
            return x

        } else {
            return new Date().toLocaleString();
        }
       
    }
    $scope.CalenderMonths = [{ "monthNo": "0", "monthName": "January", "color": "#7e57c2" }, { "monthNo": "1", "monthName": "February", "color": "#1976d2" }, { "monthNo": "2", "monthName": "March", "color": "#00838f" }, { "monthNo": "3", "monthName": "April", "color": "#c41c00" }, { "monthNo": "4", "monthName": "May", "color": "#8d6e63" }, { "monthNo": "5", "monthName": "June", "color": "#757575" }, { "monthNo": "6", "monthName": "July", "color": "#4b830d" }, { "monthNo": "7", "monthName": "August", "color": "#c60055" }, { "monthNo": "8", "monthName": "Septemper", "color": "#aa00ff" }, { "monthNo": "9", "monthName": "October", "color": "#c53d13" }, { "monthNo": "10", "monthName": "November", "color": "#1c313a" }, { "monthNo": "11", "monthName": "December", "color": "#140078" }]
    $scope.weekdays = [{ "dayNo": "0", "dayName": "Sunday" }, { "dayNo": "1", "dayName": "Monday" }, { "dayNo": "2", "dayName": "Tuesday" }, { "dayNo": "3", "dayName": "Wednesday" }, { "dayNo": "4", "dayName": "Thursday" }, { "dayNo": "5", "dayName": "Friday" }, { "dayNo": "6", "dayName": "Saturday" },]
    $scope.GetCalenderMonthProp = function (month, type, monthtype) {
        var x, y;

        $scope.MonthRetVal = $scope.CalenderMonths.filter(function (item) {
            if (type == "color") {
                if (monthtype == 'short') {
                    if (item.monthName.slice(0, 3).toLowerCase() == month.toLowerCase()) {
                        x = item.color
                    };
                } else {
                    if (item.monthNo == month) {
                        x = item.color
                    };
                }
            } else {
                if (item.monthNo == month) {

                    x = item.monthName
                };
            }

        });

        return x
    }
    $scope.GetCalenderWeekday = function (month, day, year) {
        var dayno = new Date(parseInt(month) + 1 + " " + day + "," + year).getDay();
        $scope.weday = $scope.weekdays.filter(function (item) {
            if (item.dayNo == dayno) {
                return item
            };
        });
        return $scope.weday[0].dayName
    }
    $scope.CalenderYear = []
    $scope.CalenderSelectedMonth = new Date().getMonth();
    $scope.CalenderSelectedYear = new Date().getFullYear();
    $scope.CalenderCurrentMonth = new Date().getMonth();
    $scope.CalenderCurrenrtYear = new Date().getFullYear();
    $scope.CalenderCurrenrtDay = new Date().getDate();
    var loopcount = $scope.CalenderSelectedYear;
    $scope.CalenderYearLoop = function (type) {
        if (type == undefined) {
            type = "+"
        } else if (type == 0) {
            loopcount = new Date().getFullYear();
            $scope.CalenderSelectedYear = new Date().getFullYear();;
        }
        $scope.CalenderYear = [];
        if (type == "+" || type == 0) {
            for (var i = 0; i < 16; i++) {
                var x = loopcount + i;
                $scope.CalenderYear.push(x);
                if (i == 15) {
                    loopcount = x
                }
            }
        } else if (type == "-") {
            for (var i = 0; i < 16; i++) {
                var x = loopcount - i;
                if (x != 0) {
                    $scope.CalenderYear.push(x);
                } else {
                    i == 16
                    loopcount = x
                }
                if (i == 15) {
                    loopcount = x
                }
            }
        }
    }
    $scope.CalenderYearLoop();
    $scope.CalenderMonthSelection = function (month) {
        $scope.CalenderSelectedMonth = month;
        $scope.CalenderdateDays()
    }
    $scope.CalenderYearSelection = function (year) {
        $scope.CalenderSelectedYear = year
        $scope.CalenderdateDays()
    }
    $scope.CalenderDays = [];
    $scope.CurrentWeekDay = new Date().getDay();
    $scope.CurrentDate = new Date().getDate();
    $scope.CalenderdateDays = function () {
        var dateString = parseInt($scope.CalenderSelectedMonth) + parseInt(1) + " 1," + $scope.CalenderSelectedYear
        var weekdayNo = new Date(dateString).getDay();
        var monthHaveDay = 32;
        if ($scope.CalenderSelectedMonth == 3 || $scope.CalenderSelectedMonth == 5 || $scope.CalenderSelectedMonth == 8 || $scope.CalenderSelectedMonth == 10) {
            monthHaveDay = 31;
        } else if ($scope.CalenderSelectedMonth == 1) {
            var y = $scope.CalenderSelectedYear
            var leapYear = new Date(y, 1, 29).getDate();
            if (leapYear == 29) {
                monthHaveDay = 30;
            } else {
                monthHaveDay = 29;
            }

        }
        $scope.CalenderDays = [];
        var daycount = 1;
        var totalDays = 31;
        for (var i = 0; i < 7; i++) {
            var dayArray = []
            for (var j = 0; j < 7; j++) {
                if (j >= weekdayNo || i != 0) {
                    dayArray.push(daycount);
                    daycount++
                    if (daycount == monthHaveDay) {
                        j = 7
                        i = 7
                        $scope.CalenderDays.push(dayArray);
                    }
                    if (j == 6) {
                        $scope.CalenderDays.push(dayArray);

                    }
                }
                else {
                    dayArray.push("");
                }
            }
        }
    }
    $scope.CalenderdateDays();
    $scope.OndaySelection = new Date().getDate();
    $scope.OndaySelect = function (day) {
        $scope.OndaySelection = day;

    }


    //$(document).on("mousemove", ".GnatttaskSchedulepoint", function (event) {
    //    var pos = $(this).get(0).getBoundingClientRect();
    //    var mx = event.clientX - $(".gnatttaskPointChooser").width()/2
    //    $(".gnatttaskPointChooser").css({ "top": pos.top + "px", "left": mx + "px" })
    //    $(".gnatttaskPointChooser").show();
    //});
    //$(document).on("click", ".GnatttaskSchedulepoint:not(.scheduled)", function (event) {
    // var   gnattpointHtml = $(".gnatttaskPointed").get(0).outerHTML;
    //    var pos = $(this).get(0).getBoundingClientRect();
    //    $(".gnatttaskPointedBox").append(gnattpointHtml);
    //    $(".gnatttaskPointed").removeClass("hide")
    //    $(".gnatttaskPointed").css({ "top": pos.top + "px", "left": pos.left + "px" })

    //});
    //$(document).on("mouseover", ".GnatttaskSchedulepoint", function (event) {
    //    var pos = $(this).get(0).getBoundingClientRect();
    //    var posbody = $(this).closest(".GnatttaskSchedulebox").get(0).getBoundingClientRect();
    //    $(".gnatttaskChoosedrow").css({ "top": pos.top + "px", "left": posbody.left + "px", "width": $(this).closest(".GnatttaskSchedulebox").width() + "px" });
    //    $(".gnatttaskChoosedrow").show();


    //});
    //$(document).on("mouseleave", ".GnatttaskSchedulepoint", function (event) {
    //   $(".gnatttaskChoosedrow").hide();
    //    $(".gnatttaskPointChooser").hide();

    //});
    //binding js
    $scope.loginids = function () {

        loginfeedchannelid = $("#user_FeedChannelID").val();
        feedchannelid = $(".SelectResponsePageGroup").attr("FeedChannel_ID");
        if (feedchannelid == undefined) {
            feedchannelid = loginfeedchannelid //loginfeedchannelid //'41798' '2144'
        }

    }
    $scope.FLselctionFun;


    $scope.taskviewdetailsRecords = {
        DisplayCustomIDFieldsList: undefined,

        update: false
    }
    var wviewupdateload = 0
    $scope.$watchGroup(['taskviewdetailsRecords', 'TaskShorting'], function () {

        if (wviewupdateload == 1) {
            $scope.taskviewdetailsRecords.update = true;
        }
        wviewupdateload = 1


    });
    $scope.taskviewdetails = []
    $scope.TaskViews = function (dataobj, retfn) {

        dataobj.TaskViewTypeID = $scope.folderListView;

        if (notblank(dataobj.TaskViewName) == true) {
            if (dataobj.TaskViewName == 'all' || dataobj.TaskViewName == 'ownview') {
                $ownview = (dataobj.TaskViewName == 'ownview') ? true : false
                dataobj.TaskViewName = ''

            }
            if (dataobj.DisplayCustomIDFieldsList != undefined) {
                dataobj.DisplayCustomIDFieldsList = dataobj.DisplayCustomIDFieldsList.toString();
            }

            dataobj.displaycustomfieldidlist = (dataobj.displaycustomfieldidlist != undefined) ? dataobj.displaycustomfieldidlist.toString() : undefined;
            if (dataobj.ActionType == "update") {
                dataobj.DisplayCustomIDFieldsList = ($scope.taskviewdetailsRecords.DisplayCustomIDFieldsList == undefined) ? '' : $scope.taskviewdetailsRecords.DisplayCustomIDFieldsList.toString();
                dataobj.GroupOnID = $scope.TaskShorting;
                dataobj.GroupOnCustomFieldID = ($scope.ExCusChangeSelectionObj == undefined) ? '' : $scope.ExCusChangeSelectionObj.value
                dataobj.ActionType = "Insert"
            }
            var actionpath = '/workplace/TaskViews'

            if (["Insert", "Get", "Delete"].includes(dataobj.ActionType)) {

                if (dataobj.ActionType == "Delete" && $scope.CurrentSelectChooseView == dataobj.TaskViewName) {
                    $scope.CurrentSelectChooseView = ""
                }

               $http({
                    url: actionpath,
                    method: "POST",
                    params: dataobj
                }).then(function mySuccess(response) {
                    if (dataobj.ActionType == "Get") {
                        if ($ownview == true) {
                            $scope.taskviewOwndetails = $.parseJSON(response.data.ActionResult.result).table[0]
                        } else {
                            var l;
                            $scope.taskviewdetails = $.parseJSON(response.data.ActionResult.result).table;
                            if (dataobj.TaskViewName != '') {
                                if ($scope.taskviewdetails[0].displaycustomfieldidlist != undefined && $scope.taskviewdetails[0].displaycustomfieldidlist != "") {
                                    $scope.taskviewdetails[0].displaycustomfieldidlist = $scope.taskviewdetails[0].displaycustomfieldidlist.split(",")
                                }
                                else {
                                    $scope.taskviewdetails[0].displaycustomfieldidlist = []
                                }
                                $scope.taskviewdetails[0].DisplayCustomIDFieldsList = $scope.taskviewdetails[0].displaycustomfieldidlist
                                $scope.taskviewdetailsRecords.DisplayCustomIDFieldsList = $scope.taskviewdetails[0].displaycustomfieldidlist
                                $scope.TaskShorting = $scope.taskviewdetails[0].groupon
                                if ($scope.TaskShorting == 4) {
                                    $scope.ViewGroupCustomfieldid = $scope.taskviewdetails[0].groupcustomfieldid
                                } else {
                                    $scope.ViewGroupCustomfieldid = undefined
                                }

                                l = $scope.taskviewdetails[0];
                            }
                        }
                    }
                    actionreturnFns(retfn, "true", l);
                }, function myError(response) {
                    actionreturnFns(retfn, "false");
                });
            }
        }
        else {
            var x;
            if (dataobj.ActionType == "Insert") {
                x = {
                    DisplayCustomIDFieldsList: (dataobj.DisplayCustomIDFieldsList == undefined) ? [] : dataobj.DisplayCustomIDFieldsList,
                }
                $scope.taskviewdetailsRecords = []
                $scope.taskviewdetailsRecords.DisplayCustomIDFieldsList = x.DisplayCustomIDFieldsList;
            } else {
                x = {
                    DisplayCustomIDFieldsList: ($scope.taskviewdetailsRecords.DisplayCustomIDFieldsList == undefined) ? [] : $scope.taskviewdetailsRecords.DisplayCustomIDFieldsList
                }


            }

            $scope.taskviewdetails = [];
            $scope.taskviewdetails.push(x);
            actionreturnFns(retfn, "true", $scope.taskviewdetails[0]);
            //  $scope.taskviewdetailsRecords.update = true
        }


    }
    
    $scope.GetFeedChannelDDetails = function (obj, retfn) {
        obj.async = (obj.async == undefined) ? true : obj.async;
        $.ajax({
            type: "GET",
            url: "/workplace/crm_feed_Get_FeedChannel_Details",
            data: { EntityFeedChannelID: obj.id },
            async:obj.async,
            success: function (response) {
                $scope.$apply(function () {
                    $scope.FeedChannelDDetails = response[0]
                });
                actionreturnFns(retfn, "true");
            },
            error: function (data) {
                actionreturnFns(retfn, "false");
                errortoast("Unexpected Error 242UJ8")}

        });
        
        }
    $scope.taskboardfolderAction = function (dataobj, retfn) {
        var actionpath = '/workplace/TaskboradCreateFolder'
        if (dataobj.ActionType == "Insert") {
            $http({
                url: actionpath,
                method: "POST",
                params: dataobj
            }).then(function mySuccess(response) {
                actionreturnFns(retfn, "true", response.data);
            }, function myError(response) {
                actionreturnFns(retfn, "false");

            });
        }
        else if (["Save As Template", "Delete Template", "get Template", "Copy from Template", "Copy Lists from Template", "delete", "mark deleted", "Restore deleted"].includes(dataobj.ActionType)) {
            $http({
                url: actionpath,
                method: "POST",
                params: dataobj
            }).then(function mySuccess(response) {
                if (dataobj.ActionType == "get Template") {
                    if (dataobj.TaskFolderID == 0) {
                        $scope.AllFLTemplate = $.parseJSON(response.data.ActionResult.result).table
                    } else {
                        $scope.FLTemplate = $.parseJSON(response.data.ActionResult.result).table[0]
                    }
                }
                else if (["delete", "mark deleted", "Restore deleted"].includes(dataobj.ActionType)) {


                    $scope.DelFolderIDIndex = $scope.Allfolderdetails.filter(function (item) {
                        return (item.taskfolderid == dataobj.TaskFolderID);
                    });
                    if (dataobj.ActionType == "mark deleted") {
                        $scope.DelFolderIDIndex[0].deleted = true;
                        var indexofdelFolderele = $scope.Allfolderdetails.indexOf($scope.DelFolderIDIndex[0])
                        $scope.Allfolderdetails.splice(indexofdelFolderele, 1);
                        $scope.Allfolderdetails.push($scope.DelFolderIDIndex[0]);



                    } else if (dataobj.ActionType == "delete") {
                        var indexofdelFolderele = $scope.Allfolderdetails.indexOf($scope.DelFolderIDIndex[0])
                        $scope.Allfolderdetails.splice(indexofdelFolderele, 1);
                    }
                    else if (dataobj.ActionType == "Restore deleted") {
                        $scope.DelFolderIDIndex[0].deleted = false;
                        var indexofdelFolderele = $scope.Allfolderdetails.indexOf($scope.DelFolderIDIndex[0])
                        $scope.Allfolderdetails.splice(indexofdelFolderele, 1);
                        $scope.Allfolderdetails.push($scope.DelFolderIDIndex[0]);

                    }

                    $scope.AllfolderdetailsTrash = $scope.Allfolderdetails.filter(function (item) {
                        return (item.deleted == false || item.deleted == null);
                    });
                    if ($scope.Allfolderdetails.length == 0) {
                        $scope.folderdetails = []
                        $(".modal").modal("close")
                    }
                    if ($scope.AllfolderdetailsTrash.length == 0) {
                        $(".modal").modal("close")
                    }

                }
                actionreturnFns(retfn, "true");
            }, function myError(response) {
                actionreturnFns(retfn, "false");
            });
        }

    }


    $scope.taskboardfolderdetails = function (ActionType, TaskFolderID, refn, myFolderboard) {
        if (myFolderboard == true) {
            $scope.loginids();
        }
        $http.get("/workplace/ResponseTaskboardFolder?ActionType=" + ActionType + "&LoginFeedChannelID=" + loginfeedchannelid + "&FeedChannelID=" + feedchannelid + "&WorkSpaceID=0&SpaceID=0&TaskFolderID=" + TaskFolderID).then(function (response) {
            if (TaskFolderID == 0) {

                $scope.Allfolderdetails = $.parseJSON(response.data.ActionResult.result).table;
                $scope.AllAssignfolderdetails = $.parseJSON(response.data.ActionResult.result).table1;
                actionreturnFns(refn, "true")
            }
            else {
                $scope.folderdetails = $.parseJSON(response.data.ActionResult.result).table[0];
                if ($scope.folderdetails == undefined) {
                    $scope.folderdetails = []
                } else {

                    currentTempIdDefault = $scope.folderdetails.taskactivitystatustemplateid
                    currentTempId = currentTempIdDefault
                    actionreturnFns(refn, "true");
                }
            }

        });
    }
    $scope.TaskBoardFolderListAction = function (obj, retfn, recordtype, changefn) {
                
        if (obj.Action == "Insert") {
            
            var res = reqaction.httpsreq(obj)
            if (res.sts == true) {

                $scope.TaskBoardFolderListAction(Object.assign(obj,{ Action: "get", TaskListID: res.data.table[0] }))

                donetoast("Folder List is created successfully")
            }
        }
        else if (obj.Action == "get") {
            debugger
            obj.async = false
            var res = reqaction.httpsreq(obj)
            if (res.table.length > 0) {
                $scope.folderlistdetails;
                if (obj.TaskListID == 0) {
                    if (changefn != undefined) {
                        $scope.folderlistchange = changefn
                    }
                    $scope.folderlistdetails = res.table
                }
                else if (recordtype == "single") {
                    $scope.folderMylistdetails = res.table[0]
                }
                else {

                    if ($scope.folderlistdetails != undefined) {
                        $scope.folderlistdetails.push(res.table[0]);

                    } else {
                        setTimeout(function () { errortoast("Unexpected Issue   (8762)") }, 100)
                    }
                }
            } else {
                 // alert("23321")
            }
                
                


            
        }
    }
    $scope.TbListGet = function (obj) {
        var res = reqaction.httpsreq(TbObjs(Object.assign({ Action: 'get', Actionid: 'taskboardList' }, obj)));
        if (res.sts == true) {
            debugger
            if (obj.TaskListID == 0) {
                $scope.$apply(function () {

                    $scope.folderlistdetails = res.data.table
                })
                
            }
        }
    }
    $scope.TbListDel = function (obj) {
        confirmtoast("Do you want delete <mark><b>  " + obj.ListName + " </b></mark> List ?", { icon: '<i class="material-icons red-text">delete</i>', truebtn: { class: 'red', text: 'Delete' }, falsebtn: { text: 'Decline' } }).then(function (value) {
            if (value == true) {
                statustoast("List is deleting ...")
                var res = reqaction.httpsreq(TbObjs(Object.assign({ Action: 'Delete', Actionid: 'taskboardList' }, obj)));
                if (res.sts == true) {
                    $scope.TbListGet({ TaskListID: 0, TaskFolderID: obj.TaskFolderID })
                    donetoast("Deleted Successfully")

                } else {
                    warningtoast("02122")
                }
            }
        })

    }
   

    $scope.TaskTimervalues = {
        btnaction: "'start'",
        listID: null,
        taskID: null,
        SessionUpdateType: null,
        taskname: null,
    }
    $scope.TaskBoardFolderTaskAction = function (dataobj, retfn, recordtype, recordValue) {
        debugger
        var actionpath = "/workplace/TaskboardAction" //------
        if (dataobj.Action == "Time Task" || dataobj.Action == "updateobj") {
            if (notblank(dataobj.SessionDateTime) == false) {
                dataobj.SessionDateTime = $scope.GetDTString();
            }

            $scope.TaskTimervalues.SessionUpdateType = dataobj.SessionUpdateType.updatevalue
            $scope.TaskTimervalues.btnaction = dataobj.SessionUpdateType.btnaction
            $scope.TaskTimervalues.taskID = dataobj.TaskCardID
            $scope.TaskTimervalues.listID = dataobj.TaskListID
            $scope.TaskTimervalues.taskname = dataobj.SessionUpdateType.taskname
            $scope.TaskTimervalues.listname = dataobj.SessionUpdateType.listname
            $scope.TaskTimervalues.foldername = dataobj.SessionUpdateType.foldername
            dataobj.SessionUpdateType = dataobj.SessionUpdateType.updatevalue
            if (dataobj.ActionType == "updateobj") {

                $scope.$apply(function () {
                    $scope.TaskTimervalues = $scope.TaskTimervalues
                });

            }

        }
        var Stingobj = { obj: JSON.stringify(dataobj) }
        if (["Insert", "Set Start Date", "Set Due Date", "Set Actual Start", "Set Actual End", "Time Task"].includes(dataobj.Action)) {

            $http({
                url: actionpath,
                method: "POST",
                params: Stingobj
            }).then(function mySuccess(response) {
                actionreturnFns(retfn, "true", response.data)
            }, function myError(response) {
                actionreturnFns(retfn, "false")
            });
        }
        else if (dataobj.Action == "get") {
            $http({
                url: actionpath,
                method: "GET",
                params: Stingobj
            }).then(function mySuccess(response) {
                var dat = null;
                $scope.foldertaskdetails;

                if (dataobj.TaskCardID == 0) {
                    if (currentParentTaskCardID == 0) {
                        if (recordtype == "assignedTask") {
                            $scope.folderAssignedTaskdetails = $.parseJSON(response.data.ActionResult.result).table;

                        } else {
                            $scope.foldertaskdetails = []
                            $scope.foldertaskdetails = $.parseJSON(response.data.ActionResult.result).table;
                            $scope.foldertasklistCountInfo = $.parseJSON(response.data.ActionResult.result).table1;
                            if (recordtype == "onchange") {
                                $scope.folderTaskchange = recordValue
                            }


                        }
                        console.log($scope.foldertaskdetails);
                    }
                    else {
                        $scope.subtask = $.parseJSON(response.data.ActionResult.result).table;
                        for (var i = 0; i < $scope.subtask.length; i++) {
                            $scope.subtasklistedItems = $scope.foldertaskdetails.filter(function (item) {
                                return (item.parenttaskcardid == $scope.subtask[i].parenttaskcardid);
                            });
                            var indexofsubtaskele = $scope.foldertaskdetails.indexOf($scope.subtasklistedItems[0])
                            if (indexofsubtaskele != -1) {
                                $scope.foldertaskdetails.splice(indexofsubtaskele, 1);
                            }

                            if (i == $scope.subtask.length - 1) {
                                for (var i = 0; i < $scope.subtask.length; i++) {
                                    $scope.foldertaskdetails.push($scope.subtask[i]);
                                }


                            }

                        }
                        $scope.folderSubtasklistCountInfo = $.parseJSON(response.data.ActionResult.result).table1
                    }
                    $scope.AlltaskAssignFriends = $.parseJSON(response.data.ActionResult.result).table2;


                }
                else {
                    if (recordtype == "assignfriends") {
                        $scope.taskAssignFriends = $.parseJSON(response.data.ActionResult.result).table2;
                        $scope.CheckedDataOfBindFriends = null;
                        $scope.CheckedDataOfBindFriends = $.parseJSON(response.data.ActionResult.result).table2;
                    }

                    else {
                        $scope.singleTaskDATA = $.parseJSON(response.data.ActionResult.result).table[0];
                        if ($scope.singleTaskDATA != undefined) {
                            if (recordtype == "CardInfo") {
                                $scope.singleTask = $scope.singleTaskDATA
                            }
                            else {
                                $scope.singleTaskInfoHold = $scope.singleTaskDATA

                                $scope.listedItems = $scope.foldertaskdetails.filter(function (item) {
                                    return (item.taskcardid == $scope.singleTaskInfoHold.taskcardid && item.taskfolderid == $scope.singleTaskInfoHold.taskfolderid);
                                });
                                if ($scope.listedItems.length == 0) {
                                    $scope.foldertaskdetails.push($scope.singleTaskInfoHold);
                                }
                                else {
                                    var indexofele = $scope.foldertaskdetails.indexOf($scope.listedItems[0])
                                    $scope.foldertaskdetails.splice(indexofele, 1);
                                    $scope.foldertaskdetails.push($scope.singleTaskInfoHold);
                                }
                                $scope.foldertasklistCountInfo = $.parseJSON(response.data.ActionResult.result).table1


                            }
                        } else {
                            setTimeout(function () { errortoast("Unexpected Issue (907449)") }, 10)
                        }
                    }
                }
                actionreturnFns(retfn, "true", JSON.stringify($scope.foldertaskdetails))
            }, function myError(response) {
                actionreturnFns(retfn, "false")


            });
        }

        else if (dataobj.Action == "Delete") {
            $http({
                url: actionpath,
                method: "POST",
                params: Stingobj
            }).then(function mySuccess(response) {
                $scope.DeleteTaskId = $scope.foldertaskdetails.filter(function (item) {
                    return (item.taskcardid == dataobj.TaskCardID && item.taskfolderid == dataobj.TaskFolderID && item.tasklistid == dataobj.TaskListID);
                });
                var indexofDeleteTask = $scope.foldertaskdetails.indexOf($scope.DeleteTaskId[0])
                $scope.foldertaskdetails.splice(indexofDeleteTask, 1);
                actionreturnFns(retfn, "true")
            }, function myError(response) {
                actionreturnFns(retfn, "false")
            });
        }
        else if (dataobj.Action == "Get Custom Fields") {
            $http({
                url: actionpath,
                method: "POST",
                params: Stingobj
            }).then(function mySuccess(response) {
                //all uuuuuuuuu
                if (dataobj.TaskCardID == 0) {
                    $scope.cardsCustomFieldsVal = $.parseJSON(response.data.ActionResult.result).table;
                } else if (typeof dataobj.TaskCardID === 'number') {
                    $scope.singlecardsCustomFieldsVal = $.parseJSON(response.data.ActionResult.result).table;
                } else if (dataobj.TaskCardID == "clean") {
                    $scope.singlecardsCustomFieldsVal = [];
                }



                actionreturnFns(retfn, "true")
            }, function myError(response) {
                actionreturnFns(retfn, "false")
            });
        }
        else if (["Update Status", "Assign Task", "Move Task", "Copy Task", "Insert Custom Fields", "Add to Lineup", "Set Priority", "Get Priority", "Remove From Lineup", "Get Time Task", "Get Previous Session","Task Exists"].indexOf(dataobj.Action) != -1) {
            $http({
                url: actionpath,
                method: "POST",
                params: Stingobj
            }).then(function mySuccess(response) {
                if (dataobj.ActionType == "Get Time Task") {
                    $scope.TasktimerTodaytime = $.parseJSON(response.data.ActionResult.result).table[0];
                    $scope.TasktimerTotaltime = $.parseJSON(response.data.ActionResult.result).table1[0];
                    $scope.TasktimerHistory = $.parseJSON(response.data.ActionResult.result).table2;
                    $scope.TasktimerTimerecord = $.parseJSON(response.data.ActionResult.result).table3;
                    $scope.TasktimerAssignerdetails = $.parseJSON(response.data.ActionResult.result).table4;

                    $scope.TasktimerTotalBreaktime = {
                        tseconds: "00",
                        tminutes: "00",
                        thours: "00"
                    }
                    var scount = $scope.TasktimerTodaytime.tseconds
                    var mcount = $scope.TasktimerTodaytime.tminutes
                    var tthours = $scope.TasktimerTodaytime.thours
                    var tscount = $scope.TasktimerTotaltime.tseconds
                    var tmcount = $scope.TasktimerTotaltime.tminutes
                    var ttthours = $scope.TasktimerTotaltime.thours
                    var bscount = $scope.TasktimerTotalBreaktime.tseconds
                    var bmcount = $scope.TasktimerTotalBreaktime.tminutes
                    var btthours = $scope.TasktimerTotalBreaktime.thours
                    $scope.TasktimerTodaytime.tseconds = $scope.digitConverter($scope.TasktimerTodaytime.tseconds);
                    $scope.TasktimerTodaytime.tminutes = $scope.digitConverter($scope.TasktimerTodaytime.tminutes);
                    $scope.TasktimerTodaytime.thours = $scope.digitConverter($scope.TasktimerTodaytime.thours);
                    $scope.TasktimerTotaltime.tseconds = $scope.digitConverter($scope.TasktimerTotaltime.tseconds);
                    $scope.TasktimerTotaltime.tminutes = $scope.digitConverter($scope.TasktimerTotaltime.tminutes);
                    $scope.TasktimerTotaltime.thours = $scope.digitConverter($scope.TasktimerTotaltime.thours);

                    var taktimerInterval = $interval(function () {
                        if ($scope.TaskTimervalues.SessionUpdateType == 0) {
                            bscount = 0;
                            if (scount >= 60) {
                                scount = 0;
                                $scope.TasktimerTodaytime.tseconds = "00"
                                $scope.TasktimerTodaytime.tminutes = $scope.digitConverter(mcount++);
                                if (mcount >= 60) {
                                    mcount = 0
                                    $scope.TasktimerTodaytime.tminutes = "00"
                                    $scope.TasktimerTodaytime.tthours = $scope.digitConverter(tthours++);
                                }
                            }
                            if (tscount >= 60) {
                                tscount = 0;
                                $scope.TasktimerTotaltime.tseconds = "00"
                                $scope.TasktimerTotaltime.tminutes = $scope.digitConverter(tmcount++);
                                if (tmcount >= 60) {
                                    tmcount = 0
                                    $scope.TasktimerTotaltime.tminutes = "00"
                                    $scope.TasktimerTotaltime.tthours = $scope.digitConverter(ttthours++);
                                }
                            }

                            $scope.TasktimerTodaytime.tseconds = $scope.digitConverter(scount++)
                            $scope.TasktimerTotaltime.tseconds = $scope.digitConverter(tscount++)


                        }
                        else if ($scope.TaskTimervalues.SessionUpdateType == 1) {
                            if (bscount >= 60) {
                                bscount = 0;
                                $scope.TasktimerTotalBreaktime.tseconds = "00"
                                $scope.TasktimerTotalBreaktime.tminutes = $scope.digitConverter(bmcount++);
                                if (bmcount >= 60) {
                                    bmcount = 0
                                    $scope.TasktimerTotalBreaktime.tminutes = "00"
                                    $scope.TasktimerTotalBreaktime.tthours = $scope.digitConverter(btthours++);
                                }
                            }
                            $scope.TasktimerTotalBreaktime.tseconds = $scope.digitConverter(bscount++)
                        }

                        else { $interval.cancel(taktimerInterval) }



                    }, 1000);
                    actionreturnFns(retfn, "true")
                }
                else if (dataobj.Action == "Get Previous Session") {
                    $scope.TasktimerPreviousSession = $.parseJSON(response.data.ActionResult.result).table[0];
                    $retdata = $scope.TasktimerPreviousSession;
                }
                else if (dataobj.Action == "Get Priority") {
                    $scope.taskpriority = [];
                    var a = $.parseJSON(response.data.ActionResult.result).table;

                    $scope.taskpriority.push(dataobj.TaskPriorityID);
                    $scope.taskpriority.push(a);
                    $retdata = dataobj.TaskPriorityID.TaskCardID
                }
                else if (dataobj.Action == "Task Exists") {
                    $retdata = $.parseJSON(response.data.ActionResult.result).table[0].column1
                }

                actionreturnFns(retfn, "true", $retdata)

            }, function myError(response) {
                actionreturnFns(retfn, "false")
            });
        }

    }
    $scope.TbGetCard = function (obj) {
        obj = (obj == undefined) ? {}:obj
           var res = reqaction.httpsreq(TbObjs(Object.assign({ Action: 'get', Actionid: 'taskCard' }, obj)));
        if (res.sts == true) {
              $scope.$apply(function () {
              
                if (obj.TaskCardID == 0) {
                   // $scope.foldertaskdetails = res.data.table;
                } else {
                 }
            })
                } else {
                    warningtoast("4523QWE")
                }
          }
    $scope.TbCardUpdateColor = function (obj) {
        confirmtoast("Do you want update colour   ?", { truebtn: {  text: 'Update' }}).then(function (value) {
            if (value == true) {
                statustoast("Updating colour ...")
                var res = reqaction.httpsreq(TbObjs(Object.assign({ Action: 'Set Card bgcolorimage', Actionid: 'taskCard' }, obj)));
                if (res.sts == true) {

                    donetoast("update Successfully");
                    obj.TaskCardID = 0;
                    $scope.TbGetCard (obj)

                } else {
                    warningtoast("02122")
                }
            }
        })

    }
    $scope.digitConverter = function (digi) {

        if (digi < 10) {
            return "0" + digi
        } else {
            return digi
        }
    }
    $scope.TaskTimelineColumn = function (dataobj, retfn) {
        //hhhhhhhhhhhhhhhhhhhhh
        $scope.TaskTimelineFirstRowdata = ["onload"]
        var actionpath = "/workplace/TaskTimelineColumn"
        $http({
            url: actionpath,
            method: "GET",
            params: dataobj
        }).then(function mySuccess(response) {
            $scope.TaskTimelineFirstRowdata = []
            $scope.TaskTimelineSecondRowdata = $.parseJSON(response.data.ActionResult.result).table
            var categoriesid;
            $scope.TaskTimelineSecondRowdata.filter(function (item) {
                if (item.columnname != categoriesid) {
                    categoriesid = item.columnname;
                    $scope.TaskTimelineFirstRowdata.push(item.columnname);
                }


            });


            actionreturnFns(retfn, "true")
        }, function myError(response) {
            actionreturnFns(retfn, "false")
        });

    }
    $scope.stsdata = []
    $scope.ActivityMyTemplatesStatusDetailsfn = function (tempID) {
        $scope.ReturnedStSdata = $scope.stsdata.filter(function (item) {
            if (item.taskactivitystatustemplateid == tempID) {
                var index = $scope.stsdata.indexOf(item.taskactivitystatustemplateid)
                return index;
            }
        });

        if ($scope.ReturnedStSdata.length != 0) {
            return $scope.ReturnedStSdata
        } else {
            var sts = $scope.TaskBoardActivityTempAction(ActivityTempObj("Get Status", tempID));
            for (var i = 0; i < sts.length; i++) {
                $scope.stsdata.push(sts[i]);
            }
            return sts;
        }

    }

    $scope.TaskBoardActivityTempAction = function (dataobj, retfn, recordtype) {

        if (dataobj.ActionType == "Insert") {
            $http({
                url: "/workplace/TaskBoardActivityTempAction",
                method: "POST",
                params: dataobj
            }).then(function mySuccess(response) {

                actionreturnFns(retfn, "true", response.data)

            }, function myError(response) {

                actionreturnFns(retfn, "false")

            });
        }
        else if (dataobj.ActionType == "get") {
            //90909
            $http({
                url: "/workplace/TaskBoardActivityTempAction",
                method: "GET",
                params: dataobj
            }).then(function mySuccess(response) {

                $scope.ActivityTemplatesDetails;
                if (dataobj.TemplateID == 0) {
                    $scope.ActivityTemplatesDetails = $.parseJSON(response.data.ActionResult.result).table
                    actionreturnFns(retfn, "true")
                }
                else if (recordtype == "single") {
                    $scope.ActivityMyTemplatesDetails = $.parseJSON(response.data.ActionResult.result).table[0];
                    $scope.ActivityMyTemplatesIDCH = dataobj.TemplateID
                    actionreturnFns(retfn, "true", dataobj.TemplateID)
                }
                else {

                    if ($scope.ActivityTemplatesDetails != undefined) {
                        $scope.ActivityTemplatesDetails.push($.parseJSON(response.data.ActionResult.result).table[0]);
                        actionreturnFns(retfn, "true")
                    } else {
                        setTimeout(function () { errortoast("Unexpected Issue   (3244)") }, 100)
                    }
                }



            }, function myError(response) {

                actionreturnFns(retfn, "false")

            });
        }
        else if (dataobj.ActionType == "Get Status Types") {
            $http({
                url: "/workplace/TaskBoardActivityTempAction",
                method: "GET",
                params: dataobj
            }).then(function mySuccess(response) {
                $scope.ActivityStsTypeDetails = $.parseJSON(response.data.ActionResult.result).table
                actionreturnFns(retfn, "true", dataobj.TemplateID)
            }, function myError(response) {
                actionreturnFns(retfn, "false")
            });
        }
        else if (dataobj.ActionType == "Insert Status") {
            $http({
                url: "/workplace/TaskBoardActivityTempAction",
                method: "POST",
                params: dataobj
            }).then(function mySuccess(response) {
                $scope.ActivityTempStsInsert = $.parseJSON(response.data.ActionResult.result).table
                actionreturnFns(retfn, "true")

            }, function myError(response) {

                actionreturnFns(retfn, "false")

            });
        }
        else if (dataobj.ActionType == "Insert Status") {
            $http({
                url: "/workplace/TaskBoardActivityTempAction",
                method: "POST",
                params: dataobj
            }).then(function mySuccess(response) {
                actionreturnFns(retfn, "true");

            }, function myError(response) {

                actionreturnFns(retfn, "false")

            });
        }
        else if (dataobj.ActionType == "Get Status") {
            $.ajax({
                type: "GET",
                url: "/workplace/TaskBoardActivityTempAction",
                data: dataobj,
                async: false,
                success: function (response) {
                    $scope.ActivityTempStsDetails = $.parseJSON(response.ActionResult.result[0]).table;
                    $scope.ActivityMyTemplatesStatusDetails = $.parseJSON(response.ActionResult.result[0]).table
                    $scope.addNewTempStatusitem = function (stsname, stscolor, ststyeid) {
                        if (notblank(stsname) == true) {
                            if (notblank(stscolor).length != 0) {
                                if (notblank(ststyeid).length != 0) {
                                    var obj = { taskactivitystatus: angular.uppercase(stsname), taskactivitystatuscolorcode: stscolor, taskactivitystatustypeid: ststyeid }
                                    $scope.ActivityMyTemplatesStatusDetails.push(obj)
                                    taskboardGlobal = $scope.ActivityMyTemplatesStatusDetails
                                } else { setTimeout(function () { errortoast("Unexpected Issue   (34523)") }, 100); }
                            } else { setTimeout(function () { warningtoast("Choose Status Color  ") }, 100); }
                        } else { setTimeout(function () { warningtoast("Please Enter New Status Name ") }, 100); }
                    }
                    $scope.removeTempStatusitem = function (x) {
                        $scope.ActivityMyTemplatesStatusDetails.splice(x, 1);
                        taskboardGlobal = $scope.ActivityMyTemplatesStatusDetails;
                    }
                    taskboardGlobal = $scope.ActivityMyTemplatesStatusDetails
                    actionreturnFns(retfn, "true");

                },
                error: function (data) {

                    actionreturnFns(refn, "false")
                }
            });

        }
        return $scope.ActivityMyTemplatesStatusDetails
    }
    $scope.CreateNewCustomfield = function (typeid) {
        var obj = {
            fieldcolor: null,
            fieldname: null,
            guestscansee: false,
            optioncolors: null,
            options: null,
            pinned: false,
            required: false,
            customfieldtypeid: typeid
        }
        $scope.SingleCustomfieldsData = obj
        $scope.selectFieldType = typeid;
        $scope.optlevelEntry = [1]
        $scope.FieldOption = null
        $scope.SingleCompanyDetails = null;
        $scope.SinglePeopleProfileDetails = null;
        $("#createcustomfields").modal('close')
        $("#createcustomfieldSelection").modal('open');
        $("#createcustomfieldSelection").attr("customfieldlistid", $("#createcustomfields").attr("customfieldlistid"))

    }

    $scope.optlevelEntry = [1]
    $scope.FieldOptionCount = $scope.optlevelEntry.length;
    $scope.addNewFieldOption = function () {
        $scope.optlevelEntry.push(++$scope.FieldOptionCount);
    }
    $scope.removeFieldOption = function (x) {
        $scope.optlevelEntry.splice(x, 1);
    }
    //var tt = {
    //    cusIds: "14",
    //    optstr:["1", "0", "0", "0"]
    //}


    //$scope.MultiOptionOfCustomFieldIncludes($scope.GetFilterValue($scope.ExistingCustomField, 'fieldid', $scope.OnSelConditionCustomField).customfieldtypeid);

    $scope.customFieldMultiopt = []
    $scope.customFieldMultioptFn = function (val) {
        $scope.customFieldMultiopt.push(val);
    }
    $scope.OnSelConditionCustomField = 0;

    $scope.MultiOptionOfCustomTypeField = [3, 4, 6, 15, 16, 18, 24]
    $scope.MultiOptionOfCustomFieldIncludes = function (FieldTypeID) {
        var x = false;
        if ($scope.MultiOptionOfCustomTypeField.includes(FieldTypeID)) {
            x = true
        }
        return x;
    }

    function CustomFieldsBindoptdata(custFields) {
        var x = null;
        var FieldTypeID = custFields.customfieldtypeid;

        if ($scope.MultiOptionOfCustomFieldIncludes(FieldTypeID) == true) {
            var y = []



            var optionValueStrings = custFields.options.split(",");
            var optionValueColorsStrings = custFields.optioncolors.split(",")


            for (var i = 0; i < optionValueStrings.length; i++) {
                var PushOption = {
                    optionname: optionValueStrings[i],
                    optioncolor: optionValueColorsStrings[i],
                    optionfieldid: custFields.fieldid,
                    optionfieldcardid: custFields.taskcardid,
                    optionfieldIndex: i,
                }
                y.push(PushOption)
            }
            x = y
            //   $scope.FieldOption = PushOption
        }
        else if (FieldTypeID == 25 && $(".has-CustomField").hasClass("open")) {
            var ContactIDS = custFields.options.split(",");
            var peopleobj = {
                ContactID: ContactIDS[0],
                FeedChannelID: ContactIDS[1],
            }
            $scope.PeopleProfileDetail(peopleobj, "CompanyContactgetReturns", false);
            var PushOption = {
                FieldCompanyDetail: $scope.SinglePeopleProfileDetails,
                optionfieldid: custFields.fieldid,
            }
            x = [PushOption]
        }
        else if (FieldTypeID == 26 && $(".has-CustomField").hasClass("open")) {
            $scope.CompanyProfileCompany(value.options, "CompanyContactgetReturns", false)
            var PushOption = {
                FieldCompanyDetail: $scope.SingleCompanyDetails,
                optionfieldid: custFields.fieldid,
            }
            x = [PushOption]
        }

        return x;
    }
    $scope.TaskBoardCustomfields = function (dataobj, retfn, recordtype) {
        var actionpath = "/workplace/TaskBoardCustomFieldsAction"
        if (dataobj.ActionType == "insert") {
            $http({
                url: actionpath,
                method: "POST",
                params: dataobj
            }).then(function mySuccess(response) {

                actionreturnFns(retfn, "true", response.data)

            }, function myError(response) {

                actionreturnFns(retfn, "false")

            });


        }
        else if (dataobj.ActionType == "Get") {
            $http({
                url: actionpath,
                method: "GET",
                params: dataobj
            }).then(function mySuccess(response) {

                if (dataobj.FieldID == 0) {
                    $scope.ExistingCustomField = $.parseJSON(response.data.ActionResult.result).table;
                    if (recordtype != undefined) {

                        recordtype.type = (recordtype.type == undefined) ? 'radio' : recordtype.type
                        var cvalue;
                        if ($scope.ViewGroupCustomfieldid != undefined) {
                            cvalue = $scope.ViewGroupCustomfieldid
                        } else {
                            cvalue = $scope.ExistingCustomField[0].fieldid
                        }
                        recordtype.value = (recordtype.value == undefined) ? cvalue : recordtype.value
                        $scope.ExCusChangeSelectionObj = {
                            fn: recordtype.fn,
                            arr: recordtype.selectarr,
                            type: recordtype.type,
                            value: recordtype.value
                        }

                    }

                    $scope.AllFieldOption = []
                    angular.forEach($scope.ExistingCustomField, function (value, key) {
                        var x = CustomFieldsBindoptdata(value);
                        if (x != null) {
                            for (var i = 0; i < x.length; i++) {
                                $scope.AllFieldOption.push(x[i])
                            }

                        }

                    });

                    setTimeout(dom_pxvalue, 10)

                }

                else {
                    $scope.selectFieldType = null;
                    $scope.optlevelEntry = []
                    $scope.SingleCustomfieldsData = $.parseJSON(response.data.ActionResult.result).table[0];
                    if ($scope.SingleCustomfieldsData.customfieldtypeid == 26) {
                        $scope.CompanyProfileCompany($scope.SingleCustomfieldsData.options, "CompanyContactgetReturns")
                    }
                    else if ($scope.SingleCustomfieldsData.customfieldtypeid == 25) {
                        //hhhhhh
                        var ContactIDS = $scope.SingleCustomfieldsData.options.split(",")
                        var peopleobj = {
                            ContactID: ContactIDS[0],
                            FeedChannelID: ContactIDS[1],
                        }
                        $scope.PeopleProfileDetail(peopleobj, "CompanyContactgetReturns")
                    }
                    else {
                        var optionValueStrings = $scope.SingleCustomfieldsData.options.split(",")
                        var optionColorStrings = $scope.SingleCustomfieldsData.optioncolors.split(",")
                        var optcolVal = {
                            optioncolor: optionColorStrings,
                            optionname: optionValueStrings
                        }
                        for (var i = 0; i < optionValueStrings.length; i++) {
                            $scope.optlevelEntry.push(i)
                        }

                        $scope.FieldOption = optcolVal
                    }


                }

                actionreturnFns(retfn, "true")

            }, function myError(response) {

                actionreturnFns(retfn, "false")

            });


        }
        else if (dataobj.ActionType == "update") {
            $http({
                url: actionpath,
                method: "GET",
                params: dataobj
            }).then(function mySuccess(response) {
                $scope.popoo = $.parseJSON(response.data.ActionResult.result).table

                actionreturnFns(retfn, "true")

            }, function myError(response) {

                actionreturnFns(retfn, "false")

            });


        }
        else if (dataobj.ActionType == "Delete") {
            $http({
                url: actionpath,
                method: "POST",
                params: dataobj
            }).then(function mySuccess(response) {
                $scope.customDeletefieldId = $scope.ExistingCustomField.filter(function (item) {
                    return (item.fieldid == dataobj.FieldID);
                });
                var indexofDeleteCustomFields = $scope.ExistingCustomField.indexOf($scope.customDeletefieldId[0])
                $scope.ExistingCustomField.splice(indexofDeleteCustomFields, 1);
                actionreturnFns(retfn, "true")
            }, function myError(response) {
                actionreturnFns(retfn, "false")
            });
        }
        else if (dataobj.ActionType == "Get Custom Field Type") {
            $http({
                url: actionpath,
                method: "GET",
                params: dataobj
            }).then(function mySuccess(response) {
                $scope.AllCustomFieldTypes = $.parseJSON(response.data.ActionResult.result).table
                actionreturnFns(retfn, "true")
            }, function myError(response) {
                actionreturnFns(retfn, "false")
            });


        }



    }
    $scope.TaskDependencies = function (dataobj, retfn) {
        $http({
            url: "/workplace/TaskBoardTaskDependenciesAction",
            method: "GET",
            params: dataobj
        }).then(function mySuccess(response) {
            var data = null
            if (dataobj.ActionType == "get") {
                $scope.AllTaskDependencies = $.parseJSON(response.data.ActionResult.result).table;
                console.log($scope.AllTaskDependencies);
            }
            else if (dataobj.ActionType == "get waiting") {
                $scope.WaitingTaskDependencies = $.parseJSON(response.data.ActionResult.result).table;
            }
            else if (dataobj.ActionType == "get blocking") {
                $scope.BlockingTaskDependencies = $.parseJSON(response.data.ActionResult.result).table;

            }
            else if (dataobj.ActionType == "get linked") {
                $scope.linkedTaskDependencies = $.parseJSON(response.data.ActionResult.result).table;
            }
            actionreturnFns(retfn, "true", data)
        }, function myError(response) {
            actionreturnFns(retfn, "false")
        });
    }
    $scope.GetTimeUnit = function (type, retfn) {
        var typeobj = {
            Unit_type: type
        }
        $http({
            url: "/workplace/GetUnit",
            method: "GET",
            params: typeobj
        }).then(function mySuccess(response) {
            $scope.TimeUnits = response.data
            setTimeout(fSelect, 10)
            actionreturnFns(retfn, "true")
        }, function myError(response) {
            actionreturnFns(retfn, "false")
        });
    }
    $scope.GetCurrency = function () {
          $scope.currencylist = CurrencyList();
            setTimeout(fSelect,10);
         }

    $scope.checklist = function (dataobj, retfn) {
        var asyncbool = (dataobj.ActionType == "Insert") ? false : true;
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_feed_Activity_Checklist",
            async: asyncbool,
            data: dataobj,
            success: function (response) {
                if (dataobj.ActionType == "Get") {
                    $scope.$apply(function () {
                        $scope.allCheckListDetails = []
                        $scope.allCheckListHOst = []
                        
                       $scope.ckrecord = $.parseJSON(response.ActionResult.result[0]).table
                        for (var i = 0; i < $scope.ckrecord.length; i++) {
                            if ($scope.allCheckListDetails.length != 0) {
                             var indexitem = $scope.allCheckListDetails.filter(function (item) {
                                return (item.checklistid == $scope.ckrecord[i].checklistid)
                             });
                            }
                            if (indexitem == undefined || $scope.allCheckListDetails.indexOf(indexitem[0]) == -1) {
                                $scope.allCheckListDetails.push($scope.ckrecord[i]);
                            }  
                            if ($scope.allCheckListHOst.length != 0) {
                                var indexHost = $scope.allCheckListHOst.filter(function (item) {
                                    return (item.cohostfeedchannelid == $scope.ckrecord[i].cohostfeedchannelid)
                                });
                            }
                            if (indexHost == undefined || $scope.allCheckListHOst.indexOf(indexHost[0]) == -1) {
                                var host = {
                                    cohostfeedchannelid: $scope.ckrecord[i].cohostfeedchannelid,
                                    cohostname: $scope.ckrecord[i].cohostname,
                                    profilepic: $scope.ckrecord[i].profilepic,
                                    checklistid: $scope.ckrecord[i].checklistid
                                }
                                $scope.allCheckListHOst.push(host);
                            }  
                         }
                    });


                }
                actionreturnFns(retfn, "true")

            }, error: function () {
                actionreturnFns(refn, "false")
            }
        });

    }
    $scope.TaskCharges = function (dataobj, retfn) {
        var asyncValue = (retfn == "returnSelf") ? false : true
        var returnItem = undefined;
        if (dataobj.ActionType == "UpdateSelecttaskGroupItem") {
            $scope.$apply(function () {
                $scope.ChoosetaskGroupItemFn = dataobj.fn
                $scope.ChoosetaskGroupItemArg = dataobj.arg
            });
        }
        else if (dataobj.ActionType == "UpdateSelecttaskCompanyAndContact") {
            dataobj.arg = JSON.stringify(dataobj.arg).replace(/"/g,"'");
            
                $scope.$apply(function () {
                    $scope.SelectedCompanyAndContactIDFn = dataobj.fn
                    $scope.SelectedCompanyAndContactArg = dataobj.arg
                });
            } else {
  $.ajax({
            type: "GET",
            url: "/workplace/TaskCharges",
            async: asyncValue,
            data: { obj: JSON.stringify(dataobj) },
      success: function (response) {
          $scope.$apply(function () {
              var data;
              if (dataobj.ActionType == "Insert Group") {
                  data = response;
              } else if (dataobj.ActionType == "Get Group") {
                  if (dataobj.ChargesGroupID == 0) {
                      $scope.TaskChargesGroupList = $.parseJSON(response.ActionResult.result[0]).table;
                  } else {
                      $scope.TaskChargesSingleGroupInfo = $.parseJSON(response.ActionResult.result[0]).table[0];
                  }
              } else if (dataobj.ActionType == "Get Group item") {
                  if (dataobj.ChargesGroupID == 0) {
                      $scope.TaskChargesAllGroupItemList = $.parseJSON(response.ActionResult.result[0]).table
                      if (retfn == "returnSelf") {
                          returnItem = $scope.TaskChargesAllGroupItemList;
                          retfn = undefined
                      }

                  } else {
                      $scope.TaskChargesGroupItemList = $.parseJSON(response.ActionResult.result[0]).table;
                  }

              } else if (dataobj.ActionType == "Get Group Charges") {
                  $scope.TaskChargesGroupChargeList = $.parseJSON(response.ActionResult.result[0]).table;
              } else if (dataobj.ActionType == "Get Charges") {
                  returnItem = $.parseJSON(response.ActionResult.result[0]).table[0];
                  retfn = undefined
              }
              actionreturnFns(retfn, "true", data);
              data = undefined;
          });

            },
            error: function (data) {
                actionreturnFns(retfn, "false")
            }
  });
            if (returnItem != undefined) {
                return returnItem
                returnItem = undefined
            }
        }
       
    }
    $scope.FolderReportPrintData = function (dataobj, retfn) {
        $scope.DocFileName = dataobj.fname;
        $scope.GetFeedChannelDDetails({ id: LastUsedEntityFeedChannelID, async: false });
        GetCustomfieldsVal({taskid: "all"})
        $scope.DocFilePrint({ html: $("#folderprint").get(0).outerHTML, ActionType: "HtmlPreview" });
     }
    
    $scope.SelectedFileFormat = "PDF"
    
    $scope.DocFilePrint = function (obj) {
        var iframe = document.getElementById('PrintIFrame'),
            iframedoc = iframe.contentDocument || iframe.contentWindow.document;
        
        if (obj.ActionType == "HtmlPreview") {
            $("#printPreview").modal("open");
            iframedoc.body.innerHTML = obj.html.replace(/<!--.*?-->/sg, "");

            $("#PrintIFrame").contents().find("[ng-repeat]").each(function () {
                $(this).removeAttr("ng-repeat");
            });
            $("#PrintIFrame").contents().find("[ng-if]").each(function () {
                $(this).removeAttr("ng-if");
            });
            $("#PrintIFrame").contents().find("[class]").each(function () {
                $(this).removeAttr("class");
            });
            $("#PrintIFrame").contents().find("[ng-style]").each(function () {
                $(this).removeAttr("ng-style");
            });
        }

        else if (obj.ActionType == "DownloadFile") {
            var css = '@page { size: landscape; } @page {margin: 1mm 1mm 1mm 1mm;}',
                head = document.head || document.getElementsByTagName('head')[0],
                style = document.createElement('style');

            style.type = 'text/css';
            style.media = 'print';

            if (style.styleSheet) {
                style.styleSheet.cssText = css;
            } else {
                style.appendChild(document.createTextNode(css));
            }
            head.appendChild(style);
           
                
              window.print();

            var test = 0
            if (test == 1) {
            statustoast("<b>" + obj.filename + "_" + new Date().toLocaleString()+"</b> file is Downloading...")
            var dataobj = {
                filename: obj.filename+"_" + new Date().toLocaleString(),
                filetype:obj.filetype.toLowerCase()
                }
            var html = iframedoc.body.innerHTML
           $http({
               url: "/workplace/DocFilePrint",
                method: "GET",
               params: { obj: JSON.stringify(dataobj), Html: html,},
           }).then(function mySuccess(response)
           {
               window.location.href = "/workplace/DocFilePrintDownload";
               donetoast("your " + obj.filetype+" Downloaded")
             actionreturnFns(retfn, "true");
            }, function myError(response) {
               errortoast("Downloading failed")
            });
            }

        }
    }
  function GetAllFriendsList(contactid, Mutual, Recent, Suggestion, PageID, PageSize, SearchString, SortOption) {
        var ssn = $("#customer_applicant").val();
        if (SearchString == undefined) {
            SearchString = "";
        }
        $http.get("/workplace/GetAllFriendsList?LoginID=" + ssn + "&FriendID=" + contactid + "&FriendFeedChannelID=0&Mutual=" + Mutual + "&Recent=" + Recent
            + "&Suggestion=" + Suggestion + "&SearchString=" + SearchString + "&PageID=" + PageID + "&PageSize=" + PageSize + "&SortOption=" + SortOption).then(function mySuccess(response) {
                if (PageID == "1") {
                    $scope.GetAllFriendsList = response.data;
                    setTimeout(function () {
                        for (var i = 0; i < $scope.CheckedDataOfBindFriends.length; i++) {
                            $("#myfriendsList").find("[channelid='" + $scope.CheckedDataOfBindFriends[i].assignedtofeedchannelid + "']").attr("checked", "checked")
                        }


                    }, 100)
                    CountLoad = 0;
                }
                else {
                    refreshsuggested = 0;
                    $scope.GetAllFriendsList.PageID = response.data.PageID
                    $scope.GetAllFriendsList._User_Friends_List = $scope.GetAllFriendsList._User_Friends_List.concat(response.data._User_Friends_List);
                }
                $scope.Mode = "";
                if (contactid == ssn) {
                    $scope.Mode = "Edit";
                }
                else {
                    $scope.Mode = "Display";
                }


            });
    }
    $scope.BindFriends = function () {
        var Contact_ID = $("#customer_applicant").val();
        GetAllFriendsList(Contact_ID, "0", "0", "0", "1", "50", "", "0");
    }
 
    $scope.contactCompany = function (tabtype) {
        var result = $compile(UserContactCompany({gear: 0}))($scope);
        UserContactCompany({tabtype: tabtype, gear:1,result:result })

    }
    $scope.CompanyProfileCompany = function (companyFeedChannelID, refn, asyncCheck) {
        var companyObj = { FeedChannelID: companyFeedChannelID }
        asyncCheck = (asyncCheck == undefined) ? true : asyncCheck
        $scope.$apply(function () {
            $scope.SingleCompanyDetailsLoadSatus = 1
        });

       var response =  CompanyAllDetails({ async: asyncCheck, FeedChannelID: companyFeedChannelID})
        if (response != false) {
            $scope.$apply(function () {
                $scope.SingleCompanyDetails = response;
                $scope.SingleCompanyDetailsLoadSatus = 0;
            });
            actionreturnFns(refn, "true");
        } else {
            actionreturnFns(refn, "false");
        }
       

    }
    $scope.PeopleProfileDetail = function (dataObj, refn, asyncCheck) {
        if (asyncCheck == undefined) {
            asyncCheck = true
        }
        $scope.$apply(function () {
            $scope.SinglePeopleProfileDetailsLoadStatus = 1
        });
        $.ajax({
            url: "/Home/People_Profile_Details",
            type: 'Get',
            data: dataObj,
            async: asyncCheck,
            success: function (response) {
                $scope.$apply(function () {
                    $scope.SinglePeopleProfileDetails = response;
                    $scope.SinglePeopleProfileDetailsLoadStatus = 0
                });
                actionreturnFns(refn, "true");
            },
            error: function (data) {
                actionreturnFns(refn, "false")
            }
        });
    }
 
     
});
 //angualr function

function loginidsAG() {
    angular.element(document.getElementById('taskboardMainCtrl')).scope().loginids();
     
}
function GetFeedChannelDDetailsAG(obj, refn) {
    angular.element(document.getElementById('taskboardMainCtrl')).scope().GetFeedChannelDDetails(obj, refn);
}
function ResponseTaskBoardFolderDetails(ActionType, TaskFolderID, refn) {
    angular.element(document.getElementById('taskboardMainCtrl')).scope().taskboardfolderdetails(ActionType, TaskFolderID, refn);
}
function taskboardfolderActionAG(DataObj, refn) {
    angular.element(document.getElementById('taskboardMainCtrl')).scope().taskboardfolderAction(DataObj, refn);
}
function TaskBoardFolderListActionAG(DataObj, refn, recordtype, changefn) {
    angular.element(document.getElementById('taskboardMainCtrl')).scope().TaskBoardFolderListAction(DataObj, refn, recordtype, changefn);
}
function TaskBoardFolderTaskActionAG(DataObj, refn, recordtype, recordValue) {
    angular.element(document.getElementById('taskboardMainCtrl')).scope().TaskBoardFolderTaskAction(DataObj, refn, recordtype, recordValue);
}
function TaskBoardActivityTempActionAG(DataObj, refn, recordtype) {
    angular.element(document.getElementById('taskboardMainCtrl')).scope().TaskBoardActivityTempAction(DataObj, refn, recordtype);
}
function TaskBoardCustomfieldsAG(DataObj, refn, recordtype) {
    angular.element(document.getElementById('taskboardMainCtrl')).scope().TaskBoardCustomfields(DataObj, refn, recordtype);
}
function CompanyProfileCompanyAG(companyFeedChannelID, refn) {
    angular.element(document.getElementById('taskboardMainCtrl')).scope().CompanyProfileCompany(companyFeedChannelID, refn);
}
function PeopleProfileDetailAG(dataobj, refn) {
    angular.element(document.getElementById('taskboardMainCtrl')).scope().PeopleProfileDetail(dataobj, refn);
}
function customFieldMultioptFnAG(x) {
    angular.element(document.getElementById('taskboardMainCtrl')).scope().customFieldMultioptFn(x);
}
function TaskDependenciesAG(dataobj, refn) {
    angular.element(document.getElementById('taskboardMainCtrl')).scope().TaskDependencies(dataobj, refn);
}
function GetTimeUnitAG(type, refn) {
    angular.element(document.getElementById('taskboardMainCtrl')).scope().GetTimeUnit(type, refn);
}
function GetCurrencyAG(type, refn) {
    angular.element(document.getElementById('taskboardMainCtrl')).scope().GetCurrency(type, refn);
}
function TaskTimelineColumnAG(obj, refn) {
    angular.element(document.getElementById('taskboardMainCtrl')).scope().TaskTimelineColumn(obj, refn);
}
function TaskViewsAG(obj, refn) {
     angular.element(document.getElementById('taskboardMainCtrl')).scope().TaskViews(obj, refn);
}
function checklistAG(obj, refn) {
    angular.element(document.getElementById('taskboardMainCtrl')).scope().checklist(obj, refn);
}
function FolderReportPrintDataAG(obj, refn) {
    angular.element(document.getElementById('taskboardMainCtrl')).scope().FolderReportPrintData(obj, refn);
}
function TaskChargesAG(obj, refn) {
   var x =   angular.element(document.getElementById('taskboardMainCtrl')).scope().TaskCharges(obj, refn);
    if (refn == "returnSelf") {
        return x
    }
} 
 


//.......................views......
function taskviewobj(obj) {
    if (notblank(loginfeedchannelid) == true && notblank(feedchannelid) == true) {
         var tfolderobj = {
            ActionType: obj.ActionType,
            LoginfeedChannelid: loginfeedchannelid,
            FeedChannelid: feedchannelid,
            TaskFolderID: currentTaskfolderid,
            TaskViewTypeID: obj.TaskViewTypeID,
            TaskViewName: obj.TaskViewName,
            GroupOnID: obj.GroupOnID,
            GroupOnCustomFieldID: obj.GroupOnCustomFieldID,
             DisplayCustomIDFieldsList: obj.DisplayCustomIDFieldsList ,
            IntervalPeriodTypeID:obj.IntervalPeriodTypeID,
            ColorSchemeID: obj.ColorSchemeID,
            SortTaskCardsOn: obj.SortTaskCardsOn,
             SkipWeekEnds: obj.SkipWeekEnds,
            
        }
       
        return tfolderobj;
    }
    else {
        errortoast("Unexpected Issue   (FI956665)")
    }
}
function TaskViewsSetting(obj) {
    if (obj == undefined) {
        obj = {}
    }
    if (obj.ActionType == undefined) {
        obj.ActionType = "Insert"
    }
    TaskViewsAG(taskviewobj(obj), obj.fn)
}
function CreateViews(inp) {
    var name = $(inp).val();
    if (notblank(name) == true) {
        statustoast("<b>" + name+"</b> view is creating")
        TaskViewsSetting({ TaskViewName: name,fn:'savedviewret'})
    } else {
        warningtoast("View Name is required");
    }
}
function savedviewret(sts) {
    if (sts == true) {
        if ($("#Selectiontaskboardviews").hasClass("open")) {
            TaskViewsSetting({ ActionType: 'Get',TaskViewName:'all' })
          }
         $("#Createtaskboardviews").modal("close");
          donetoast("View is created");
       } else {
        errortoast("Unexpected Error 098782");
    }
}
function loadSelectedview(viewname) {
    TaskViewsSetting({ ActionType: "Get", TaskViewName: viewname });
}
function PreviewView(obj) {
    if (obj.type != undefined) {
      if (obj.type == 'ownview') {
        $(".ViewHeadertitle").text("View");
        $("#viewupdationdetails .previewUpdationChangesInfo").hide();
          $("#viewupdationdetails .mypreviewInfo").fadeIn();
          if (!$(".previewViewCheck").hasClass("updateChangesView")) {
              $(".previewViewCheck").hide();
          }
         
          TaskViewsSetting({ ActionType: 'Get', TaskViewName: 'ownview' })
        }
    } else {
        $(".ViewHeadertitle").text("View updation changes");
        $("#viewupdationdetails .mypreviewInfo").hide();
        $("#viewupdationdetails .previewUpdationChangesInfo").fadeIn();
        $(".previewViewCheck").show().removeClass("updateChangesView").text("Saved View");
    }
    $(".updationviewname").text(obj.viewname);

    if (!$("#viewupdationdetails").hasClass("open")) {
        $("#viewupdationdetails").modal("open");
    }
}
$(document).on("click", ".previewViewCheck", function () {
    var viewname = $("#viewupdationdetails .updationviewname").text()
    if ($(this).hasClass("updateChangesView")) {
      
        PreviewView({ viewname: viewname })
       
    } else {
        $(this).addClass("updateChangesView").text("Updation In view")
        PreviewView({ type: 'ownview', viewname: viewname })
     }
});
function updateView(viewname) {
    setTimeout(function () { statustoast('<div class="fg1 f17px bold4">Do you want to Update  <b>' + viewname + ' </b>  view ?</div><div class="grey-text text-darken-1 f13px italic">Your changes update in this view </div><a href="#!" clickon="PreviewView({viewname:' + String("'" + viewname + "'") +'})"  class="waves-effect f13px">Preview Changes</a><div class="right-align mt10px"><a href="#!" class="btn-flat waves-effect statustoastClose">Decline</a> <a href="#!" class="btn blue waves-effect" onclick="updateViewConfirmed(' + String("'" + viewname + "'")+ ')">Update</a> </div></div>', '<i class="material-icons mt2 blue-text">update</i>') }, 100)
}
function updateViewConfirmed(viewname) {
    statustoast("Your view is updating")
    TaskViewsSetting({ ActionType:'update',TaskViewName: viewname, fn: 'updateretview' });
}
function updateretview(sts) {
    if (sts == true) {
      donetoast("View is updated");
    } else {
        errortoast("Unexpected error 80233")
    }
}
function deleteView(obj) {
    if (notblank(obj.name) == true && notblank(obj.viewtypeid) == true) {
         statustoast("<b>" + obj.name + "</b> view is deleting")
        TaskViewsSetting({ ActionType: 'Delete', TaskViewName:obj.name, fn: 'deleteviewret' })
     } else {
        errortoast("Unexpected Error 92823");
      }
}
function deleteviewret(sts) {
    if (sts == true) {
        if ($("#Selectiontaskboardviews").hasClass("open")) {
            TaskViewsSetting({ ActionType: 'Get', TaskViewName:'all' })
        }
         donetoast("View is Deleted");
    } else {
        errortoast("Unexpected Error 92823");
    }


}

function TaskviewChange(viewname, folderid) {
   if (viewname == "boardview") { }
    else if (viewname == "listview") { }
   else if (viewname == "boxview") {
       taskboardTaskShorting(2)
        taskAssignedfrindsList(folderid, "RetAssboxview");
       }
    else if (viewname == "gnattview") {
       GnattReady();
        taskAssignedfrindsList(folderid);
   }
   else if (viewname == "calview") { }
 //   TaskViewsAG(taskviewobj({ ActionType: "Insert", TaskViewTypeID:viewid, TaskViewName: viewname }))
}
 
function RetAssboxview(sts) {
    if (sts == true) {
        progressbarLoad($(".boxviewProgressBar"));
    } else {
        errortoast("Unexpected eroro 4523")
    }
}
 
function singletasktabs(type,taskids) {
    if (type == 'detail') {
        GetAllTask(0, "dcardloaded")
    } else if (type == 'customfields') {
        customfieldsAccesswithdata(taskids.taskid)  
    }

}
function dcardloaded(sts) {
    if (sts == true) {
        GetDependencies("get", 0);
    } else {
        errortoast("Unexpected Issue 078979")
    }
}
    function customfieldsAccesswithdata(taskid) {
    var x = {
        fn: "singletaskcustfieldREt",
        fnv: taskid + ',' + 0
    }
    GetCustomFields(0, 0, undefined, x)
}
function singletaskcustfieldREt(sts,taskidvalue, tasklistidval) {
    if (sts == true) {
        GetCustomfieldsVal({ taskid: taskidvalue, listid: tasklistidval })
        
    } else {
        errortoast("Unexpected error")
    }
}
 
    //..............................................

function BindFriendsAG(reversefn) {
    $("#myfriendsList").modal({
        onCloseStart: function (modal, trigger) {
            setTimeout(function () { StringReturn(".myfirends:checked", "ChannelID", reversefn) }, 10)
        }
    });
    angular.element(document.getElementById('taskboardMainCtrl')).scope().BindFriends();
    $("#myfriendsList").modal("open")

}
function CurrentTaskListViewSlide(specific) {
    if (specific == undefined) {
        if (currentTaskfolderListid == 0 && $("#AllTaskBoardviews").find(".OnzeroSlide").length != 0) {
            
            $("#AllTaskBoardviews").find(".OnzeroSlide").get(0).scrollIntoView();
        } else if ($("#AllTaskBoardviews").find("[slideno]").length != 0) {
            $("#AllTaskBoardviews").find("[slideno='" + currentTaskfolderListid + "']").get(0).scrollIntoView();
        }

    } else if ($("#AllTaskBoardviews").find("[slideno]").length != 0){
        $("#AllTaskBoardviews").find("[slideno='" + specific + "']").get(0).scrollIntoView();
    }

}
 function LoadLastFolder() {
     setTimeout(function () { GetUpdatePreference("PreferanceObj") }, 10)
}
function SetUpFolder(fid) {
    if (fid == undefined) {
        fid=   currentTaskfolderid
    }
    ResponseTaskBoardFolderDetails("get", fid , "taskfolderReturn")
    setTimeout(function () { GetFolderList(0, "AllListReturnsts"); GetFolderList(1, "AllListReturnsts"); }, 10);
    GetAllTask(0, AllTaskReturnSts);
}
function   PreferanceObj(rv) {
    if (rv.LastUsedFolderID != null && rv.LastUsedFolderID != "") {
        currentTaskfolderid = rv.LastUsedFolderID;
        LastUsedEntityFeedChannelID = rv.LastUsedEntityFeedChannelID;
        
        SetUpFolder() 

    } else {
        setTimeout(function () { warningtoast("Unexpected error (FPG90890)") }, 100)
    }
}
function GetAllTask(taskid, refn, recordtype, GroupByCustomFieldID, recordValue) {
    if (GroupByCustomFieldID == undefined) {
        GroupByCustomFieldID = 0
    }
    if (typeof recordtype == "object") {
        if (recordtype.OnlyMyCards != undefined) {
            $OnlyMyCards = recordtype.OnlyMyCards;
        } else {
            $OnlyMyCards = 0;
        }
        if (recordtype.recordtype != undefined) {
            recordtype = recordtype.recordtype;
        } else {
            recordtype = undefined;
        }
    } else {
           $OnlyMyCards = 0
           }
   
   // qwqwqwq

    if (taskid != undefined) {
        setTimeout(function () { TaskBoardFolderTaskActionAG(FolderTaskObj({ Action: "get", TaskCardID: taskid, GroupByCustomFieldID: GroupByCustomFieldID,OnlyMyCards:$OnlyMyCards }), refn, recordtype ,recordValue) }, 10);
        //if (recordtype == "CardInfo") {
        //    GetCustomFields()
        //}

    } else {
        setTimeout(function () { warningtoast("Unexpected error 090806") }, 10)
    }
}
function taskfolderReturn(sts) {
    if (sts == true) {
        setTimeout(function () {
            AddEditActivityStsTemp()
            donetoast("Your folder is set")
        }, 100)
    }
    else if (sts == false) { setTimeout(function () { warningtoast("Unexpected error (069667)") }, 100) }
}
function AllListReturnsts(sts) {
    if (sts == true) {
        CurrentTaskListViewSlide()
    }
    else if (sts == false) { setTimeout(function () { warningtoast("Unexpected error (08976)") }, 100) }
}
function AllTaskReturnSts(sts) { if (sts == false) { setTimeout(function () { warningtoast("Unexpected error (322B)") }, 100) } }

function folderready() {
  LoadLastFolder()
}

function LoadByUrl() {
    var id = new URL(window.location.href).searchParams.get("id");
    if (id != null) {
        var x = MetaDetail({ ActionType: "get", MetaTagTypeID: id, FeedChannelID: 57870 })
         
    }
   // $("head").append('<meta name="description" content="Free Web tutorials">');
   
}
$(document).ready(function (){
    LoadByUrl();
    loginidsAG();
    UserEntity();
    folderready();
   
 });
$(window).on("load", function () { 
    if (dsk == true) {
        setTimeout(assignedTaskByAndTOfn,1000)
    }
    setTimeout(function () { GettaskTimerSession(feedchannelid) },3000) 
    setTimeout(function () {
        //initializepubnub();
        loadGoogleChartsAPI();
    }, 5000);
});
 $(document).on("click", "[tasklfolderlistid]", function () { currentTaskfolderListid = $(this).attr("tasklfolderlistid"); });
$(document).on("click", "[taskid]", function () { currentTaskfolderTaskid = $(this).attr("taskid") });
$(document).on("click", "[parenttaskid]", function () { currentParentTaskCardID = $(this).attr("parenttaskid") });



// metatags//
 
function MetaDetail(obj) {
    $.ajax({
        type: "GET",
        url: "/workplace/MetaDetails",
        data: { obj: JSON.stringify(obj) },
        async: false,
        success: function (response) {
            var x = response
             }
    });
}

//-------------------------------taskfolder---------------------------------------
function taskfolderfieldobj(ActionType, TaskFolderID, TemplateTaskListID, WorkSpaceID, SpaceID, WorkteamID, TaskActivityStatusTemplateID, CustomFieldTemplateID, TaskDurationPeriodID, Starred, Active, FeedVisibilityID, MembersCanComment, MembersCanAddOtherMembers, MemberApprovalRequired, FolderName, BgColor, BgImage, TemplateID, TemplateName) {
    if (notblank(loginfeedchannelid) == true && notblank(feedchannelid) == true) {
        var tfolderobj = {
            ActionType: ActionType,
            LoginfeedChannelid: loginfeedchannelid,
            FeedChannelid: feedchannelid,
            TaskFolderID: TaskFolderID,
            TemplateTaskListID: TemplateTaskListID,
            WorkSpaceID: WorkSpaceID,
            SpaceID: SpaceID,
            WorkteamID: WorkteamID,
            TaskActivityStatusTemplateID: TaskActivityStatusTemplateID,
            CustomFieldTemplateID: CustomFieldTemplateID,
            TaskDurationPeriodID: TaskDurationPeriodID,
            Starred: Starred,
            Active: Active,
            FeedVisibilityID: FeedVisibilityID,
            MembersCanComment: MembersCanComment,
            MembersCanAddOtherMembers: MembersCanAddOtherMembers,
            MemberApprovalRequired: MemberApprovalRequired,
            FolderName: FolderName,
            BgColor: BgColor,
            BgImage: BgImage,
            TemplateID: TemplateID,
            TemplateName: TemplateName
        }
        return tfolderobj;
    }
    else {
        errortoast("Unexpected Issue   (FI956665)")
    }

}
var usefltempid;
function folderFLtempSel(tempid) {
    usefltempid = tempid;
}

$(document).on("click", "#CreataTaskFolder", function () {
    setTimeout(function () {
        if (notblank(loginfeedchannelid) == true && notblank(feedchannelid) == true) {
            setTimeout(function () {
                fieldsValidation($("#createFolder .fc-valid"), "foldersubmitvalidation")
            }, 10)
        } else {
            setTimeout(function () { warningtoast("Unexpected Error") }, 10);
        }

    }, 10)
});
function foldersubmitvalidation(validationvalueobj) {
    var newfoldercolor, newfoldername;
    for (var i = 0; i < validationvalueobj.length; i++) {
        var validationvalue = validationvalueobj[i]
        if (validationvalue.sts == true) {
            var datavalue = $("#" + validationvalue.id).val();
            switch (validationvalue.id) {
                case "taskfoldername":
                    newfoldername = datavalue
                    break;
                case "taskfoldercolor":
                    newfoldercolor = datavalue
            }
            if (i == validationvalueobj.length - 1) {
                setTimeout(function () { statustoast("Your Folder is Creating...") }, 100);
                setTimeout(function () { taskboardGlobal = taskfolderfieldobj("Insert", 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, newfoldername, newfoldercolor, null) }, 100)
                setTimeout(function () { serveruploadfile($("#taskfolderimage"), "taskboard", "createfolderimgstatusreturn"); }, 200)
            }
        }
        else if (validationvalue.sts == false) {
            warningtoast($("#" + validationvalue.id).attr("invalidmsg"));
            i = validationvalueobj.length - 1
        }
    }
}
function createfolderimgstatusreturn(img) {
    if (img[0] != null && img[0].img != null && img[0].img != undefined) {
        taskboardGlobal.BgImage = taskBoardFolderpath(img[0].img)
    }

    taskboardfolderActionAG(taskboardGlobal, "foldercreatedreturn")
}
function foldercreatedreturn(vtf, folderid) {
    if (vtf == true) {
        if (folderid != undefined) {
            currentTaskfolderid = folderid;
            if (currentTaskfolderid != null) {
                setTimeout(function () {
                    UpdatePreference(folderUpdPrfrs_obj(), "folderpreferenceupdated")
                }, 100)
            }
        } else {
            setTimeout(errortoast("Unexpected error 5649"), 10)
        }

    }
    else if (vtf == false) {
        setTimeout(function () { errortoast("Failed to Create Folder .Pls try after some Time") }, 100);
    }
}
function folderDeleteConfirm(folderarg) {
    if (folderarg.action == undefined) {
        folderarg.action = "mark deleted" //delete/Restore deleted
    }
    setTimeout(function () {
        if (notblank(folderarg.nextFolderid) == false) {
            folderarg.nextFolderid = undefined
        }
        if (notblank(folderarg.prevfolderid) == false) {
            folderarg.prevfolderid = undefined
        }

        if (folderarg.action == "mark deleted") {
            $fmsgstring = "Do you want to delete "
            $fmsgicon = '<i class="material-icons mt2 red-text">delete</i>'
            $fActionbtnname = "Delete"
            $fActionbtnClass = "red"
        } else if (folderarg.action == "Restore deleted") {
            $fActionbtnname = "Restore"
            $fActionbtnClass = "blue"
            $fmsgstring = "Restore  "
            $fmsgicon = '<i class="material-icons mt2 blue-text">restore_from_trash</i>'
        }
        else if (folderarg.action == "delete") {
            $fActionbtnname = "Delete"
            $fActionbtnClass = "red"
            $fmsgstring = "Delete forever "
            $fmsgicon = '<i class="material-icons mt2 red-text">delete_forever</i>'
        }

        statustoast('<div class="fg1 f17px bold4"> ' + $fmsgstring + '<span class="bold_ex  yellow lighten-4 paddinglr5px">' + folderarg.foldername + '</span> folder ?<div class="right-align mt10px"><a href="#!" class="btn-flat waves-effect statustoastClose">Decline</a> <a href="#!" class="btn ' + $fActionbtnClass +' waves-effect" onclick=' + String("'") + 'folderDelete(' + JSON.stringify(folderarg) + String(")'") + '> ' + $fActionbtnname+' </a> </div></div>', $fmsgicon)
    }, 100)

}
function DelFolder(folderparam) {
    taskboardfolderActionAG(taskfolderfieldobj(folderparam.action, folderparam.folderid), "deleteRet");
}
function folderDelete(folderarg) {
   
    setTimeout(function () {
        statustoast("Your Folder is Deleting");
        if (notblank(folderarg.nextFolderid) == true) {
            currentTaskfolderid = folderarg.nextFolderid;
            UpdatePreference(folderUpdPrfrs_obj(), "LoadLastFolder");
            DelFolder({ folderid: folderarg.folderid, action: folderarg.action  })
        }
        else if ((notblank(folderarg.prevfolderid) == true)) {
            currentTaskfolderid = folderarg.prevfolderid;
            UpdatePreference(folderUpdPrfrs_obj(), "LoadLastFolder");
            DelFolder({ folderid: folderarg.folderid, action: folderarg.action  })
        } else {
            DelFolder({ folderid: folderarg.folderid, action: folderarg.action  })
        }
    }, 10)

}
function deleteRet(sts) {
    if (sts == true) {
        donetoast("Your Folder is deleted")

    } else if (sts == false) {
        errortoast("Unexpected Error 2342")
    }
}
function folderSettingdailog(alrtmsg, actionbtnname, modalcloseId) {
    setTimeout(function () { statustoast('<div class="fg1 f17px bold4">' + alrtmsg + '<div class="right-align mt10px"><a href="#!" class="btn-flat waves-effect statustoastClose" onclick="foldersettingDefault(' + modalcloseId + ')">Decline</a> <a href="#!" class="btn blue waves-effect" onclick="taskfolderupdation(' + modalcloseId + ')">' + actionbtnname + '</a> </div></div>', '<i class="material-icons mt2 blue-text">settings</i>') }, 100)
}

function foldersettingDefault(modalcloseid) {
    $(modalcloseid).modal('close')
    switch (modalcloseid) {
        case "#activitystatusTemp":
            currentTempId = currentTempIdDefault;
            break;
    }

}
function taskfolderupdation(modalcloseid) {
    setTimeout(function () { statustoast("Your Setting is updating ...") }, 100)
    $(modalcloseid).modal('close');
    var taskfolderActiveVal, taskfolderStarredVal, taskfolderMemCmtVal, taskfolderMemCanAddMemVal, taskfolderMemAprRqrVal = 0, taskfolderSettingsColorVal = null;
    if ($("#taskfolderActive").is(":checked")) { taskfolderActiveVal = 1 }
    if ($("#taskfolderStarred").is(":checked")) { taskfolderStarredVal = 1 }
    if ($("#taskfolderMemCmt").is(":checked")) { taskfolderMemCmtVal = 1 }
    if ($("#taskfolderMemCanAddMem").is(":checked")) { taskfolderMemCanAddMemVal = 1 }
    if ($("#taskfolderSettingsColor").length != 0) { taskfolderSettingsColorVal = $("#taskfolderSettingsColor").val(); }
    if ($("#taskfolderMemAprRqr").is(":checked")) { taskfolderMemAprRqrVal = 1 }
    setTimeout(function () {
        if (notblank(currentTaskfolderid) == true) {
            setTimeout(function () { taskboardGlobal = taskfolderfieldobj("Update", currentTaskfolderid, 0, 0, 0, 0, currentTempId, 0, 0, taskfolderStarredVal, taskfolderActiveVal, 0, taskfolderMemCmtVal, taskfolderMemCanAddMemVal, taskfolderMemAprRqrVal, null, taskfolderSettingsColorVal, null) }, 100)
            setTimeout(function () {
                serveruploadfile($("#taskfolderSettingsBgImage"), "taskboard", "UpdateFolderSettings");
            }, 200)
        } else {
            errortoast("Unexpected Issue   (TFI97665)")
        }
    }, 100)
}

function UpdateFolderSettings(imgval) {
    if (imgval[0].img != null) {
        taskboardGlobal.BgImage = taskBoardFolderpath(imgval[0].img);
    }
    taskboardfolderActionAG(taskboardGlobal, "updatesettingreturn");
}
function updatesettingreturn(vtf, response) {
    if (vtf == true) {
        ResponseTaskBoardFolderDetails("get", response, "folderdetailsret")
    } else if (vtf == false) {
        setTimeout(function () { errortoast("Unexpected error 97344") }, 10);
    }
}
function folderdetailsret(sts) {
    if (sts == true) {
        GetAllTask(0, "refreshTaskret")
    } else if (sts == false) {
        setTimeout(function () { errortoast("Unexpected error 32344") }, 10);
    }
}
function refreshTaskret(sts) {
    if (sts == true) {
        setTimeout(function () {
            donetoast("Your Setting is saved");
        }, 10);
    } else if (sts == false) {
        setTimeout(function () { errortoast("Failed to Save Setting.pls try again later") }, 100);
    }
}
function folderselection(folderid, feedChannelIDSel) {
    if (feedChannelIDSel == undefined) {
        currentTaskfolderid = folderid
        setTimeout(function () {
            if (notblank(currentTaskfolderid) == true) {
                loginidsAG()
                statustoast("We are set your current folder")
                UpdatePreference(folderUpdPrfrs_obj(), "LoadLastFolder")
            }
        }, 10)
    }
    else {
      feedchannelid = feedChannelIDSel
        currentTaskfolderid = folderid
        setTimeout(function () {
            if (notblank(currentTaskfolderid) == true) {
                statustoast("We are set your current folder")
                SetUpFolder() 
              //  UpdatePreference(folderUpdPrfrs_obj(), "LoadLastFolder")
            }
        }, 10)
    }
   
}
// save as template for  folder and  lst
function SaveAsFLTemplate(TemplateName, FLtempid) {
    if (FLtempid == undefined) {
        FLtempid = 0;
    }
    setTimeout(function () {
        if (notblank(TemplateName) == true) {
            statustoast("Your Template  is Saving")
            taskboardfolderActionAG(taskfolderfieldobj("Save As Template", currentTaskfolderid, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, FLtempid, TemplateName), "SaveFLTemplateRet");
        }
        else {
            warningtoast($("#FLTemplatename").attr("invalidmsg"))
        }
    }, 10)
}
function SaveFLTemplateRet(sts) {
    if (sts == true) {
        setTimeout(function () {
            $("#AddEditFLTemplateName").modal('close')
            donetoast("Your Template  is saved")
        }, 10);
    } else if (sts == false) {
        setTimeout(function () {
            errortoast("Unexpected Error 0786")
        }, 10);
    }

}
function GetFLTemplate(TemplateTaskListID, folderid) {
    if (folderid == undefined) {
        folderid = 0
     }
    if (TemplateTaskListID == undefined) {
        TemplateTaskListID = 0
    }
    setTimeout(function () {
        taskboardfolderActionAG(taskfolderfieldobj("get Template", folderid, TemplateTaskListID), "getFLtempret");
    }, 10)
}
function getFLtempret(sts) {
    if (sts == false) {
        setTimeout(function () {
            errortoast("Unexpected Error 9765")
        }, 10);
    }
}
// Copy Lists from Template
function CopyListFLTemp(FLtempid) {
    if (FLtempid != undefined) {
        setTimeout(function () {
            statustoast("Template List is  Copying")
            taskboardfolderActionAG(taskfolderfieldobj("Copy Lists from Template", currentTaskfolderid, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, FLtempid), "CopylistFLTemplateRet")
        }, 10);
    }
    else {
        setTimeout(function () { errortoast("Unexpected Error 89789") }, 10);
    }

}
function CopylistFLTemplateRet(sts) {
    if (sts == true) {
        setTimeout(function () { donetoast("Template List Copied") }, 10);
        setTimeout(function () { GetFolderList(0, "AllListReturnsts"); GetFolderList(1, "AllListReturnsts"); }, 10);
    }
    else if (sts == false) {
        setTimeout(function () { errortoast("Unexpected Error 5609") }, 10);
    }
}


//  delete Delete Template
function ConfirmDeleteFLTemplate() {
    setTimeout(function () { statustoast('<div class="fg1 f17px bold4">Do you want to delete   <b>"' + $("#FLTemplatename").val() + '"</b> template ?<div class="right-align mt10px"><a href="#!" class="btn-flat waves-effect statustoastClose">Decline</a> <a href="#!" class="btn blue waves-effect" onclick="DeleteFLTemplate(1)">Delete</a> </div></div>', '<i class="material-icons mt2   red-text">delete</i>') }, 10)
}
function DeleteFLTemplate(TemplateName) {
    setTimeout(function () {
        statustoast("Your template  is deleting")
        taskboardfolderActionAG(taskfolderfieldobj("Delete Template", currentTaskfolderid), "DeleteFLTemplateRet");
    }, 10)
}

function DeleteFLTemplateRet(sts) {
    if (sts == true) {
        setTimeout(function () {
            donetoast("Your template  is deleted")
        }, 10);
    } else if (sts == false) {
        setTimeout(function () {
            errortoast("Unexpected Error 54634")
        }, 10);
    }
}


 

//---------------------=-------------------------------------------------------------------TaskBoardFolderList............................................
function taskfolderListfieldobj(ActionType, TaskFolderID, TaskListID, ListName, ListColorCode, ListSmallImage, ListBigImage, CustomFieldTemplateID) {
    if (notblank(loginfeedchannelid) == true && notblank(feedchannelid) == true) {
        var tfolderListobj = {
            Actionid:"taskboardList",
            Action: ActionType,
            LoginFeedChannelID: loginfeedchannelid,
            FeedChannelID: feedchannelid,
            TaskFolderID: TaskFolderID,
            TaskListID: TaskListID,
            ListName: ListName,
            ListColorCode: ListColorCode,
            ListSmallImage: ListSmallImage,
            ListBigImage: ListBigImage,
            CustomFieldTemplateID: CustomFieldTemplateID,
            url:"/workplace/TaskboardAction"


        }
        return tfolderListobj;
    }
    else {
        errortoast("Unexpected Issue   (FLI9465)")
    }
}
$(document).on("click", "#CreataTaskFolderList", function () {
    setTimeout(function () {
        if (notblank(loginfeedchannelid) == true && notblank(feedchannelid) == true) {
            setTimeout(function () { fieldsValidation($("#createFolderlist .fc-valid"), "folderListsubmitvalidation") }, 100)
        } else {
            setTimeout(function () { warningtoast("Unexpected Error") }, 100);
        }

    }, 100)
});
function folderListsubmitvalidation(validationvalueobj) {
    var folderNewListName, foldernewListcolor;
    for (var i = 0; i < validationvalueobj.length; i++) {
        var validationvalue = validationvalueobj[i]
        if (validationvalue.sts == true) {
            var datavalue = $("#" + validationvalue.id).val();
            switch (validationvalue.id) {
                case "taskfolderListname":
                    folderNewListName = datavalue
                    break;
                case "taskfolderListcolor":
                    foldernewListcolor = datavalue
                    break;

            }
            if (i == validationvalueobj.length - 1) {
                debugger
                setTimeout(function () { statustoast("Your Folder List is Creating...") }, 100);
                setTimeout(function () { taskboardGlobal = taskfolderListfieldobj("Insert", currentTaskfolderid, 0, folderNewListName, foldernewListcolor, null, null, 0) }, 100)
                setTimeout(function () { serveruploadfile($(".folderlistimgs"), "taskboard", "listimgUploadedSts"); }, 200)
            }
        }
        else if (validationvalue.sts == false) {
            warningtoast($("#" + validationvalue.id).attr("invalidmsg"));
            i = validationvalueobj.length - 1
        }
    }
}
function listimgUploadedSts(retval) {
    debugger
    if (retval[0].img != null) {
        taskboardGlobal.ListSmallImage = taskBoardFolderpath(retval[0].img)
    }
    if (retval[1].img != null) {
        taskboardGlobal.ListBigImage = taskBoardFolderpath(retval[1].img)
    }

    TaskBoardFolderListActionAG(taskboardGlobal, "CreateListlistActionsts")

    // taskboardfolderListPostAction(taskboardGlobal,"CreateListlistActionsts")
}
function CreateListlistActionsts(reval, res) {
    debugger
    if (reval == true) {

        $("#createFolderlist").modal("close");
        currentTaskfolderListid = res
        setTimeout(function () { donetoast("Your Folder  List is Created") }, 100);
        TaskBoardFolderListActionAG(taskfolderListfieldobj("get", currentTaskfolderid, currentTaskfolderListid), "loadedcurrentlist")
        GetFolderList(currentTaskfolderListid)


    } else if (reval == false) {
        setTimeout(function () { warningtoast("Your Folder  List is Failed. Pls try again") }, 100)
    }
}
function loadedcurrentlist(re) {
    if (loadedcurrentlist == false) {
        setTimeout(function () { warningtoast("Unexpacted error (CLD 90887)") }, 100)
    }
}
function GetFolderList(listid, afterbindrefn, changefn) {
    if (listid == 0) {
        if (changefn != undefined) {
            setTimeout(function () { TaskBoardFolderListActionAG(taskfolderListfieldobj("get", currentTaskfolderid, listid), afterbindrefn, undefined, changefn) }, 10);
        } else {
            setTimeout(function () { TaskBoardFolderListActionAG(taskfolderListfieldobj("get", currentTaskfolderid, listid), afterbindrefn) }, 10);
        }
    } else {
        if (afterbindrefn === undefined) {
            afterbindrefn = "AllListReturnsts"
        }
        setTimeout(function () { TaskBoardFolderListActionAG(taskfolderListfieldobj("get", currentTaskfolderid, listid), afterbindrefn, "single") }, 10);
    }

}
function SelectedtaskList() {
    $("#select_listname_task").find(".zeroListSelection").attr("checked", "checked")
    $("#select_listname_task").find(".zeroListSelection").get(0).scrollIntoView()
}
function SelectiontaskList(onchangevalue) {
    currentTaskfolderListid = onchangevalue
    GetFolderList(onchangevalue)
}
//................................................Folder TASK.........................................................................................................//

function newtaskCreateOpenCall() {
    GetTimeUnitAG('Period')
    GetCustomFields();
    GetCustomfieldsVal({ taskid: "clean" })

}

 

 
function FolderTaskObj(obj) {  
    //klklklklklkkllklk
    obj.LoginFeedChannelID = (obj.LoginFeedChannelID == undefined) ? loginfeedchannelid:obj.LoginFeedChannelID;
    obj.FeedChannelID = (obj.FeedChannelID == undefined) ? feedchannelid : obj.FeedChannelID
    obj.TaskListID = (obj.TaskListID == undefined) ? currentTaskfolderListid : obj.TaskListID; 
    obj.TaskFolderID = (obj.TaskFolderID == undefined) ? currentTaskfolderid : obj.TaskFolderID;
 if (notblank(obj.LoginFeedChannelID) == true && notblank(obj.FeedChannelID) == true && notblank(obj.TaskFolderID) == true && notblank(obj.TaskListID) == true) {
     var tfolderListobj = {
           Actionid : "taskCard",
           Action:obj.Action,
           LoginFeedChannelID: obj.LoginFeedChannelID,  
           FeedChannelID:obj.FeedChannelID,
           TaskFolderID:obj.TaskFolderID,
           TaskListID: obj.TaskListID,
           ParentTaskCardID: (obj.ParentTaskCardID == undefined) ? currentParentTaskCardID : obj.ParentTaskCardID,
           TaskCardID: (obj.TaskCardID == undefined) ? 0 : obj.TaskCardID ,
           TaskActivityStatusID: (obj.TaskActivityStatusID == undefined) ? '' : obj.TaskActivityStatusID,
           CardName: obj.CardName,
           TaskCardDescription:obj.TaskCardDescription,
           StartDateTime: (obj.StartDateTime == undefined) ? '' : obj.StartDateTime,
           DueDateTime: (obj.DueDateTime == undefined) ? '' : obj.DueDateTime,
           DurationPeriodTypeID:obj.DurationPeriodTypeID,
           DurationPeriod:obj.DurationPeriod,
           Reminder:obj.Reminder,
           ReminderDurationPeriodTypeID: obj.ReminderDurationPeriodTypeID,
           ReminderDurationPeriod: obj.ReminderDurationPeriod,
           TaskListAssignments: (obj.TaskListAssignments == undefined) ? '' : obj.TaskListAssignments,
           MovetoTaskListID: (obj.MovetoTaskListID == undefined) ? '' : obj.MovetoTaskListID ,
           SortOption: (obj.SortOption == undefined) ? 11 : obj.SortOption,
           GroupByOption: (obj.GroupByOption == undefined) ? currentSortOption : obj.GroupByOptions,
           CustomFieldID: (obj.CustomFieldID == undefined) ? '' : obj.CustomFieldID,
           CustomFielvalue: (obj.CustomFielvalue == undefined) ? '' : obj.CustomFielvalue,
           GroupByCustomFieldID: (obj.GroupByCustomFieldID == undefined) ? '' : obj.GroupByCustomFieldID,
           OnlyMyCards: (obj.OnlyMyCards == undefined) ? '' : obj.OnlyMyCards,
           updateScheduleflag: (obj.updateScheduleflag == undefined) ? updateScheduleflag = 1 : obj.updateScheduleflag,
           SessionUpdateType: (obj.SessionUpdateType == undefined) ? '' : obj.SessionUpdateType,
          SessionDateTime: obj.SessionDateTime,
          SessionEndText: obj.SessionEndText,
          AssigneeFeedChannelID: obj.AssigneeFeedChannelID,
          TaskPriorityID: obj.TaskPriorityID
        }
        
        return tfolderListobj;
    }
    else {
        errortoast("Unexpected Issue   (81283)")
    }
}

var cutomFieldsReq = false
function TaskExitance(cardname,ele) {
    if (notblank(cardname) == true) {
        ele.addClass("taskexitanceACtionele")
        ele.closest(".taskexitancebox").find(".loadingele").show();
        ele.closest(".taskexitancebox").find(".okele").hide();
        ele.closest(".taskexitancebox").find(".wrongele").hide();
      var k =   TaskBoardFolderTaskActionAG(FolderTaskObj({ Action: "Task Exists", CardName: cardname }), "RetNewCard")
    } else {
        ele.closest(".taskexitancebox").find(".loadingele , .okele ,.wrongele").hide()
    }
}
var duplicatename = 0
function RetNewCard(sts, res) {
    $(".taskexitanceACtionele").closest(".taskexitancebox").find(".loadingele").hide();
   
    if (sts == true) {
        if (res == 0) {
            duplicatename = 0
            $(".taskexitanceACtionele").closest(".taskexitancebox").find(".okele").show();
            $(".taskexitanceACtionele").closest(".taskexitancebox").find(".wrongele").hide();
        }
         else if (res == 1) {
             duplicatename =1 
            $(".taskexitanceACtionele").closest(".taskexitancebox").find(".okele").hide();
            $(".taskexitanceACtionele").closest(".taskexitancebox").find(".wrongele").show();
        }
      }
    else {
            errortoast("Unexpected Error 78632")
    }
    $(".taskexitanceACtionele").removeClass("taskexitanceACtionele")
    }
 
$(document).on("click", "#CreateNewTask", function () {
    if (duplicatename == 0) {
        if ($(this).hasClass("newTaskwithCustomField")) {
            cutomFieldsReq = true
        }
        else {
            cutomFieldsReq = false
        }
        setTimeout(function () {
            if (notblank(loginfeedchannelid) == true && notblank(feedchannelid) == true) {
                setTimeout(function () { fieldsValidation($("#createNewTasks .fc-valid"), "newtaskformvalidation") }, 100)
            } else {
                setTimeout(function () { warningtoast("Unexpected Error  (JT23423)") }, 100);
            }
        }, 100);
    } else {
        warningtoast("Duplicate  Task  is not allowed. Please enter other name")
    }
})
function newtaskformvalidation(validationvalueobj) {
    var cardName, taskstartdate, taskstarttime, taskduedate, taskduetime;
    for (var i = 0; i < validationvalueobj.length; i++) {
        var validationvalue = validationvalueobj[i]
        if (validationvalue.sts == true) {
            var datavalue = $("#" + validationvalue.id).val();
            switch (validationvalue.id) {
                case "taskCardName":
                    cardName = datavalue
                    break;
                //case "taskCardStartDate":
                //    taskstartdate = datavalue
                //    break;
                //case "taskCardStartTIme":
                //    taskstarttime = datavalue
                //    break;
                case "taskCardDueDate":
                    taskduedate = datavalue
                    break;
                case "taskCardDueTIme":
                    taskduetime = datavalue
                    break;
                case "taskCardDuartiontype":
                    $taskDuartiontype = datavalue
                    break;
                case "taskCardDuartion":
                    $taskDuartion = datavalue
                    break;
            }

            if (i == validationvalueobj.length - 1) {
                var customfieldverification;
                if ($("#NewTAskCustomfields").hasClass("open")) {
                    var validateCustomfieldSelect = $("#NewTAskCustomfields .customFieldsData.requiredField")
                    if (validateCustomfieldSelect.length != 0) {
                        for (var k = 0; k < validateCustomfieldSelect.length; k++) {
                            $thisele = validateCustomfieldSelect.eq(k)
                            if (validationRet($thisele, false) == true) {
                                customfieldverification = true
                            }
                            else {
                                customfieldverification = false;
                                k = validateCustomfieldSelect.length;
                                $thisele.closest(".customFieldsDataRecord").css({ "border": "2px solid #ff9a04", "box-shadow": "0 0px 9px 1px #ff9a0461" })
                                if ($thisele.closest(".customFieldsDataRecord").prev().length != 0) {
                                    $thisele.closest(".customFieldsDataRecord").prev().get(0).scrollIntoView();
                                } else {
                                    $thisele.closest(".customFieldsDataRecord").get(0).scrollIntoView();
                                }

                                errortoast("'<i class='orange-text f10px mrlpx fa fa-asterisk'></i>' fields are required with valid value")
                                setTimeout(function () { $thisele.closest(".customFieldsDataRecord").css({ "border": "", "box-shadow": "" }) }, 3000)
                            }

                        }
                    }
                    else { customfieldverification = true }
                }
                else { customfieldverification = true }
                if (customfieldverification == true) {
                    if (cutomFieldsReq == true) {
                        $("#NewTAskCustomfields").modal('open')

                    } else {
                        var taskdiscription = $("#taskCardDiscription").val()
                        taskstartdate = $("#taskCardStartDate").val();
                        taskstarttime = $("#taskCardStartTIme").val();
                        var taskStartdatetime = taskstartdate + ", " + taskstarttime
                        if (taskstartdate == '') {
                            taskStartdatetime = '';
                            }  

                      
                        setTimeout(function () { statustoast("Your New Task is Creating...") }, 100);
                        setTimeout(function () { TaskBoardFolderTaskActionAG(FolderTaskObj({ Action: "Insert", CardName: cardName, TaskCardDescription: taskdiscription, StartDateTime: taskStartdatetime, DueDateTime: taskduedate + ", " + taskduetime, DurationPeriodTypeID: $taskDuartiontype, DurationPeriod: $taskDuartion, Reminder: 0, ReminderDurationPeriodTypeID: 0, ReminderDurationPeriod:0}), "CreateTaskReturn") }, 100);

                    }
                }
            }
        }
        else if (validationvalue.sts == false) {
            warningtoast($("#" + validationvalue.id).attr("invalidmsg"));
            i = validationvalueobj.length - 1
        }
    }
}
function taskexpandchange(obj) {
    if ($(".activeChangeOnEle").is(":checked")) {
        Columnfortask(obj)
    }
    $(".activeChangeOnEle").removeClass("activeChangeOnEle");
}
function InsertCustomfields(obj) {
    TaskBoardFolderTaskActionAG(FolderTaskObj({ Action: "Insert Custom Fields",TaskCardID: obj.taskid, CustomFieldID: obj.CustomFieldID, CustomFielvalue:obj.CustomFieldValue }), obj.fn)
}
function customFieldsDataRecordfn(custfieldEle) {
    var CustomFieldID = custfieldEle.attr("CustomfieldID")
    var customfieldReturndata;
    if (notblank(CustomFieldID) == true) {
        if (custfieldEle.find(".customFieldsData").hasClass("CrStringEle")) {
            var eleSelector = custfieldEle.find(".customFieldsData").closest(".CrStringbox").find(".CrStringEle")

            var crstring = CommaStringCreater(eleSelector);
            customfieldReturndata = { 
                CustomFieldID: CustomFieldID,
                CustomFieldValue: crstring
            }
        }
        else if (custfieldEle.find(".customFieldsData").attr("type") == "file") {
            custfieldEle.find(".customFieldsData").attr("id", "FileUploadCustomFiledTempID");
            var FileUploadNameAddress;
            if ($("#FileUploadCustomFiledTempID").val().length != 0) {
                var CustomFieldfilepath = serveruploadfile($("#FileUploadCustomFiledTempID"), "taskboard", "self")
                FileUploadNameAddress = taskBoardFolderpath(CustomFieldfilepath[0].img)
                custfieldEle.find(".customFieldsData").removeAttr("id")
            } else {
                FileUploadNameAddress = ""
            }

            customfieldReturndata = {
                CustomFieldID: CustomFieldID,
                CustomFieldValue: FileUploadNameAddress
            }
        }
        else {
            var customFieldsDataval = custfieldEle.find(".customFieldsData").val();
            customfieldReturndata = {
                CustomFieldID: CustomFieldID,
                CustomFieldValue: customFieldsDataval
            }
        }

        return customfieldReturndata
    } else {
        return undefined
    }



}
function CreateTaskReturn(reval, res) {
    taskboardGlobal = null;
    if (reval == true) {
        currentTaskfolderTaskid = res
        if ($("#NewTAskCustomfields").hasClass("open")) {
            var customFieldSelector = $("#NewTAskCustomfields").find(".customFieldsDataRecord")
            for (var i = 0; i < customFieldSelector.length; i++) {
                if (customFieldSelector.eq(i).find(".customFieldsData").length != 0) {
                    var x = customFieldsDataRecordfn(customFieldSelector.eq(i))
                    if (x.CustomFieldID != undefined) {
                        InsertCustomfields({ taskid: currentTaskfolderTaskid, CustomFieldID: x.CustomFieldID, CustomFieldValue: x.CustomFieldValue, fn:'CustomFieldReturn'})
                     } else {
                        setTimeout(function () { errortoast("Unexpected error 3870") }, 10)
                        i = customFieldSelector.length
                    }

                }
                if (i == customFieldSelector.length - 1) {
                    $("#NewTAskCustomfields").modal("close");
                    setTimeout(function () {
                        donetoast("Your Task is Created");
                        TaskBoardFolderTaskActionAG(FolderTaskObj({ Action: "get", TaskCardID: currentTaskfolderTaskid }))
                    }, 10);
                }

            }

        } else {
            setTimeout(function () { donetoast("Your Task is Created") }, 10);
            setTimeout(function () { TaskBoardFolderTaskActionAG(FolderTaskObj({ Action: "get", TaskCardID: currentTaskfolderTaskid })) }, 10);
        }

        AndroidNotification({ ToFeedChannelID: feedchannelid, msg: $("#taskCardName").val()+" Task Created"})
        $("#createNewTasks").modal("close");

    } else {
        setTimeout(function () { warningtoast("Your  Task is Failed. Pls try again (0874)") }, 100)
    }
}

function CustomFieldReturn(sts) {
    if (sts == false) {
        setTimeout(function () { errortoast("Unexpected Error 9863") }, 10)
    }
}
function GetCustomfieldsVal(cardoj) {
    var listId;
    var cardid = cardoj.taskid;
  //  listid: 0
    if (cardid == 'all') {
          cardid = 0;
           listId = 0;
           }
     TaskBoardFolderTaskActionAG(FolderTaskObj({ Action: "Get Custom Fields", TaskCardID: cardid, TaskListID: listId}))
}
$(document).on("focusin", ".hasupdate input , .hasupdate textarea  ", function () {
    $(this).closest(".customFieldsDataRecord").find(".updatecustomfieldsTrigger").removeClass("hide")
});
$(document).on("click", ".updatecustomfieldsTrigger:not(.Customfieldupdating)", function () {
    $(this).addClass("Customfieldupdating");
    var html = '<div class="d-flex alignv"><span class="fa fa-spinner mr10px fa-spin"> </span> Updating...'
    $(this).html(html)
    UpdateCustomfieldsVal({ selector: $(this).closest(".customFieldsDataRecord"), taskid: $(this).closest("[taskCustomfield]").attr("fieldtaskid"), fn: 'UpdateCustomFieldReturn' })
});
function UpdateCustomfieldsVal(obj) {
    var x = customFieldsDataRecordfn(obj.selector)
    if (x.CustomFieldID != undefined) {
        InsertCustomfields({ taskid:obj.taskid, CustomFieldID: x.CustomFieldID, CustomFieldValue: x.CustomFieldValue,fn:obj.fn})
    }
}
function UpdateCustomFieldReturn(sts) {
    if (sts == true) {
        var html = '<div class="d-flex alignv"><span class="material-icons scalezero_ani mr10px">done</span> Updated'
        $(".Customfieldupdating").removeClass("orange").addClass("green").html(html);
        setTimeout(function () {
            $(".Customfieldupdating").html("Update").addClass("orange hide").removeClass("Customfieldupdating green");

        },1000)
       

    } else {
        var html = '<div class="d-flex alignv"><span class="material-icons scalezero_ani mr10px">refresh</span> Retry'
        $(".Customfieldupdating").removeClass("orange").addClass("pink").html(html).removeClass(".Customfieldupdating");
    }
}
function updatesTaskStatus(taskactivitystatusid) {
    setTimeout(function () { statustoast("Your Task Status is Updating") }, 10);
    TaskBoardFolderTaskActionAG(FolderTaskObj({ Action: "Update Status", TaskCardID: currentTaskfolderTaskid, TaskActivityStatusID: taskactivitystatusid}), "updatetaskstatusreturn");
}
function updatetaskstatusreturn(sts) {
    if (sts == true) {
        setTimeout(function () {
            TaskBoardFolderTaskActionAG(FolderTaskObj({ Action: "get", TaskCardID:currentTaskfolderTaskid}))
            donetoast("Your Task Status is updated");
            AndroidNotification({ ToFeedChannelID: feedchannelid, msg: "Task Status is updated" })
            if ($("#taskboardSingleTask").hasClass("open")) {
                GetAllTask(currentTaskfolderTaskid, undefined, 'CardInfo')
            }

        }, 10);
    } else if (sts == false) {
        setTimeout(function () { warningtoast("Failed. Pls try again (9080)") }, 10)
    }
}
//tasktime
function SelectItemForTaskTimer(obj, argobj) {
    $("#ToByCompanySelection").modal("open");
    ChooseContactandCompanyForTaskTimer({ arg: Object.assign(obj, argobj), fn: 'submittasktimercharges' })
   
 }
function submittasktimercharges(obj, argobj) {
   
    Object.assign(obj, argobj);
    if (notblank(loginfeedchannelid) == true && notblank(obj.companyid) == true && notblank(obj.contactid) == true) {
        $("#ToByCompanySelection").modal("close");
        statustoast("Task Group Charges Applying")
        TaskChargesAG(TaskChargesObj({ ActionType: "Insert Charges", ChargesGroupID: obj.Groupid, ChargesItemID: obj.ChargesItemID, TaskFolderID: obj.TaskFolderID, TaskCardID: obj.taskID, AssigneeFeedChannelID: loginfeedchannelid, BillToCompanyContactFeedChannelID: obj.contactid, BillToCompanyFeedChannelID:obj.companyid}), { fn: 'submittasktimerchargesRet', res: obj })
    } else {
        if (notblank(loginfeedchannelid) == true) {
            if (notblank(obj.companyid) == false) {
                warningtoast("Please Select Bill to Company")
            } else if (notblank(obj.contactid) == false) {
                warningtoast("Please Select Bill to Company Contact")
            }
        } else {
            errortoast("Unexpected Issue 8897JGH")
        }
      }

}
function submittasktimerchargesRet(sts, obj) {
    if (sts == true) {
        donetoast("Task Group Charges Applied");
        obj.oncondition = false;
         taskTimer(obj);
        
    }
    else {
        errortoast("Unexpected Error 45UI87")
         }
 }
function GoingWithChargesItemFortaskTimer(obj) {
    ChoosetaskGroupItemActionUpdate({ arg: obj, fn: "SelectItemForTaskTimer" });
    $("#ChoosetaskGroupItem").modal("open");
    LoadOnOpen();
}
function taskTimer(obj) {
   
    obj.feedchannelid = feedchannelid
    var SessionUpdateType = {
        updatevalue: null,
        btnaction: null,
        taskname:null,
        listname:null,
        foldername:null,
       }
    var timerTypeaction = undefined;
    var req = true;
    var SessionEndText = ''
    if (obj.btnaction == 'start' || obj.btnaction == 'startafterbreak') {
        var j = GetTaskChargesGroupItem(0, "returnSelf")

        if (j.length > 0 && obj.oncondition == true) {
            var item = GetIdItemChargesOnTask({ TaskFolderID: currentTaskfolderid, TaskCardID: obj.taskID, FeedChannelID: feedchannelid })
            item = (item == undefined) ? 0:item
            GoingWithChargesItemFortaskTimer(Object.assign(obj, { SelectGroupChargesItemId: item.chargesitemid }))
           req = false;
            
        } else {
            req = true
            $("#tasktimerwidget").modal("open");
            SessionUpdateType.updatevalue = 0;
            SessionUpdateType.btnaction = "'stop'"
            SessionUpdateType.taskname = obj.taskname
            if (obj.btnaction == "startafterbreak") {
                statustoast('<div class="fg1 f17px bold4">Welecome back to work.', '<i class="material-icons mt2  upwardeffect blue-text">thumb_up</i>', 1500)
            }
        }

      
       
    } else if (obj.btnaction == "stop" || obj.btnaction == "finished") {

        if (obj.btnaction == "stop") {
            req = false
            $(".activeChangeOnEle").prop("checked", true).removeAttr("checked")
            $("#TaskBreak").modal("open")
        } else if (obj.btnaction == "finished") {
            req = true
            $("#TaskSessionOut").modal("open");
            SessionUpdateType.taskname = obj.taskname
            SessionUpdateType.listname = obj.listname
            SessionUpdateType.foldername = obj.foldername
            timerTypeaction = "updateobj"
        }
       
    } else if (obj.btnaction == 'break') {
        SessionEndText = $("#taskbreakReason").val();
        if (notblank(SessionEndText) == true) {
            req = true
            SessionUpdateType.updatevalue = 1;
            SessionUpdateType.btnaction = "'startafterbreak'"
            $("#TaskBreak").modal("close")
            statustoast('Your Break is process...')

        } else {
            req = false
            warningtoast("Break Reason is required for take a break")
        }
    }
    else if (obj.btnaction == 'done' || obj.btnaction == 'fsubmit') {
        var j = GetTaskChargesGroupItem(0, "returnSelf")
        if (j.length > 0 && obj.oncondition == 'true') {
            req = false
            var item = GetIdItemChargesOnTask({ TaskFolderID: currentTaskfolderid, TaskCardID: obj.taskID, FeedChannelID: feedchannelid })
            item = (item == undefined) ? 0 : item
            GoingWithChargesItemFortaskTimer(Object.assign(obj, { SelectGroupChargesItemId: item.chargesitemid }))
            
        }
        else {
        SessionUpdateType.updatevalue = 2;
        SessionUpdateType.btnaction = "'start'";
         if (obj.btnaction == 'fsubmit') {
             SessionEndText = $(obj.sessionendtext).val();
             if (notblank(SessionEndText) == true) {
                 req = true
                 $("#TaskSessionOut").modal("close");
             } else {
                 req = false
                 warningtoast("Session End text is Required.")
             }
          
         } else {
             req = true
             $("#tasktimerwidget").modal("close");
            
        }
        if (req == true) {
            statustoast("Your task is submitting...")
        }
        }
    }
    if (req == true) {
        if (timerTypeaction == undefined) {
            timerTypeaction = "Time Task"
        }
        TaskBoardFolderTaskActionAG(FolderTaskObj({ Action: timerTypeaction, TaskCardID: obj.taskID, TaskListID: obj.listID, AssigneeFeedChannelID: feedchannelid, SessionUpdateType: SessionUpdateType, SessionEndText: SessionEndText, SessionDateTime: ($(obj.sessionenddate).val() == undefined) ? undefined : $(obj.sessionenddate).val() + " " + $(obj.sessionendtime).val() }), { fn: 'GettaskTimer', res: obj });
    }
}
function GettaskTimer(sts, obj) {
    if (sts == true) {
        if (obj.btnaction == 'break') {
            statustoast('<div class="fg1 f17px bold4">Enjoy your break . we are waiting for you.', '<i class="material-icons mt2  upwardeffect blue-text">sentiment_very_satisfied</i>', 1500)
        } else if (obj.btnaction == 'done' || obj.btnaction == 'fsubmit') {
            statustoast('<div class="fg1 f17px bold4">congratulations to you for completed  the task.', '<i class="material-icons mt2  upwardeffect green-text">thumb_up</i>', 1500)
        }

        TaskBoardFolderTaskActionAG(FolderTaskObj({ Action: "Get Time Task", TaskCardID: obj.taskID, TaskListID: obj.listID, AssigneeFeedChannelID: obj.feedchannelid}))
    } else {
        errortoast("Unexpected Error 234276");
    }
}
function GettaskTimerSession(assignfeedChannelId) {
    if (assignfeedChannelId == undefined) {
        assignfeedChannelId = feedchannelid;
    }
    TaskBoardFolderTaskActionAG(FolderTaskObj({ Action: "Get Previous Session", AssigneeFeedChannelID: assignfeedChannelId}),"ActionAfterSessionCheck")
}
function ActionAfterSessionCheck(sts,obj) {
    if (sts == true) {
        if (obj != undefined) {

            {
                statustoast('<div class="fg1 f17px bold4">Your previous session for Task <b>"' + obj.cardname+'"</b> was not clsoed, Will you continue with it?<div class="right-align mt10px"><a href="#!" class="btn-flat waves-effect statustoastClose" onclick=' + String("'") + 'LoadTaskSessionAction("no",' + JSON.stringify(obj) + ')' + String("'") + '>NO</a> <a href="#!" class="btn blue waves-effect statustoastClose" onclick=' + String("'") + 'LoadTaskSessionAction("yes",' + JSON.stringify(obj) + ')' + String("'") + '>Yes</a> </div></div>', '<i class="material-icons mt2   blue-text">play_arrow</i>');

            }

        }
    } else if (stst == false) {
        errortoast("Unexpected Error 05095")
    }

}
function LoadTaskSessionAction(action, obj) {
    var obj1 = {
        btnaction:null,
        taskID: obj.taskcardid,
        listID: obj.tasklistid,
        taskname: obj.cardname,
        listname: obj.listname,
        foldername: obj.taskfoldername,
    }
    if (action == "yes") {
        obj1.btnaction = "start";
        
    } else if (action == "no") {
        obj1.btnaction = "finished"
     
    }
    taskTimer(obj1)
}



//  task timeline column
function TaskTmlnObj(columntypeid, NowDateTime) {
    if (typeof columntypeid == "object") {
        if (columntypeid.typeid != undefined) {
            $IntervalPeriodTypeID = columntypeid.typeid
        } else {
            $IntervalPeriodTypeID = 0
        }
        if (columntypeid.folderid != undefined) {
            $TaskFolderID = columntypeid.folderid
        } else { $TaskFolderID = currentTaskfolderid }
        if (columntypeid.feedchannelid != undefined) {
            $FeedChannelID = columntypeid.feedchannelid
        } else { $FeedChannelID = 0 }
    } else {
        $IntervalPeriodTypeID = columntypeid
        $TaskFolderID = currentTaskfolderid
        $FeedChannelID = feedchannelid
    }
    if (notblank(loginfeedchannelid) == true && notblank($FeedChannelID) == true && notblank($TaskFolderID) == true && notblank($IntervalPeriodTypeID) == true) {
        var retobj = {
            FeedChannelD: $FeedChannelID,
            FolderID: $TaskFolderID,
            IntervalPeriodTypeID: $IntervalPeriodTypeID,
            NowDateTime:NowDateTime
         } 
        return retobj;
    }
    else {
        errortoast("Unexpected Issue   (933505)")
    }
}

function GnattReady() {
    Tasktimelinecolumn(CurrentDateScaleGnatt)
    
}

function Tasktimelinecolumn(clmtypeid, colgetdatetime, scrolltarget) {
    if (scrolltarget != undefined) {
        gnattscrolltarget = scrolltarget
        }
   
    setTimeout(function () { TaskTimelineColumnAG(TaskTmlnObj(clmtypeid, colgetdatetime), "taskcolret") }, 10)
}

var gnattscrolltarget;
function taskcolret(sts) {
    if (sts == true) {
        ArrangePosOFTaskEleItem(); 
        if ($('[gnattscrolltarget="' + gnattscrolltarget + '"]').length != 0) {
            $('[gnattscrolltarget="' + gnattscrolltarget + '"]').get(0).scrollIntoView({inline: "center" });
        }
       
    } else {

        errortoast("Unexpected issue 09890")
    }
}
 var gnattReadyvar;
function ArrangePosOFTaskEleItem() {
 
    gnattdir = "right";
    gnattReadyvar = 1;
    let verticalpos =40;
    $(".TaskEleItem").each(function (index) {
       if ($("[Gnattposindex='" + index + "']").length != 0) {
         $("[Gnattposindex='" + index + "']").css("top", verticalpos + "px");
        }
        verticalpos = verticalpos + 40
         $detXpoint = $('.gnattcolumnpoints[start="' + $(this).attr("taskend") + '"]').get(0).getBoundingClientRect().left //+ parseFloat($('.gnattcolumnpoints[start="' + $(this).attr("taskend") + '"]').width())   
        gnattTAskAreaBYDates($(this).find(".GnattScheduletask"), $detXpoint);

        if (index == $(".TaskEleItem").length -1) {
            setTimeout(function(){
                gnatttimelinerange();
                gnattDependencyready();
            }, 100)
           
         }
    });

   
}
function gnattDependencyready() {
    GetDependencies("get", 0, "gnattDepret");
   
}
function gnattDepret() {
     
        $(".GnattScheduletask").each(function () {
            $this = $(this)
            dependencyConnectingPoints($this.attr("id"));
        });

    
    
 }
var gnattleftval = 0, gnattrightval = 0;
function gnattTAskAreaBYDates(selectedTask, destinationelexpoint) {
    if (gnattdir == undefined) {
        gnattdir = "right"
    }
    if (gnattReadyvar == 1) {
        gnattoffsetpoint = 0
    }
    var elepos = selectedTask.get(0).getBoundingClientRect()
    var rightbreakpoint = elepos.left + selectedTask.find(".gnattDragleft").width() + selectedTask.find(".gnattDragright").width();
    var leftbreakpoint = elepos.right - selectedTask.find(".gnattDragleft").width() - selectedTask.find(".gnattDragright").width();
    var right = elepos.left - destinationelexpoint + parseFloat(gnattoffsetpoint)
    var left = destinationelexpoint - elepos.right + parseFloat(gnattoffsetpoint)
    if (gnattdir == "left") {
        if (leftbreakpoint >= destinationelexpoint) {
            gnattleftval = left
            selectedTask.css({ "right": selectedTask.css("right") + "px", "left": gnattleftval + "px" })
        }
    } else if (gnattdir == "right") {
        if (rightbreakpoint <= destinationelexpoint) {
            if (gnattReadyvar == 1) {
                gnattleftval = 0;
                gnattReadyvar = 0;
            }
            gnattrightval = right
            selectedTask.css({ "right": gnattrightval - 21 + "px", "left": gnattleftval - 21 + "px" })
        }
    }
   dependencyConnectingPoints(selectedTask.attr("id"))
}
function dependencyConnectingPoints(card1id) {
    if (card1id != undefined && card1id.length != 0) {
        let card1pos = $("#" + card1id).find(".BoxCardArea").get(0).getBoundingClientRect();
        $("#" + card1id).find(".blockcards").find("[gnattdepid]").each(function (index) {
            let card2id = $(this).attr("gnattdepid");
            let Actualcard2id = $(this).attr("gnattTaskCardID");
            let card2pos = $("#" + card2id).find(".BoxCardArea").get(0).getBoundingClientRect();
            let dhspace = card2pos.top - card1pos.top;
            let dwspace = card2pos.left - card1pos.left - $("#" + card1id).width() - 14;
            let placelinetrack = card2pos.left - (parseFloat($("#" + card1id).width()) + parseFloat(card1pos.left))
             
            let pydroline_Top, vlinemarger_Top, card2direction;
            card2direction = (dhspace < 0)?"up":"down"
            if (card2direction == "up") {
                  pydroline_Top = "-20px"
                vlinemarger_Top = "-19px"
            } else {
                pydroline_Top = "20px"
                vlinemarger_Top = "0px"
            }

            let dependencyConnectingpointboxID = "uniqueid"+index 
            if ($("#" + card1id).find("." + dependencyConnectingpointboxID).length == 0) {
                $("#" + card1id).append('<div class="dependencyConnectingpointbox  cursor-pointer grey-text absolute h100per ' + dependencyConnectingpointboxID + '" gnatttaskcardid="' + Actualcard2id+'" style="right:0px;top: calc(50% - 1px);background:silver">' +
                        '<div class="bg_inherit absolute hlinemarger" style="width:14px;height:1px;left:-20px;"></div>' +
                        '<div class="bg_inherit absolute vlinemarger" style="width:2px;height:20px;left:-6px;top:' + vlinemarger_Top+'"></div>' +
                        '<div class="bg_inherit absolute pydroline  " style="width:2px;height:1px;right:4px;left:auto;top:' + pydroline_Top+';"></div>' +
                        '<div class="bg_inherit absolute hydroline"  style="width:2px;left:14px; top:21px"></div>' +
                        '<div class="bg_inherit absolute Cydroline   d-flex alignv just_fend" style="height:2px;left:14px;top:' + dhspace + 'px"><i class="fa fa-caret-right fc_inherit relative" aria-hidden="true" style="top:1px;right:-1px"></i></div>' +
                        '</div>')

                }
                if (placelinetrack > 0) {
                    //$("#" + card1id).find("." + dependencyConnectingpointboxID).find(".pydroline").css("width", "2px");
                    //$("#" + card1id).find("." + dependencyConnectingpointboxID).find(".hydroline").css("left", "14px");
                    //$("#" + card1id).find("." + dependencyConnectingpointboxID).find(".Cydroline").css({ "width": dwspace + "px", "left": "14px", "top": dhspace + "px" });

                } else {
                     $("#" + card1id).find("." + dependencyConnectingpointboxID).find(".pydroline").css("width", -parseFloat(dwspace) + parseInt(16) + 1 - 39 + "px");
                     $("#" + card1id).find("." + dependencyConnectingpointboxID).find(".hydroline").css("left", parseFloat(dwspace) + 20 - 2 + "px");
                     $("#" + card1id).find("." + dependencyConnectingpointboxID).find(".Cydroline").css({ "width": "14px", "left": parseFloat(dwspace) + 20 - 1 + "px", "top": dhspace + "px" });
            }

            let hydrolinGap = (dhspace < 0) ? dhspace * -1 : dhspace
           
            if (card2direction == "up") {
                $("#" + card1id).find("." + dependencyConnectingpointboxID).find(".hydroline").css("top",-hydrolinGap+"px");
            } else {
               
            }
            $("#" + card1id).find("." + dependencyConnectingpointboxID).find(".hydroline").css("height", hydrolinGap- 20 + "px");
             
             
        })
    }
    //  console.log(dwspace + "||" + placelinetrack)
}
function mouse_watch(event, ele) {
    var x, x1, x2, y, y1, y2, cell, h, w, cx, cy, dx, dy, derajat, ang, light, data;
    eleBoundary = ele.get(0).getBoundingClientRect();
    x = event.clientX;
    y = event.clientY;

    h = Number(eleBoundary.height);
    w = Number(eleBoundary.width);
    cy = Number(eleBoundary.top) + h / 2;
    cx = Number(eleBoundary.left) + w / 2;

    x2 = x - cx;
    y2 = y - cy;
    yk = y2;
    xk = x2;

    y1 = Math.sqrt((Math.abs(yk) * Math.abs(yk)) + (Math.abs(xk) * (Math.abs(xk))));
    x1 = 0;
    dy = yk - y1;
    dx = xk - x1;
    rad = Math.atan2(dy, dx);
    derajat = rad * (360 / Math.PI);
    data = {
        angle: derajat,
        strech: y1
    }
    return data;
}

function gnatttimelinerange() {
    if ($("#gnatt .gnatttimelineRange").first().find(".gnatttimelineRangetrigger").length == 0) {
        $("#gnatt .gnatttimelineRange").first().append('<a href="#!" class="gnatttimelineRangetrigger w100 green absolute lighten-3 topleft0px padding5px brds20px tooltipped z1" data-position="top" data-tooltip="task 0.02%"></a>')
        }
    var p1 = $("#gnatt .gnatttimelineRange").first().get(0).getBoundingClientRect();
    var p2 = $("#gnatt .gnatttimelineRange").last().get(0).getBoundingClientRect().left + parseFloat($("#gnatt .gnatttimelineRange").last().outerWidth());
    $("#gnatt .gnatttimelineRange").find(".gnatttimelineRangetrigger").css({ "width": (p2 - p1.left) + "px" });
}
function placeTaskdisplayele(ele,eventtypes) {
    var x = ele.width();
    var y = ele.closest(".GnattScheduletask").width();
  if (y - 50 <  x) {
      ele.css({ "right": "-140px","left":"auto","color": "#000" });
        } else {
      if (eventtypes == "leave") {
          ele.css({ "right": "auto", "left": "0" });
      } else {
          ele.css({ "right": "auto", "left": "15px", "color": "#fff" });
      }
       
    }
  }
$(document).on("mouseover  touchstart", ".GnattScheduletask", function () {
    $(this).addClass("gnattOnSelectTask")
    $(this).find(".gnattHoverEle").removeClass("opacity_0");
    placeTaskdisplayele($(this).find(".taskdisplayele"))
});
$(document).on("mouseleave  touchstart", ".GnattScheduletask", function () {
    $(this).removeClass("gnattOnSelectTask")
    if (!$(this).hasClass("gnattOndown")) {
        $(this).closest(".GnattScheduletask").find(".gnattHoverEle").addClass("opacity_0");
        placeTaskdisplayele($(this).find(".taskdisplayele"),"leave")
    }
});
var gnattoffsetpoint, gnattdir;
$(document).on("mousedown  touchstart", ".gnattDragTrigger", function () {
     if (event.button == 0){
        $(this).closest(".GnattScheduletask").addClass("gnattActiveModule gnattOndown");
         if (!$(this).closest(".GnatttaskSchedulebox").hasClass("GetTaskShedulevaluesOndrag")){
             $(this).closest(".GnatttaskSchedulebox").addClass("GetTaskShedulevaluesOndrag")
           }
        if ($(this).hasClass("gnattDragleft")) {
            gnattdir ="left"
           } else if ($(this).hasClass("gnattDragright")) {
            gnattdir = "right"
            }
         gnattoffsetpoint = parseFloat($(".gnattActiveModule").width()) + parseFloat($(".gnattActiveModule").css(gnattdir))
      }
});


$(document).on("mousemove  touchmove", ".GetTaskShedulevaluesOndrag .shedulecolumns", function (e) {
    var xcord = e.clientX;
    gnattTAskAreaBYDates($(".gnattActiveModule"), xcord)
    placeTaskdisplayele($(".gnattActiveModule").find(".taskdisplayele"))
   
    GnattActiveModuleDep();
    
});
function GnattActiveModuleDep() {
  $(".gnattActiveModule").find(".waitcards").find("[gnattdepid]").each(function () {
        dependencyConnectingPoints($(this).attr("gnattdepid"));
   });
}

$(document).on("mouseup  touchend", ".GetTaskShedulevaluesOndrag .shedulecolumns", function (e) {
    var eleposmagnet = $(".gnattActiveModule").get(0).getBoundingClientRect()
    var eleposmagnetele = $(this).get(0).getBoundingClientRect();
    //lolololo
  //  alert('#' + $(elemd).find(".Gstartdate").attr("id") )
    if (gnattdir == "left") {
        var elemd = document.elementFromPoint(eleposmagnet.left, eleposmagnet.top);
        elemd = $(elemd).closest(".shedulecolumnsbox").next().find(".shedulecolumns");
        leftval = parseFloat($(".gnattActiveModule").css(gnattdir).replace("px", "")) - parseFloat(eleposmagnet.left - eleposmagnetele.left)
        $(".gnattActiveModule").css({ "left": leftval + "px" })
        var schdatetime = {
            sdateid: '#' + $(elemd).find(".Gstartdate").attr("id"),
            stimeid: '#' + $(elemd).find(".Gstarttime").attr("id"),
            ddateid: '#' +  $(".gnattActiveModule").find(".TaskGduedate").attr("id"),
            dtimeid: '#' +  $(".gnattActiveModule").find(".TaskGduetime").attr("id")
           }
        ScheduleTask($(".gnattActiveModule").attr("gnattTaskCardID"), schdatetime, 'ssd');

    } else if (gnattdir == "right") {
        var elemd = document.elementFromPoint(eleposmagnet.right, eleposmagnet.top);
        elemd = $(elemd).closest(".shedulecolumnsbox").prev().find(".shedulecolumns");
        gnattrightval = parseFloat($(".gnattActiveModule").css(gnattdir).replace("px", "")) - parseFloat(parseFloat(parseFloat(eleposmagnetele.left) + parseFloat($(this).width())) - parseFloat(parseFloat($(".gnattActiveModule").width()) + parseFloat(eleposmagnet.left)))
        $(".gnattActiveModule").css({ "right":  gnattrightval + "px" })
        var schdatetime = {
            sdateid: '#' + $(".gnattActiveModule").find(".TaskGstartdate").attr("id"),
            stimeid: '#' + $(".gnattActiveModule").find(".TaskGstarttime").attr("id"),
            ddateid: '#' + $(elemd).find(".Genddate").attr("id"),
            dtimeid: '#' + $(elemd).find(".Gendtime").attr("id")
             }
        ScheduleTask($(".gnattActiveModule").attr("gnattTaskCardID"),schdatetime,'sdd');
    }  
    gnattscrolltarget = $(".gnattActiveModule").attr("gnattTaskCardID")
    $(".gnattActiveModule").closest(".dragscroll").removeClass("ondown dragStop");
    $(".gnattActiveModule").find(".gnattHoverEle").addClass("opacity_0"); 
    $(".gnattActiveModule").removeClass("gnattActiveModule gnattOndown");
    $(this).closest(".GetTaskShedulevaluesOndrag").removeClass("GetTaskShedulevaluesOndrag");
   
    placeTaskdisplayele($(".gnattActiveModule").find(".taskdisplayele"), "leave")
    
    //dependencyConnectingPoints("qw12", "qw1kjhkjh");
    //dependencyConnectingPoints("qw12", "qweqqwegdh");
   
});


var dependecydir;
$(document).on("mousedown  touchstart", ".GnattdependecyTrigger", function () {
    if (event.button == 0) {
        $(this).closest(".GnattScheduletask").addClass("gnattActiveModule gnattOndown");
        if (!$(this).closest(".GnatttaskSchedulebox").hasClass("GetTaskLinkDependencyvaluesOndrag")) {
            $(this).closest(".GnatttaskSchedulebox").addClass("GetTaskLinkDependencyvaluesOndrag")
        }
        $(".gnattActiveModule").find(".dependencytrackerbase").show();
        if ($(this).hasClass("dependencyOnstart")) {
            $(".gnattActiveModule").find(".dependencytrackerbase").css({ "left": "-9px" })
            dependecydir = "left"
        } else if ($(this).hasClass("dependencyOnend")){
            $(".gnattActiveModule").find(".dependencytrackerbase").css({ "left": $(".gnattActiveModule").width() + "px" })
            dependecydir = "right"
        }
        $(".gnattActiveModule").find(".dependencytrackerpoint ").css({ "transform": "rotate(0deg)", "transform-origin": "top left" })
        $(".gnattActiveModule").find(".dependencytrackerline").css({ "width": "9px", "height": "2px", "border-bottom": "2px solid green" })
       
      }
});


 
$(document).on("mousemove  touchmove", ".GetTaskLinkDependencyvaluesOndrag .shedulecolumns", function (e) {
    if (dependecydir =="left"){
        $(".gnattActiveModule").find(".dependencytrackerbase").css({ "left": "0px" })
    }

    
    var x = mouse_watch(e, $(".gnattActiveModule").find(".dependencytrackerbase"));
     
    $(".gnattActiveModule").find(".dependencytrackerpoint").css({"transform": "rotate("+ x.angle+"deg)" })
    $(".gnattActiveModule").find(".dependencytrackerline ").css({ "height": x.strech + "px", "width": "2px", "border-left": "2px dashed green", "border-bottom": "none"})


});


$(document).on("mouseover  touchstart", ".dependencyConnectingpointbox", function () {
    $(this).css({"background":"orange","z-index":"99"})
})
$(document).on("mouseleave  touchend", ".dependencyConnectingpointbox", function () {
    $(this).css({ "background": "silver", "z-index": ""})
})
$(document).on("click", ".dependencyConnectingpointbox", function () {
    $thssdsdis = $(this);
   let cardid =  $(this).closest(".GnattScheduletask ").attr("gnatttaskcardid")
   let blockcardid =  $(this).attr("gnatttaskcardid")
    statustoast('<div class="fg1 f17px bold4">Do you want to delete Dependency ?<div class="right-align mt10px"><a href="#!" class="btn-flat waves-effect statustoastClose">Decline</a> <a href="#!" class="btn red waves-effect statustoastClose" onclick="DeleteDependencies(' + String("'blocking'") + ',' + cardid + ',' + blockcardid +')">Delete</a> </div></div>', '<i class="material-icons mt2 red-text">delete</i>')
    
})
$(document).on("mouseup  touchend", ".GetTaskLinkDependencyvaluesOndrag .shedulecolumns", function (e) {
    //iiiiiiiiiiiiiiiiiiiii
    var card1id = $(".gnattActiveModule").attr("gnatttaskcardid");
    var card2id = $(".gnattOnSelectTask:not(.gnattActiveModule)").attr("gnatttaskcardid");

    var timediff = Math.round(new Date(new Date($(".gnattOnSelectTask:not(.gnattActiveModule)").find(".TaskGstartdate").val()) - new Date($(".gnattActiveModule").find(".TaskGduedate").val())) / (1000 * 60 * 60 * 24));

   
    
    if (timediff < 1) {
        CreateDependencies(card2id, card1id, 'blocking');
    }
    else {
        var offsetForm = (dependecydir == "left") ? 0 : 1;
        LinkedDependencies({ "card1id": card1id, "card2id": card2id, "OffsetFrom": offsetForm, "OffsetDurationPeriodTypeID": $("[gnattdurationtype]").attr("gnattdurationtype"), "OffsetDuration": timediff });
         }

   dependencyConnectingPoints($(".gnattActiveModule").attr("id"));
    $(".gnattActiveModule").find(".dependencytrackerbase").hide();
    $(".gnattActiveModule").closest(".dragscroll").removeClass("ondown dragStop");
    $(".gnattActiveModule").removeClass("gnattActiveModule gnattOndown");
    $(this).closest(".GetTaskLinkDependencyvaluesOndrag").removeClass("GetTaskLinkDependencyvaluesOndrag");
    setTimeout(function () { GetAllTask(0, "AfterSchRet"); }, 100);
});

var elbund;
$(document).on("mousedown  touchstart", ".gnattTaskActionTrigger", function () {
   if (!$(this).closest(".GnatttaskSchedulebox").hasClass("GetTaskSchduleOnMOve")) {
        $(this).closest(".GnatttaskSchedulebox").addClass("GetTaskSchduleOnMOve")
    }
    $(this).closest(".GnattScheduletask ").addClass("gnattActiveModule")
    elbund = {
        posmod: $('.gnattActiveModule').get(0).getBoundingClientRect(),
        poscol: $('.gnattActiveModule').closest(".shedulecolumns").get(0).getBoundingClientRect()
    }

});
var gnattmoveaccess;
$(document).on("mousemove  touchmove", ".GetTaskSchduleOnMOve .shedulecolumns", function (e) {
    gnattmoveaccess = true
    if (!$(".GetTaskSchduleOnMOve").find(".gnattTaskActionTrigger").hasClass("cursor-move")) {
        $(".GetTaskSchduleOnMOve").find(".gnattTaskActionTrigger").addClass("cursor-move");
    }
    var posleftfmove = e.clientX - elbund.posmod.width / 2
 
   
    $(".gnattActiveModule").css({ "top": elbund.posmod.top + "px", "left": posleftfmove  + 'px', "width": $('.gnattActiveModule').width(), "right": "auto" })
    $('.gnattActiveModule').removeClass("wauto top0px").addClass("fixed-im")
    $(".taskSelectorForAction").css({ "height": $(".gnattActiveModule").closest(".shedulecolumns").height(), "width": $('.gnattActiveModule').width(), "left": $('.gnattActiveModule').css('left'), "top": elbund.poscol.top+"px"}).show();
    $(".GnattScheduletask").each(function () {
         
        dependencyConnectingPoints($(this).attr("id"));
    });
     
   
});
$(document).on("mouseup  touchend", ".GetTaskSchduleOnMOve .shedulecolumns", function (e) {
    if (gnattmoveaccess == true) {
        gnattmoveaccess = false;
        var elevaluecord = $(".taskSelectorForAction").get(0).getBoundingClientRect();
        var elem = document.elementFromPoint(elevaluecord.left, elevaluecord.top);
        var schdatetime = {
            sdateid: '#' + $(elem).find(".gnattcolumnpoints").find(".Gstartdate").attr("id"),
            stimeid: '#' + $(elem).find(".gnattcolumnpoints").find(".Gstarttime").attr("id"),
            ddateid: null,
            dtimeid: null
        }
        ScheduleTask($(".gnattActiveModule").attr("gnattTaskCardID"), schdatetime, 'ssd');
        $(".taskSelectorForAction").hide();
    }
 
    $(".GetTaskSchduleOnMOve").find(".gnattTaskActionTrigger").removeClass("cursor-move");
    $(".GetTaskSchduleOnMOve").removeClass("GetTaskSchduleOnMOve");
    $(".gnattActiveModule").addClass("wauto top0px").removeClass("fixed-im"); 
    $(".gnattActiveModule").removeClass("gnattActiveModule");
   
 
    
  

    });
$(document).on("mouseup  touchend", ".gnattTaskActionTrigger", function () {
    if (gnattmoveaccess == true) {
        gnattmoveaccess = false;
        var elevaluecord = $(".taskSelectorForAction").get(0).getBoundingClientRect();
        var elem = document.elementFromPoint(elevaluecord.left, elevaluecord.top);
        var schdatetime = {
            sdateid: '#' + $(elem).find(".gnattcolumnpoints").find(".Gstartdate").attr("id"),
            stimeid: '#' + $(elem).find(".gnattcolumnpoints").find(".Gstarttime").attr("id"),
            ddateid: null,
            dtimeid: null
        }
        ScheduleTask($(".gnattActiveModule").attr("gnattTaskCardID"), schdatetime, 'ssd');
        $(".taskSelectorForAction").hide();
    }
 
    $(this).removeClass("cursor-move");
    $(".gnattActiveModule").addClass("wauto top0px").removeClass("fixed-im");
    $(".GetTaskSchduleOnMOve").removeClass("GetTaskSchduleOnMOve");
    $(".gnattActiveModule").removeClass("gnattActiveModule");
    
   
});
 
//...................................Assigned Task ................
function assignedTaskByAndTOfn() { 

    ResponseTaskBoardFolderDetails('get',0,undefined, true);


    var record = {
        OnlyMyCards: 1,
       
        recordtype : "assignedTask"
    }
    var task = {folderid: 0}
    GetAllTask(task, undefined, record, undefined, undefined);
    MYtemplateStatusTypeReturn(true,0);
    //.mmmmmm
}
//............................................................ScheduleTask..............................
function ScheduleTask(taskid,datetimeobj, actiontype) {
    if (actiontype != undefined) {
        if (actiontype == "ssd") {
            actiontype = "Set Start Date"
        } else if (actiontype == "sdd")  {
            actiontype = "Set Due Date"
        } else if (actiontype == "sas") {
            actiontype = "Set  Actual Start"
        } else if (actiontype == "sae") {
            actiontype = "Set  Actual End"
        }
       } else {
        actiontype = "Set Start Date"
    }
     
    $sdate = $(datetimeobj.sdateid).val()
    $stime = $(datetimeobj.stimeid).val()
    $sdatetime = (datetimeobj.sdateid != null) ? $sdate + "," + $stime : '';
    $ddatetime = (datetimeobj.ddateid != null) ? $(datetimeobj.ddateid).val() + "," + $(datetimeobj.dtimeid).val() : '';
    setTimeout(function () {
        if (notblank(taskid) == true) {
            if (notblank($sdate) == true) {
                if (notblank($stime) == true) {
                    statustoast("Your task is scheduling")
                    TaskBoardFolderTaskActionAG(FolderTaskObj({ Action: actiontype, TaskCardID: taskid, StartDateTime: $sdatetime, DueDateTime: $ddatetime}), "SchTaskReturn")
                } else {
                    warningtoast($(datetimeobj.stimeid).attr("invalidmsg"));
                }
            } else {
                warningtoast($(datetimeobj.sdateid).attr("invalidmsg"));
            }
        } else {
            errortoast("Unexpected issue  43543");
        }
    }, 10);

}
function SchTaskReturn(sts, val) {
    if (sts == true) {
        donetoast("Your task is Schedule");
        GetAllTask(0, "AfterSchRet");
       
        
    } else {
        errortoast("Unexpected issue  90820");
    }

}
function AfterSchRet(sts) {
    if (sts == true) {
        if ($('[name="FolderlistView"][value="4"]').is(":checked")) {
           ArrangePosOFTaskEleItem();
         //  GnattReady();
        }
       
    } else {
        errortoast("Unexpected issue  0895");
    }
}
//.................................................... Add or  Del  lineup........................................
var lineupaction;
function LineupTask(action, Lineuptaskid) {
    if (Lineuptaskid != undefined) {
        LineupTaskAction(action, Lineuptaskid)
    }
    else  if (action == "add") {
         lineupaction = action
         GetAllTask(0, undefined, "onchange", undefined, "SelectLineupTask");
    }
 }
function SelectLineupTask(Lineuptaskid) {
    LineupTaskAction(lineupaction, Lineuptaskid);
}
function LineupTaskAction(action, Lineuptaskid) {
    setTimeout(function () {
        if (notblank(Lineuptaskid) == true && notblank(action) == true) {
            if (action == "add") {
                statustoast("Your Task is adding  to lineup");
                action = "Add to Lineup";
            } else if (action == "delete") {
                statustoast("Your Task is deleting  from lineup");
                action = "Remove From Lineup";
            }
            TaskBoardFolderTaskActionAG(FolderTaskObj({ Action: action, TaskCardID: Lineuptaskid}), "LineUpTaskReturn")
        } else {
            errortoast("Unexpected issue 09032")
        }
    }, 10)
}
function LineUpTaskReturn(sts,val) {
    if (sts == true) {
        if (lineupaction == "add") {
            donetoast("Your  Task is Added to lineup")
        } else {
            donetoast("Your  Task is deleted from lineup")
        }
       
    }
    else if (sts == false){
        errortoast("Unexpected issue 09032")
    }
    lineupaction = null;
}
function GetTaskPriority(obj) {
    TaskBoardFolderTaskActionAG(FolderTaskObj({ Action: "Get Priority", TaskPriorityID:obj}))
}
function SetTaskPriority(obj) {
    statustoast("Task Priority  is Setting ...")
    TaskBoardFolderTaskActionAG(FolderTaskObj({ Action: "Set Priority", TaskPriorityID: obj.TaskPriorityID, TaskCardID: obj.TaskCardID,TaskListID:obj.TaskListID}), "seTtaskPriorityRetfn");

}
function seTtaskPriorityRetfn(sts,data) {
    if (sts == true) {
        donetoast("Task Priority  is set");
        GetAllTask(data)

}else {
    errortoast("Unexpected Error 08128")
}
}
//                 .............................Delete Task.....................

function DeleteTask(taskId) {

    if (taskId != undefined) {
        setTimeout(function () {
            statustoast("Your Task is Deleting")
            TaskBoardFolderTaskActionAG(FolderTaskObj({ Action: "Delete", TaskCardID: taskId}), "taskCardDelteRet");
        }, 10)
    }
    else {
        errortoast("Unexpected Issue 3257")
    }
}
function taskCardDelteRet(sts) {
    if (sts == true) {
        donetoast("Your Task is deleted");
        if ($("#taskboardSingleTask").hasClass("open")) {
            $("#taskboardSingleTask").modal("close")
        }
      
    } else {
        errortoast("Unexpected Issue 09897")
    }
}


//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~Assign task ~~~~~~~~~~~~~~~~~~~~~~~~~~~
$(document).on("click", ".removetotask", function () {
    $(this).closest(".taskboardassignlist").addClass("assignremove");


    setTimeout(function () { StringReturn(".taskboardassignlist:not('.assignremove')", "assignchannelid", "assignPeopleToTask") }, 100)
});
function taskAssignedfrindsList(folderID,refn) {
    setTimeout(function () {
        if (notblank(folderID) == true) {
            TaskBoardFolderTaskActionAG(FolderTaskObj({ Action: "get", TaskFolderID:folderID}), refn,"assignfriends");
        }
        else {
            errortoast("Unexpected error 08218");
        }
   }, 10)
}
function assignPeopleToTask(mystring) {
    setTimeout(function () {
        statustoast("Your Selection Is in procossecing...")
        TaskBoardFolderTaskActionAG(FolderTaskObj({ Action: "Assign Task", TaskCardID: currentTaskfolderTaskid,TaskListAssignments:mystring }), "assignPeopleTotaskReturn");
    }, 10)
}
function assignPeopleTotaskReturn(sts) {
    if (sts == true) {
        setTimeout(function () {
            TaskBoardFolderTaskActionAG(FolderTaskObj({ Action: "get", TaskCardID: currentTaskfolderTaskid }), "AssignFriendRefreturn", "assignfriends");

        }, 10)
    } else if (sts == false) { setTimeout(function () { warningtoast("Unexpected issue (9078)") }, 10) }
}
function AssignFriendRefreturn(sts) {
    if (sts == true) {
        donetoast("Your Assign People  is set");
        AndroidNotification({ ToFeedChannelID: feedchannelid, msg: "Task assigned" })
    } else if (sts == false) { setTimeout(function () { warningtoast("Unexpected issue (78485)") }, 10) }
}
//''''''''''''''''''''''''''''''''''''''''''''''''''''''''''MOve Task..............................

$(document).on("click", ".MoveTaskToOtherList", function () {
    $("#select_listname_task").modal("open");
    GetFolderList(0, "MovecardListSelection", "MoveTocard");
});

$(document).on("touchstart", "#AllTaskBoardviews .folderlTaskitem", function (e) {
    $(this).addClass("MySelectedTask");
    $this = $(this)
    setTimeout(function () { holdEvent($this, "MoveTaskOnhold", "MoveTaskOnNormal") }, 1);
});
function taskSelection(sts) {
    if (sts == true) {
        $("#AllTaskBoardviews .MySelectedTask").addClass("MySelectedTaskActive");
        $("#AllTaskBoardviews .MySelectedTaskActive").closest(".folderListitem").addClass("withcr");
        $("#AllTaskBoardviews .folderListitem:not(.withcr)  .folderlTaskitem").addClass("disabled-content");
        currentTaskfolderListid = $("#AllTaskBoardviews .MySelectedTaskActive").closest(".folderListitem").find("[tasklfolderlistid]").attr("tasklfolderlistid");
        $("#AllTaskBoardviews").find(".folderListitemaction.createnewTaskAction").addClass("hide");
        $("#AllTaskBoardviews").find(".folderListitem:not(.withcr) .folderListitemaction.taskMoveAction").removeClass("hide");
        $("#AllTaskBoardviews").find(".folderListitemaction.taskslectionCancel").removeClass("hide");
        $("#AllTaskBoardviews .MySelectedTaskActive").closest(".folderListitem").find(".folderListitemaction.taskMoveAction").addClass("hide");
    } else if (sts == false) {
        $("#AllTaskBoardviews .folderListitem").removeClass("withcr");
        $("#AllTaskBoardviews .folderListitem .folderlTaskitem").removeClass("disabled-content");
        currentTaskfolderListid = $("#AllTaskBoardviews .MySelectedTaskActive").closest(".folderListitem").find("[tasklfolderlistid]").attr("tasklfolderlistid");
        $("#AllTaskBoardviews").find(".folderListitemaction.createnewTaskAction").removeClass("hide");
        $("#AllTaskBoardviews").find(".folderListitem:not(.withcr) .folderListitemaction.taskMoveAction").addClass("hide");
        $("#AllTaskBoardviews").find(".folderListitemaction.taskslectionCancel").addClass("hide");
        $("#AllTaskBoardviews .MySelectedTaskActive").closest(".folderListitem").find(".folderListitemaction.taskMoveAction").addClass("hide");
        $("#AllTaskBoardviews .MySelectedTaskActive").removeClass("MySelectedTaskActive");
        $("#AllTaskBoardviews .taskslectionCancelmsg").text("")
    }
}
function MoveTaskOnhold() {
    taskSelection(true)
}
$(document).on("click", "#AllTaskBoardviews .taskslectionCancel", function (e) {
    taskSelection(false)

})
$(document).on("change", "#AllTaskBoardviews .taskselection", function (e) {
    var chekedlenth = $("#AllTaskBoardviews .taskselection:checked").length;
    if (chekedlenth <= 10) {
        $("#AllTaskBoardviews .MySelectedTaskActive").closest(".folderListitem").find(".folderListitemaction.taskslectionCancel .taskslectionCancelmsg").text(chekedlenth + "/10")
    }
    else {
        $(this).removeAttr("checked")
        $(this).prop("checked", false);
        setTimeout(function () { warningtoast("choose only 10 task at a time") }, 2);
    }
});
var movingtaskCount = 0, Allselectedtaskid, movehereListId;
$(document).on("click", "#AllTaskBoardviews .taskMoveAction", function (e) {
    if ($("#AllTaskBoardviews .taskselection:checked").length > 0) {
        movehereListId = $(this).closest(".folderListitemactionBox").find("[tasklfolderlistid]").attr("tasklfolderlistid");
        Allselectedtaskid = []
        $("#AllTaskBoardviews .taskselection:checked").each(function () {
            var x = $(this).attr("Selectedtaskid");
            Allselectedtaskid.push(x);
            if (Allselectedtaskid.length == $("#AllTaskBoardviews .taskselection:checked").length) {
                currentTaskfolderTaskid = Allselectedtaskid[movingtaskCount]
                MoveTocard(movehereListId);
            }
        });

    } else {
        setTimeout(function () { warningtoast("Select minimum 1 task") }, 1)
    }
})
//function gomovetask() {
//      Allselectedtaskid[movingtaskCount]
//    MoveTocard(movehereListId);
//}
function MoveTaskOnNormal() {
    if ($(".MySelectedTask").length > 0) {
        $(".MySelectedTask").removeClass("MySelectedTask")
    }
}
function MovecardListSelection() {
    $("#select_listname_task").find("[listidno='" + currentTaskfolderListid + "']").closest(".cr_toggle").addClass("disabled-content")
    $("#select_listname_task").find("[listidno]").first().get(0).scrollIntoView();

}
var holdCurrentTaskfolderListid;
function MoveTocard(movinglistid) {
    statustoast('<div class="d-flex alignv"><div class="fg1">Your Task  is moving...</div><span class="ml5px grey-text text-darken-2 bold">' + movingtaskCount + '/' + (Allselectedtaskid.length) + '</span></div><progress value="' + movingtaskCount + '" max="' + (Allselectedtaskid.length) + '">', undefined, "infinite");

    setTimeout(function () {
        TaskBoardFolderTaskActionAG(FolderTaskObj({ Action: "Move Task", TaskCardID: currentTaskfolderTaskid, TaskListAssignments: null, MovetoTaskListID: movinglistid}), "movetotaskReturn");
        holdCurrentTaskfolderListid = currentTaskfolderListid
        currentTaskfolderListid = movinglistid;
    }, 10)


}
function movetotaskReturn(sts) {
    if (sts == true) {
        setTimeout(function () {

            TaskBoardFolderTaskActionAG(FolderTaskObj({ Action: "get", TaskCardID: currentTaskfolderTaskid }), "TaskgetInarrayreturn")
        }, 10)
    } else if (sts == false) { setTimeout(function () { warningtoast("Unexpected Issue (086560)") }, 10) }
}
function TaskgetInarrayreturn(sts) {

    if (sts == true) {
        if (movingtaskCount == Allselectedtaskid.length - 1) {
            AndroidNotification({ ToFeedChannelID: feedchannelid, msg:"Task card  is moved" })
            donetoast("Your Task is   moved");
            movingtaskCount = 0
            taskSelection(false)
            CurrentTaskListViewSlide();

        } else {
            movingtaskCount++
            setTimeout(function () {
                currentTaskfolderListid = holdCurrentTaskfolderListid;
                currentTaskfolderTaskid = Allselectedtaskid[movingtaskCount];

                MoveTocard(movehereListId)
            }, 100);
        }

    }
    else if (sts == false) { setTimeout(function () { warningtoast("Unexpected Issue (7687)") }, 10) }
}


//''''''''''''''''''''''''''''''''''''''''''''''''''''''''''Copy Task..............................
$(document).on("click", ".CopyTaskToList", function () {
    CopyTocard()
});
function CopyTocard() {
    statustoast("Your Task  is copying...")
    setTimeout(function () {
        TaskBoardFolderTaskActionAG(FolderTaskObj({ Action: "Copy Task", TaskCardID: currentTaskfolderTaskid }), "copytotaskReturn");
    }, 10)
}
function copytotaskReturn(sts, res) {
    if (sts == true) {
        currentTaskfolderTaskid = res
        TaskBoardFolderTaskActionAG(FolderTaskObj({ Action: "get", TaskCardID: currentTaskfolderTaskid }), "Copygetreturn")
        setTimeout(function () { donetoast("Your Task is Copied") }, 10)
    } else if (sts == false) { setTimeout(function () { warningtoast("Unexpected Issue (086560)") }, 10) }
}
function Copygetreturn(sts) {
    if (sts == false) { setTimeout(function () { warningtoast("Unexpected Issue (9534)") }, 10) }
}

// /........................................................taskboardTaskShorting.......................................................
function taskboardTaskShorting(shortingid) {
    //A8888888888
    if (shortingid != undefined) {
        currentSortOption = shortingid;
    }
    if ([0, 2, 3, 4].includes(currentSortOption)) {
        if (currentSortOption == 4) {
            GetCustomfieldsVal('all', "GroupBYcustomFieldvalRet")
            GetCustomFields(undefined, undefined, {fn:'SelectCustomFieldGroupBy'})
            $("#CustomfieldsSelection").modal("open");
        } else {
            GetAllTask(0);
        }

    }
    else if (currentSortOption == 1) {
        activitytemplates(0);
    }

   // TaskViewsSetting()

}
function SelectCustomFieldGroupBy(fieldvalue) {

    GetAllTask(0, undefined, undefined, fieldvalue);
    //TaskViewsSetting({ GroupOnCustomFieldID: fieldvalue})
}

function ColumnfortaskSelection(obj) {
    TaskViewsSetting({DisplayCustomIDFieldsList: obj.fieldvalue, fn: 'reftaskviewdfields' });
 }
function reftaskviewdfields(sts) {
    if (sts == true) {
        TaskViewsSetting({ ActionType: "Get" });
        if (notblank(tasksidColumnfortask) == true) {
            customfieldsAccesswithdata({ taskid: tasksidColumnfortask })
        }
        
     }
}
var tasksidColumnfortask;
function Columnfortask(obj){
    TaskViewsSetting({ ActionType: "Get" });
    tasksidColumnfortask = obj.taskid
    customfieldsAccesswithdata(obj.taskid)
}
function AddColumnfortask(obj) {
 TaskViewsSetting({ ActionType: "Get", fn: 'addColtasfikret', TaskViewName: obj.viewname });
 }
function addColtasfikret(sts, res) {
    if (sts == true) {
        GetCustomFields(undefined, undefined, { fn: 'ColumnfortaskSelection', selectarr: res.DisplayCustomIDFieldsList,type:'checkbox'})
        $("#CustomfieldsSelection").modal("open");
        
    } else {
        errortoast("Unexpected eror 007898")
    }
}

//-----------------------------------------------------------------------------------------Activitytemplates....................................

function ActivityTempObj(ActionType, TemplateID, TemplateName, TaskActivityStatusTypeID, TaskActivityStatusID, TaskActivityStatus, TaskActivityStatusColorCode, Active) {
    if (notblank(loginfeedchannelid) == true && notblank(feedchannelid) == true && notblank(currentTaskfolderid) == true && notblank(currentTaskfolderListid) == true) {
        if (typeof TemplateID == 'object') {
            if (TemplateID.feedchannelid != undefined) {
                $FeedChannelID = TemplateID.feedchannelid
            } else {
                $FeedChannelID = feedchannelid
                
            }
            if (TemplateID.tempid != undefined) {
                $TemplateID = TemplateID.tempid
            } else {
                $TemplateID = TemplateID
                
              }
            if (TemplateID.folderid != undefined) {
                $TaskFolderID = TemplateID.folderid
             } else {
                 $TaskFolderID = currentTaskfolderid
              }
            if (TemplateID.listid != undefined) {
                $TaskListID = TemplateID.listid
            } else {
                 $TaskListID = currentTaskfolderListid
                 }
              
        } else {
            $TemplateID = TemplateID
            $TaskFolderID = currentTaskfolderid
            $TaskListID = currentTaskfolderListid
            $FeedChannelID = feedchannelid
        }

        var tfolderListobj = {
            ActionType: ActionType,
            FeedChannelID: $FeedChannelID,
            TemplateID: $TemplateID ,
            TemplateName: TemplateName,
            TaskActivityStatusTypeID: TaskActivityStatusTypeID,
            TaskActivityStatusID: TaskActivityStatusID,
            TaskActivityStatus: TaskActivityStatus,
            TaskActivityStatusColorCode: TaskActivityStatusColorCode,
            Active: Active,
            TaskFolderID: $TaskFolderID ,
            TaskListID:$TaskListID,
        }
        return tfolderListobj;
    }
    else {
        errortoast("Unexpected Issue   (2452)")
    }
}

function activitytemplates(tempid,) {

    setTimeout(function () { TaskBoardActivityTempActionAG(ActivityTempObj("get", tempid), "activityreturnres") }, 10)
}
function activityreturnres(sts, res) {
    if (sts == true) {
        TaskBoardActivityTempActionAG(ActivityTempObj("Get Status Types", 0), "activityStstTypereturnres");
    }
    else if (sts == false) {
        errortoast("Unexpected Issue   (2342)")
    }
}
function activityStstTypereturnres(sts, res) {
    if (sts == true) {
        TaskBoardActivityTempActionAG(ActivityTempObj("Get Status", currentTempId), "tempstsreturn");
        setTimeout(function () { scrollinview($("#Allfolderactivitytemplates")) }, 100)
    }
    else if (sts == false) {
        errortoast("Unexpected Issue   (9782)")
    }
}
$(document).on("change", ".TempStatus", function () {
    TempStatus($(this).attr("tempid"))
});
function TempStatus(tempid) {
    if (tempid != undefined) {
        currentTempId = tempid
        TaskBoardActivityTempActionAG(ActivityTempObj("Get Status", currentTempId), "tempstsreturn");
    }
    else {
        setTimeout(function () { errortoast("Unexpected Issue   (2342)") }, 10)
    }
    //  AddEditActivityStsTemp();
}

$(document).on("click", "#addEditActivitytempAction", function () {
    setTimeout(function () {
        if (notblank(loginfeedchannelid) == true && notblank(feedchannelid) == true) {
            var tempname = $("#addeditTempName").val();
            if (notblank(tempname) == true) {
                setTimeout(function () {
                    statustoast("your Template is Saveing ...")
                    TaskBoardActivityTempActionAG(ActivityTempObj("Insert", "0", tempname), "ActivityTempUpdation")
                }, 10);

            } else {
                setTimeout(function () {
                    warningtoast($("#addeditTempName").attr("invalidmsg"))
                }, 10)

            }


        } else {
            errortoast("Unexpected Issue   (2547)")
        }
    }, 10)

});
function ActivityTempUpdation(sts, res) {
    if (sts == true) {
        if (res != 0) {
            setTimeout(function () {
                statustoast("Your activity template is saved");
                statustoast("Saving Template Status ...")
                temptempId = res
                activitytempStatusInsert()
            }, 10);
        }
        else {
            setTimeout(function () { warningtoast("This template name already in use") }, 10);
        }


    }
    else if (sts == false) {
        errortoast("Unexpected Issue   (3432)")

    }
}
var ActivitytempstatusinsertCount = 0;
var temptempId;
function activitytempStatusInsert(res) {


    TaskBoardActivityTempActionAG(ActivityTempObj("Insert Status", temptempId, null, taskboardGlobal[ActivitytempstatusinsertCount].taskactivitystatustypeid, 0, taskboardGlobal[ActivitytempstatusinsertCount].taskactivitystatus, taskboardGlobal[ActivitytempstatusinsertCount].taskactivitystatuscolorcode, 0), "ActivityTempStausinsertret")
}
function ActivityTempStausinsertret(sts, res) {
    if (sts == true) {
        if (taskboardGlobal.length - 1 == ActivitytempstatusinsertCount) {
            setTimeout(function () {
                TaskBoardActivityTempActionAG(ActivityTempObj("get", temptempId))

                $("#addeditActivitiesTemplates").modal("close");
                donetoast("Your template is Saved")
            }, 10);

        } else {
            ActivitytempstatusinsertCount++
            activitytempStatusInsert()
        }

    }
    else if (sts == false) {
        errortoast("Unexpected Issue   (31523)")
    }
}


function tempstsreturn(sts) {
    if (sts == false) {
        errortoast("Unexpected Issue   (5282)")
    }
}


function AddEditActivityStsTemp(templateid,FeedchannelId,folderid,listid) {
    ///jjjjjjjjjjj
      if (templateid == undefined) {
        templateid =  currentTempId
       }
    var tempobj = {
        feedchannelid:FeedchannelId,
        tempid: templateid,
        folderid: folderid,
        listid: listid
       }
    setTimeout(function () { TaskBoardActivityTempActionAG(ActivityTempObj("get", tempobj), "MytemplateReturn", "single") }, 10);
   // setTimeout(function () { TaskBoardActivityTempActionAG(ActivityTempObj("get",0), "MytemplateReturn", "single") }, 10);
}
function MytemplateReturn(sts, res) {
    if (sts == true) {
      //  TaskBoardActivityTempActionAG(ActivityTempObj("Get Status Types", res), "MYtemplateStatusTypeReturn")
        TaskBoardActivityTempActionAG(ActivityTempObj("Get Status Types", res), "MYtemplateStatusTypeReturn")
    }
    else if (sts == false) { errortoast("Unexpected Issue   (8714)") }
}
function MYtemplateStatusTypeReturn(sts, res) {
    if (sts == true) {
        TaskBoardActivityTempActionAG(ActivityTempObj("Get Status", res), "MYtemplateStatusReturn");
       // TaskBoardActivityTempActionAG(ActivityTempObj("Get Status", res), "MYtemplateStatusReturn");
    }
    else if (sts == false) {
        errortoast("Unexpected Issue   (3432)")
    }
}
function MYtemplateStatusReturn(sts) { if (sts == false) { errortoast("Unexpected Issue   (3432)") } }

//.......................................................custom fields.........................................\
function TaskBoardCustomFieldsObj(ActionType, FieldID, TaskListID, CustomFieldTypeID, FieldName, FieldColor, options, OptionsColors, Pinned, GuestCanSee, Required) {
    if (notblank(loginfeedchannelid) == true && notblank(feedchannelid) == true && notblank(currentTaskfolderid) == true && notblank(currentTaskfolderListid) == true) {
        var tfolderListobj = {
            ActionType: ActionType,
            FeedChannelID: feedchannelid,
            TaskFolderID: currentTaskfolderid,
            TaskListID: TaskListID,
            FieldID: FieldID,
            FieldName: FieldName,
            CustomFieldTypeID: CustomFieldTypeID,
            FieldColor: FieldColor,
            options: options,
            OptionsColors: OptionsColors,
            Pinned: Pinned,
            GuestCanSee: GuestCanSee,
            Required: Required
        }
        return tfolderListobj;
    }
    else {
        errortoast("Unexpected Issue   (67652)")
    }
}
/// indsert update custom field
$(document).on("click", "#customfieldCreate", function () {
    CreateCustomFieldvalidation()
});
function setcustomfieldlistid(listid) {
    $("#createcustomfields").attr("customfieldlistid", listid)
    
}

function CreateCustomFieldvalidation() {
    setTimeout(function () {
        if (notblank(loginfeedchannelid) == true && notblank(feedchannelid) == true) {
            setTimeout(function () { fieldsValidation($("#createcustomfieldSelection .fc-valid"), "CreateCustomfields") }, 10)
        } else {
            setTimeout(function () { warningtoast("Unexpected Error 0985") }, 10);
        }
    }, 10)

}
function CreateCustomfields(validationvalueobj) {
    var customfieldNameVal, customfieldTypeVal, customfieldRequireVal, customfieldPinnedVal, customfieldGuestVal, customfieldsOptionsColorsval, customfieldsOptionsval;
    var customfieldsOptionvalidation = false;

    for (var i = 0; i < validationvalueobj.length; i++) {
        var validationvalue = validationvalueobj[i]
        if (validationvalue.sts == true) {
            var datavalue = $("#" + validationvalue.id).val();
            switch (validationvalue.id) {
                case "customfieldName":
                    customfieldNameVal = datavalue
                    break;
                case "customfieldType":
                    customfieldTypeVal = datavalue
            }
            if (i == validationvalueobj.length - 1) {
                var fieldColorVal;
                if ($("#customfieldColor").attr("value") != undefined && $("#customfieldColor").attr("value") != "") {
                    fieldColorVal = $("#customfieldColor").attr("value");
                } else {
                    fieldColorVal = null;
                }
                $(".customfieldcb").each(function () {
                    if ($(this).attr("id") == "customfieldPinned") {
                        if ($(this).is(":checked")) {
                            customfieldPinnedVal = 1
                        } else {
                            customfieldPinnedVal = 0
                        }

                    }
                    else if ($(this).attr("id") == "customfieldGuest") {
                        if ($(this).is(":checked")) {
                            customfieldGuestVal = 1
                        } else {
                            customfieldGuestVal = 0
                        }
                    }
                    else if ($(this).attr("id") == "customfieldRequire") {
                        if ($(this).is(":checked")) {
                            customfieldRequireVal = 1
                        } else {
                            customfieldRequireVal = 0
                        }
                    }
                });
                if ($(".customfieldOption").length > 0) {
                   
                    //optionValueColorsStrings = CommaStringCreater(custFields.options, "copy", custFields.optioncolors).split(",");
                    for (var i = 0; i < $(".customfieldOption").length; i++) {

                        var optionval = $(".customfieldOption").eq(i).find(".customfieldOptionVal").val();
                        var optioncolor = $(".customfieldOption").eq(i).find(".customfieldOptionColor").attr("value");
                        if (customfieldTypeVal == "Ratings") {
                            var x = optionval
                            optionval = CommaStringCreater(x, "count");
                            optioncolor = CommaStringCreater(x,"copy", optioncolor)

                           }
                       
                        if (notblank(optionval) == true) {
                            
                             if (customfieldsOptionsval == undefined) {
                                customfieldsOptionsval = optionval
                            }
                            else {
                                customfieldsOptionsval = customfieldsOptionsval + "," + optionval
                            }
                            if (customfieldsOptionsColorsval == undefined) {
                                customfieldsOptionsColorsval = optioncolor
                            }
                            else {
                                customfieldsOptionsColorsval = customfieldsOptionsColorsval + "," + optioncolor
                            }

                            if (i == $(".customfieldOption").length - 1) {
                                customfieldsOptionvalidation = true;

                            }
                        }
                        else {
                            var x = $(".customfieldOption").eq(i).find(".customfieldOptionVal").attr("invalidmsg")
                            setTimeout(function () { warningtoast(x) }, 10)
                            i = $(".customfieldOption").length
                        }

                    }
                } else {
                    customfieldsOptionvalidation = true
                }
                if (notblank($("#createcustomfieldSelection").attr("customfieldlistid")) == true) {
                    $customfieldListiD = $("#createcustomfieldSelection").attr("customfieldlistid");
                } else {
                    $customfieldListiD = 0
                }
                if ($("#customfieldCreate").hasClass("Insert") && customfieldsOptionvalidation == true) {
                    if ($("#customfieldType").attr("fieldsTypeId") != undefined && $("#customfieldType").attr("fieldsTypeId") != "") {
                        customfieldTypeVal = $("#customfieldType").attr("fieldsTypeId");
                    } else {
                        setTimeout(function () { errortoast("Unexpected Error 90382") }, 10);
                    }
                    setTimeout(function () { statustoast("Your Custom Field is adding...") }, 10);
                    setTimeout(function () { TaskBoardCustomfieldsAG(TaskBoardCustomFieldsObj("insert", 0, $customfieldListiD, customfieldTypeVal, customfieldNameVal.toUpperCase(), fieldColorVal, customfieldsOptionsval, customfieldsOptionsColorsval, customfieldPinnedVal, customfieldGuestVal, customfieldRequireVal), "CustomFieldRetSts") }, 10);
                }
                else if ($("#customfieldCreate").hasClass("update") && customfieldsOptionvalidation == true) {
                    var updatefieldID = $("#customfieldCreate").attr("UpdatefieldID")
                    setTimeout(function () { statustoast("Your  Field is updating... :(") }, 10);
                    setTimeout(function () { TaskBoardCustomfieldsAG(TaskBoardCustomFieldsObj("update", updatefieldID, 0, customfieldTypeVal, customfieldNameVal.toUpperCase(), fieldColorVal, customfieldsOptionsval, customfieldsOptionsColorsval, customfieldPinnedVal, customfieldGuestVal, customfieldRequireVal), "CustomFieldRetSts") }, 10);


                }

            }
        }
        else if (validationvalue.sts == false) {
            warningtoast($("#" + validationvalue.id).attr("invalidmsg"));
            i = validationvalueobj.length - 1
        }
    }


}
//..............................................delete.........custom fields.....
function CustomFieldsDeleteAlert(fieldId) {
    setTimeout(function () { statustoast('<div class="fg1 f17px bold4">Do you want to delete field ?<div class="right-align mt10px"><a href="#!" class="btn-flat waves-effect statustoastClose">Decline</a> <a href="#!" class="btn blue waves-effect" onclick="CustomFieldsDelete(' + fieldId + ')">Delete</a> </div></div>', '<i class="material-icons mt2 red-text">delete</i>') }, 100)
}
function CustomFieldsDelete(fieldId, listid) {
    if (listid == undefined) {
        listid = 0
    }
    setTimeout(function () { statustoast("Your Custom Field is Deleting") }, 10);
    setTimeout(function () { TaskBoardCustomfieldsAG(TaskBoardCustomFieldsObj("Delete", fieldId, listid), 'deleteCustomRet') }, 10);
}
function deleteCustomRet(val) {
    if (val == true) {
        if ($("#createcustomfieldSelection").hasClass("open")) {
            $("#createcustomfieldSelection").modal('close')
        }

        setTimeout(function () { donetoast("Your Custom Field is Deleted") }, 10);
    } else if (val == false) {
        setTimeout(function () { errortoast("Unexpected Issue 67854") }, 10)
    }
}

function GetAllCustomFieldType() {
    setTimeout(function () { TaskBoardCustomfieldsAG(TaskBoardCustomFieldsObj("Get Custom Field Type"), "createdgetfieldret") }, 10);
}
var GetCustomFieldsCompleteRet;
function GetCustomFields(fieldID, ListID, onchFn, completeretfn) {
    GetCustomFieldsCompleteRet = completeretfn
    if (fieldID == undefined) {
        fieldID = 0
    }
    if (ListID == undefined) {
        ListID = 0
    }
    setTimeout(function () { TaskBoardCustomfieldsAG(TaskBoardCustomFieldsObj("Get", fieldID, ListID), "GetAllCustomFieldType", onchFn) }, 10);
}
function CustomFieldRetSts(val, res) {
    if (val == true) {
        $("#createcustomfieldSelection").modal("close");
        if ($("#createcustomfields").hasClass('open')) {
            $("#createcustomfields").modal("close");
        }
        if ($("#customfieldCreate").hasClass("update")) {
            setTimeout(function () { donetoast("Your Custom Field is updated") }, 10);
        } else {
            setTimeout(function () { donetoast("Your Custom Field is added") }, 10);
        }

        GetCustomFields(0)

    } else if (val == false) {
        setTimeout(function () { errortoast("Unexpected Issue 0390") }, 10)
    }
}
function createdgetfieldret(sts) {
    if (sts == true) {
        
       
    }
    else if (sts == false) {
        setTimeout(function () { errortoast("Unexpected error 9830") }, 10)
    }
    if (GetCustomFieldsCompleteRet != undefined) {
        var x = GetCustomFieldsCompleteRet.fn + '(' + sts + ',' + GetCustomFieldsCompleteRet.fnv +')'
        setTimeout(x, 10);
        GetCustomFieldsCompleteRet = undefined;
    }
}
//................................user interact ..customfields..................................................................

function customfieldsOptionChange(ele, InpID, type) {

    if ($("#NewTAskCustomfields").hasClass("open")) {
        if (type != 1) {
           
        }
           
        }
    else {
         var bstr = CommaStringCreater(ele.closest(".domclickmodalbox").find("[name='" + ele.attr("name") + "']"))
                      ele.closest(".domclickmodalbox").find("#" + InpID).val(bstr);
        var CustomfieldIDs = ele.closest(".domclickmodalbox").find("#" + InpID).closest("[CustomfieldID]").attr("CustomfieldID");
                var y = bstr.split(",")
                var x = {
                    cusIds: CustomfieldIDs,
                    optstr: y
                }
                customFieldMultioptFnAG(x)
    }
     var valOpt = ele.val().split(",")
            var valOpName = valOpt[0]
            var valOpColor = valOpt[1]
            ele.closest(".domclickmodalbox").find("#" + InpID + "-text").text(valOpName);
            ele.closest(".domclickmodalbox").find("#" + InpID + "-text").attr("style", "background:" + valOpColor + "!important");
            var bstr = CommaStringCreater(ele.closest(".domclickmodalbox").find("[name='" + ele.attr("name") + "']"))
            ele.closest(".domclickmodalbox").find("#" + InpID).val(bstr);

        }
     
 

//   contactcompany

//comp[any]

 
function CompanyDetailsAction(companyFeedChannelID) {
 if (companyFeedChannelID != 0 && notblank(companyFeedChannelID) == true) {
            CompanyProfileCompanyAG(companyFeedChannelID, "CompanyContactgetReturns")
  }
  else { errortoast("Unexpected Error 34078") }
   
}
//contact
$(document).on("click", ".AddNewContact", function () {
    ///oooo
    contactcompanyModal("close")
    var peopleFeedChannelID = $(this).attr("feedchannelid");
    var peopleContactID = $(this).attr("applicant_id");
    GetPeopleDetails(peopleContactID, peopleFeedChannelID)

});
function GetPeopleDetails(peopleContactID, peopleFeedChannelID) {
    var peopleobj = {
        ContactID: peopleContactID,
        FeedChannelID: peopleFeedChannelID,
    }
    setTimeout(function () {
        if (peopleFeedChannelID != 0 && notblank(peopleFeedChannelID) == true || peopleContactID != 0 && notblank(peopleContactID) == true) {


            PeopleProfileDetailAG(peopleobj, "CompanyContactgetReturns")
        }
        else { errortoast("Unexpected Error 34078") }
    }, 10)
}

function CompanyContactgetReturns(sts) {
    if (sts == false) {
        setTimeout(function () { errortoast("Unexpected issue 6723") })
    }
}

//................................................... task  Dependencies..............................................................
function taskDependenciesObj(ActionType,type,TaskCardID1, TaskCardID2, OffsetFrom, OffsetDurationPeriodTypeID, OffsetDuration) {
    if (notblank(loginfeedchannelid) == true && notblank(feedchannelid) == true && notblank(currentTaskfolderid) == true) {
        var x = {
            ActionType: ActionType,
            LoginFeedChannelID: loginfeedchannelid,
            FeedChannelID: feedchannelid,
            TaskFolderID: currentTaskfolderid,
            TaskCardID1: TaskCardID1,
            TaskCardID2: TaskCardID2,
            OffsetFrom: OffsetFrom,
            OffsetDurationPeriodTypeID: OffsetDurationPeriodTypeID,
            OffsetDuration: OffsetDuration,
            type: type
           }
        return x;
    }
    else {
        errortoast("Unexpected Issue   (90833)")
    }
}
function GetDependencies(type, cardid,retfn) {
    var Gcard1id, Gcard2id;
    if (type == "blocking") {
        Gcard1id = cardid;
        Gcard2id = 0;
        getType = "get blocking"

    }
    else if (type == "linktask") {
        Gcard1id = cardid;
        Gcard2id = 0;
        getType = "get linked"
    }
    else if (type == "waiting") {
        Gcard1id = 0;
        Gcard2id = cardid;
        getType = "get waiting"
    } else {
        getType = "get"
    }
  TaskDependenciesAG(taskDependenciesObj(getType,0,Gcard1id, Gcard2id), retfn);
}
var Dtype, Dcardid;
function DeleteDependencies(type,cardid1,cardid2,) {
    setTimeout(function () {
        card2id = cardid2
      if (cardid1 != cardid2) {

          Dtype = type
          Dcardid = cardid1
          statustoast("Task is removing from " + type.toUpperCase())
          var Dcard1id, Dcard2id;
          if (type == "blocking" || type == "linktask") {
              Dcard1id = cardid1;
              Dcard2id = cardid2;
          }
          else if (type == "waiting") {
              Dcard1id = cardid2;
              Dcard2id = cardid1;
          }
          TaskDependenciesAG(taskDependenciesObj("Delete", type, Dcard1id, Dcard2id), "refreshDepDeleData");
      }
      else {
          errortoast("Unexpected Error 07193")
            }

        }, 10)
    }
    
 
function refreshDepDeleData() {
    GetDependencies(Dtype, Dcardid, "DependencieDeleteRetFn");
    
    setTimeout(function () { GetAllTask(0, "AfterSchRet"); }, 1000);
    setTimeout(function () { GetAllTask(0, "AfterSchRet"); }, 1500);
     
}
function DependencieDeleteRetFn(sts) {
    if (sts == true) {
        donetoast("Task is removed")
        } else {
        errortoast("Unexpected Error 8765")
    }
}
var card1id, card2id, typeofdependecie;
function SelfTaskDependencies(cardid) {
  GetAllTask(cardid, undefined, 'CardInfo');
}
function AddDependencie(type, mainCardID) {
    card1id = mainCardID;
   if (type != undefined ) {
    typeofdependecie = type;
    GetAllTask(0, undefined, "onchange", undefined, "CreateDependencies");
    setTimeout(function () {
        $('#selectTask [selecttaskid="' + mainCardID + '"]').closest(".cr_toggle").addClass("disabled");
        $('#selectTask [selecttaskid="' + mainCardID + '"]').closest(".cr_toggle").find(".z-depth-1").removeClass("z-depth-1");
        },500)
    }
}
function CreateDependencies(Secoondcardid,firstcardid,typedep) {
    card2id = Secoondcardid
    card1id = (firstcardid != undefined) ? firstcardid : card1id
    typeofdependecie = (typedep != undefined) ? typedep : typeofdependecie
    setTimeout(function () {

    if (card2id != card1id) {
        var x = card1id; var y = card2id 
        //if (typeofdependecie == "blocking") { }
        //else
        if (typeofdependecie == "waiting") {
            card1id = y
            card2id = x
        } else if (typeofdependecie == "linktask") {
            GetTimeUnitAG('Period')
            $("#linkedtaskinfo").modal("open")
         }
    if (typeofdependecie != "linktask"){
            statustoast("Dependencie is creating"); 
            TaskDependenciesAG(taskDependenciesObj("insert", 0, card1id, card2id), "CreateDepRet")
         }
       card1id = x
      }
    else {
        warningtoast("You Cannot Select Same Task Card");
          }
    }, 10)
}
function CreateLinkedDependenci() {
   var OffsetFrom, OffsetDurationPeriodTypeID, OffsetDuration;
    $(".DepwithTaskStartorend").each(function () {
        if ($(this).is(":checked")) {
            OffsetFrom = $(this).val();
        }
     });
    OffsetDurationPeriodTypeID =  $("#DeptaskDurationType").val();
    OffsetDuration = $("#DeptaskDuration").val();
    setTimeout(function () {
        if (notblank(OffsetDuration) == true && notblank(OffsetDuration) == true && notblank(OffsetDuration) == true) {
            $("#linkedtaskinfo").modal("close")
            statustoast("Dependencie is creating");
            LinkedDependencies({ "card1id": card1id, "card2id": card2id, "OffsetFrom": OffsetFrom, "OffsetDurationPeriodTypeID": OffsetDurationPeriodTypeID, "OffsetDuration": OffsetDuration})
        } else {
            warningtoast("All Field are Required.")
        }
        
    }, 10)
}
function LinkedDependencies(obj) {

    TaskDependenciesAG(taskDependenciesObj("insert", 0, obj.card1id, obj.card2id, obj.OffsetFrom, obj.OffsetDurationPeriodTypeID, obj.OffsetDuration), "CreateDepRet")
}
function CreateDepRet(sts) {
    if (sts == true) {
        donetoast("Dependencie is created");
        GetDependencies(typeofdependecie, card1id);
     
        typeofdependecie = undefined;
    } else {
        errortoast("Unexpected Error  7897");
    }
}
function TBshare(obj) {
    var GrpvShareobj, casetype = undefined
    if (typeof obj == "object") {
        casetype = obj.casetype
    } else {
        casetype = obj
    }
    var pstrinfg = 'A desktop and mobile app for manage Tasks'
    if (casetype != undefined) {
    switch (casetype) {
        case "tblink":
            GrpvShareobj = { title: 'Taskboard App', text: +"\n"+pstrinfg + "\n", url: +appurl + '/workplace/taskboard' }
            break;
        case "sharefolder":
            GrpvShareobj = { text: pstrinfg + "\nfolder name: " + obj.name +"\n", url:  appurl + '/workplace/taskboard?id=' + obj.id }
            break;
        case "sharetask":
            GrpvShareobj = { text: pstrinfg + "\nTask name : " + obj.name + "\n",url: appurl + '/workplace/taskboard?id=' + obj.id }
            break;
        case "taskreportfile":
            GrpvShareobj = { text: pstrinfg + "\nPDF URl :\n", url:obj.url}
            break;
    }
     if (GrpvShareobj != undefined) {
         GrpvShare(GrpvShareobj)
         }
    }


}
//.............................Ichecklist......................................................
function checklistObj(obj) {
    obj.LoginFeedChannelID = (obj.LoginFeedChannelID == undefined) ? loginfeedchannelid : obj.LoginFeedChannelID;
    obj.FeedChannelID = (obj.FeedChannelID == undefined) ? feedchannelid : obj.FeedChannelID;
    if (notblank(obj.LoginFeedChannelID) == true && notblank(obj.FeedChannelID) == true) {
        var retobj = {
        ActionType: obj.ActionType,
        FeedChannelID : obj.FeedChannelID,
        ActivityID : obj.ActivityID,
        ChecklistID : obj.ChecklistID,
        CheckListItem : obj.CheckListItem,
        CheckListCompletionPercentage : obj.CheckListCompletionPercentage,
         CoHostFeedChannelID : obj.CoHostFeedChannelID 
        }
        return retobj;
        }
    else {
        errortoast("Unexpected Issue   (7032)")
    }
    
}
var cohostuser;
function CreateCheckList(activityid) {
    if (notblank(activityid) == true) {
        var Vchecklistname = $("#checklistname").val();

        if (notblank(Vchecklistname) == true) {
            if (notblank(cohostuser) == true) {
                var VcompletionValue = $("#completionValue").val();
                var Vchecklistvisibility = ($("#checklistvisibility").prop("checked") == true) ? 1 : 0;


                //   statustoast('<div class="d-flex alignv"><div class="fg1">Your Checklist   is Creating...</div><span class="ml5px grey-text text-darken-2 bold">' + (i + parseInt(1)) + '/' + cohostuser.length + '</span></div><progress value="' + (i + parseInt(1)) + '" max="' + cohostuser.length + '">', undefined, "infinite");
                statustoast("Your checklist is Creating...")
                checklistAG(checklistObj({ ActionType: "Insert", CheckListItem: Vchecklistname, ActivityID: activityid, CheckListCompletionPercentage: VcompletionValue, CoHostFeedChannelID: cohostuser[0] }), { fn: "CheckListInsertReturn", res: { ActivityID: activityid, CheckListCompletionPercentage: VcompletionValue, CoHostFeedChannelID: cohostuser, CheckListItem: Vchecklistname } })




            } else { warningtoast("Please Choose Minimum 1 host") }
        } else {
            warningtoast($("#checklistname").attr("invalidmsg"))
        }
    } else {
        errortoast("Unexpected Error (45343d)")
    }
}
function AddcheckListCoHost(str) {
 //   checklistAG(checklistObj({ ActionType: "Cohost", FeedChannelID: str }))
    cohostuser = str.split(",")
}

var InsertLoopCountForChecklList = 0;
function CheckListInsertReturn(sts, obj) {
    ++InsertLoopCountForChecklList
    if (sts == true) {
        if (InsertLoopCountForChecklList < obj.CoHostFeedChannelID.length) {
            statustoast('<div class="d-flex alignv"><div class="fg1">Your Checklist   is Creating...</div><span class="ml5px grey-text text-darken-2 bold">' + InsertLoopCountForChecklList + '/' + obj.CoHostFeedChannelID.length + '</span></div><progress value="' + InsertLoopCountForChecklList + '" max="' + obj.CoHostFeedChannelID.length + '">', undefined, "infinite");
            checklistAG(checklistObj({ ActionType: "Insert", CheckListItem: obj.CheckListItem, ActivityID: obj.ActivityID, CheckListCompletionPercentage: obj.CheckListCompletionPercentage, CoHostFeedChannelID: obj.CoHostFeedChannelID[InsertLoopCountForChecklList] }), { fn: "CheckListInsertReturn", res: obj })
        } else {
            InsertLoopCountForChecklList = 0
            GetCheckList({ ActivityID: obj.ActivityID, ChecklistID: 0 })
            donetoast("Your Checklist is created");
        }

        
    } else {
        errortoast("Unexpected Error 970809a");
    }
}
function GetCheckList(obj) {
      checklistAG(checklistObj({ ActionType: "Get", ActivityID: obj.ActivityID, ChecklistID:obj.ChecklistID }), "GetChecklistReturn")

}
function GetChecklistReturn() {

}
 
function TaskChargesObj(obj) {
     obj.LoginFeedChannelID = (obj.LoginFeedChannelID == undefined) ? loginfeedchannelid : obj.LoginFeedChannelID;
    obj.FeedChannelID = (obj.FeedChannelID == undefined) ? feedchannelid : obj.FeedChannelID
    if (notblank(obj.LoginFeedChannelID) == true && notblank(obj.FeedChannelID) == true) {
        var tobj = {
            ActionType: obj.ActionType,
            LoginFeedChannelID: obj.LoginFeedChannelID,
            FeedChannelID: obj.FeedChannelID,
            ChargesGroupID: obj.ChargesGroupID,
            ChargesItemID: obj.ChargesItemID,
            ChargesDescription: obj.ChargesDescription,
            ChargesGroupDescription: obj.ChargesGroupDescription,
            AssignRoleID: obj.AssignRoleID,
            ChargeType: obj.ChargeType,
            Curency: obj.Curency,
            Amount: obj.Amount,
            ExpectedTaskDurationInMinutes: obj.ExpectedTaskDurationInMinutes,
            ApplicableFrom: obj.ApplicableFrom,
            AssigneeRoleID: obj.AssigneeRoleID,
            TaskFolderID: obj.TaskFolderID,
            TaskCardID: obj.TaskCardID,
            AssigneeFeedChannelID: obj.AssigneeFeedChannelID,
            BillToCompanyContactFeedChannelID: obj.BillToCompanyContactFeedChannelID,
            BillToCompanyFeedChannelID: obj.BillToCompanyFeedChannelID
            
         }

        return tobj;
    }
    else {
        errortoast("Unexpected Issue   (65215)")
    }
}
function CreateTaskChargesGroup(Groupname) {
    if (notblank(Groupname) == true) {
       statustoast("Task Charges Group is creating")
        TaskChargesAG(TaskChargesObj({ ActionType:"Insert Group",ChargesGroupDescription: Groupname }), "CreatedTaskChargesGroup")
    } else {
        warningtoast("Group name is Required")
    }
}
function CreatedTaskChargesGroup(sts,groupid) {
    if (sts == true) {
        if ($("#newtaskChargesGroups").hasClass("open")) {
            $("#newtaskChargesGroups").modal("close")
        }
        donetoast("Task Charges Group is created.");
        SingleTaskChargesGroupLoad(groupid)
        GetTaskChargesGroup(0);
        LoadOnOpen();
    }
}
function GetTaskChargesGroup(Groupid,retfn) {
    if (notblank(Groupid) == false) {
        Groupid = 0
    }
    if (notblank(retfn) == false) {
        retfn = "GetTaskChargesRet";
    }
  TaskChargesAG(TaskChargesObj({ ActionType: "Get Group", ChargesGroupID: Groupid }), retfn)
}
function GetTaskChargesRet(sts) {
    if (sts == false) {
        errortoast("Unexpected Error 9809569")
    }
}
function LoadOnOpen() {
    if ($(".LoadAllGroupAndItem").hasClass("open")) {
        GetTaskChargesGroupItem(0)
        GetTaskChargesGroup(0)
    } 
}
function DeleteTaskChargesGroup(obj) {
    if (notblank(obj.Groupid) == true) {
        statustoast("<b>" +obj.Gname+"</b> Group is Deleting ...")
        TaskChargesAG(TaskChargesObj({ ActionType: "Delete Group", ChargesGroupID: obj.Groupid }),{ fn:'DeleteTaskChargesRet',res:String("'"+obj.Gname+"'")})
    } else {
        errortoast("Unexpected issue 93WE")
    }
    
}
function DeleteTaskChargesRet(sts,Gname) {
    if (sts == true) {
        donetoast("<b>" + Gname + "</b> Group is Deleted.");
        GetTaskChargesGroup(0)
        LoadOnOpen();
    } else {
        errortoast("Unexpected Issue 023423")
    }
}
function AddTaskChargesGroupItem(obj) {
    if (notblank(obj.itemname) == true) {
        statustoast("<b>"+obj.itemname+"</b> Item is Adding...")
        TaskChargesAG(TaskChargesObj({ ActionType: "Insert Group item", ChargesDescription: obj.itemname, ChargesGroupID: obj.Groupid }), { fn: 'AddTaskChargesItemRet', res:obj})
    } else {
        warningtoast("Group item name is required.")
    }
}
function AddTaskChargesItemRet(sts,obj) {
    if (sts == true) {
        GetTaskChargesGroupItem(obj.Groupid);
        LoadOnOpen();
        donetoast("<b>" + obj.itemname+" </b> Item  is added");
    } else {
        errortoast("Unexpected Issue 979OrW");
    }
}
function GetTaskChargesGroupItem(Groupid, retfn) {
    retfn = (retfn == undefined) ? "GetTaskChargesItemRet"  : retfn
    if (notblank(Groupid) == true) {
        var x = TaskChargesAG(TaskChargesObj({ ActionType: "Get Group item", ChargesGroupID: Groupid }), retfn)
        if (retfn == "returnSelf") {
            return x;
        }
       
    } else {
        warningtoast("Unexpected Error 97IJ")
    }
}
function GetTaskChargesItemRet(sts) {
    if (sts == false) {
         errortoast("Unexpected Issue 234cf");
    }
}
function DeleteTaskChargesGroupItem(obj) {
    if (notblank(obj.Groupid) == true && notblank(obj.GroupItemid) == true) {
        statustoast("<b>" + obj.itemname + "</b> Item is deleting...")
        TaskChargesAG(TaskChargesObj({ ActionType: "Delete Group item", ChargesGroupID: obj.Groupid, ChargesItemID: obj.GroupItemid }), { fn: 'DeleteTaskChargesItemRet', res: obj })
    } else {
        warningtoast("Unexpected Error 97IJ")
    }
}
function DeleteTaskChargesItemRet(sts,obj) {
    if (sts == true) {
        GetTaskChargesGroupItem(obj.Groupid);
        LoadOnOpen();
        donetoast("<b>" + obj.itemname + "</b> Item is deleted");

    } else {
        errortoast("Unexpected Issue 989RS")
    }

}

function AddTaskChargesGroupCharges(Groupid) {
    $chargeType = $("input[name='chargeType']:checked").val();
    $currency = $("#GroupTaskChargesCurrency").val();
    $Amount = $("#GroupTaskChargesAmount").val();
    $exchDur = $("#GroupTaskChargesExTaDuration").val();
    $chargefromdate = $("#GroupTaskChargesDate").val();
    $chargefromtime = $("#GroupTaskChargesTime").val();
    if (notblankArr([$chargeType, $currency, $Amount, $exchDur, $chargefromdate, $chargefromtime]) == true) {
        $("#AddtaskGroupCharges").modal("close");
        statustoast("Your Group Charges is adding ...");
        TaskChargesAG(TaskChargesObj({ ActionType: "Insert Group Charges", ChargesGroupID: Groupid, ChargeType: $chargeType, Curency: $currency, Amount: $Amount, ExpectedTaskDurationInMinutes: $exchDur, ApplicableFrom: $chargefromdate + " " + $chargefromtime }), { fn: 'AddTaskChargesGroupChargesRet', res: Groupid })
    } else {
        $(".GroupTaskChargesValidate").each(function () {
            if (notblank($(this).val()) == false) {
                warningtoast($(this).attr("invalidmsg"));
               }
             });
       }
}
function AddTaskChargesGroupChargesRet(sts, Groupid) {
    if (sts == true) {
        donetoast("Your Group Charges is added");
        GetTaskChargesGroupCharges(Groupid)
} else {
        errortoast("Unexpected Error 982H")
    }
}
function GetTaskChargesGroupCharges(Groupid,retfn) {
    if (notblank(Groupid) == true) {
        if (notblank(retfn) == false) {
            retfn = "GetTaskChargesGroupChargesRet"
        }
        TaskChargesAG(TaskChargesObj({ ActionType: "Get Group Charges", ChargesGroupID: Groupid }), retfn)
    } else {
         errortoast("Unexpected Issue 98JO")
           }
}
function GetTaskChargesGroupChargesRet(sts) {
    if (sts == false) {
        errortoast("Unexpected Error 345feU")
    }
}
function DelTaskChargesGroupCharges(obj) {
    if (notblank(obj.Groupid) == true) {
        statustoast("<b>" + obj.GCname + "</b> Group Charges is Deleting ...")
        TaskChargesAG(TaskChargesObj({ ActionType: "Delete Group Charges", ChargesGroupID: obj.Groupid, ApplicableFrom: obj.ApplicableFrom, AssigneeRoleID:obj.AssigneeRoleID }), { fn: 'DelTaskChargesGroupChargesRet', res:obj})
    } else {
        errortoast("Unexpected issue 896HY")
    }

}
function DelTaskChargesGroupChargesRet(sts,obj) {
    if (sts == true) {
        donetoast("<b>" + obj.GCname + "</b> Group Charges is Deleted.");
        GetTaskChargesGroupCharges(obj.Groupid)
    } else {
        errortoast("Unexpected Issue 97UO")
    }
}
function SingleTaskChargesGroupLoad(Groupid) {
    $("#TaskChargesGroupInfo").modal("open")
    GetTaskChargesGroup(Groupid, { fn: 'SingleTasKChargeGroupRet', res: Groupid });
}
function SingleTasKChargeGroupRet(sts, Groupid) {
    if (sts == true) {
        GetTaskChargesGroupItem(Groupid);
        GetTaskChargesGroupCharges(Groupid)
    } else {
        errortoast("Unexpecetd Issue 90IL")
    }
}
function GetIdItemChargesOnTask(obj) {
    return TaskChargesAG(TaskChargesObj({ ActionType: "Get Charges", TaskFolderID: obj.TaskFolderID, TaskCardID: obj.TaskCardID,FeedChannelID: obj.FeedChannelID }),"returnSelf")
 }
 
function ChoosetaskGroupItemActionUpdate(obj) {
    TaskChargesAG({ ActionType: "UpdateSelecttaskGroupItem", arg:obj.arg,fn:obj.fn})
}
function ChooseContactandCompanyForTaskTimer(obj) {
    TaskChargesAG({ ActionType: "UpdateSelecttaskCompanyAndContact", arg: obj.arg, fn: obj.fn })
}

function AndroidNotification(obj) {
 GrapvAndroidNotification(Object.assign(obj, { link:'https://grapevine.work/workplace/Taskboard%FeedID=0%AlertMessageID=0'}))
}
//----------------------------------------------dusri timeline ki js ......................
//Map
$(document).on("click", ".OpenMap", function (e) {
    var Longitude = $(this).attr("Longitude");
    var Latitude = $(this).attr("Latitude");
    var City = $(this).attr("City");
    var Locality = $(this).attr("Locality");
    if (Longitude != "" && Longitude != "0" && Longitude != undefined && Latitude != "" && Latitude != "0" && Latitude != undefined) {
        initializeMap(Latitude, Longitude);
    }
    else if (City != "" && City != "0" && City != undefined) {
        var Latitude = $("#Latitude").val();
        var Longitude = $("#Longitude").val();
        initializeMap(Latitude, Longitude);
    }
    else if (Locality != "" && Locality != "0" && Locality != undefined) {
        var Latitude = $("#Latitude").val();
        var Longitude = $("#Longitude").val();
        initializeMap(Latitude, Longitude);
    }
    else {

        $.ajax({
            type: "GET",
            url: "/workplace/GetCurrentLocationProgram",
            data: {},
            async: false,
            success: function (response) {

            }
        });
        var Latitude = $("#Latitude").val();
        var Longitude = $("#Longitude").val();
        initializeMap(Latitude, Longitude);
    }
    $("#MapPartial").modal("open");
});
function initializeMap(lat, long) {
      var mapOptions = {
        zoom: 14,
        center: new google.maps.LatLng(lat, long),
        mapTypeId: google.maps.MapTypeId.ROADMAP,
        radius: 1500,

    };
    var marker = new google.maps.Marker({
        map: map,
    });
    marker.Circle = new google.maps.Circle({
        center: new google.maps.LatLng(lat, long),
        radius: 100,
        map: map
    });
    //Circle circle = map.addCircle(new CircleOptions()
    //    .center(new LatLng(latitude, longitude))
    //    .radius(10000)
    //    .strokeColor(Color.RED)
    //    .fillColor(Color.BLUE));
    setTimeout(function () {

        if (document.getElementById('mapPagePartialMap') != null) {
            map = new google.maps.Map(document.getElementById('mapPagePartialMap'),
                mapOptions);

            $('<div/>').addClass('centerMarker').appendTo(map.getDiv())
                .click(function () {
                    var that = $(this);
                    if (!that.data('win')) {
                        that.data('win', new google.maps.InfoWindow({
                            content: 'this is the center'
                        }));
                        that.data('win').bindTo('position', map, 'center');
                    }
                    that.data('win').open(map);
                });
        }
        if (document.getElementById('mylocation') != null) {
            map = new google.maps.Map(document.getElementById('mylocation'), mapOptions);
            marker.Circle = new google.maps.Circle({
                center: new google.maps.LatLng(lat, long),
                radius: 1000,
                map: map,
                color: 'Red'
            });
            $('<div/>').addClass('centerMarker').appendTo(map.getDiv())

                .click(function () {
                    var that = $(this);
                    if (!that.data('win')) {
                        that.data('win', new google.maps.InfoWindow({
                            content: 'this is the center'
                        }));
                        that.data('win').bindTo('position', map, 'center');
                    }
                    that.data('win').open(map);
                });
        }

    }, 1000)

}
function loadGoogleChartsAPI() {
    var script = document.createElement("script");
    var Latitude = $("#Latitude").val();
    var Longitude = $("#Longitude").val();
    var GoogleApiKey = $("#GoogleApiKey").val();

    script.src = "https://maps.googleapis.com/maps/api/js?key=" + GoogleApiKey + "&libraries=places&location=" + Latitude + "," + Longitude + "&radius=1000&callback=initialize";
    script.type = "text/javascript";
    document.getElementsByTagName("head")[0].appendChild(script);
}
//Map End


$(document).on("click", ".grouppagelistingTaskboard", function () {
    //var FeedChannelParticiapntTypeID = $(this).attr("feedchannelparticiapnttypeid");
    //var FeedChannelContactID = $(this).attr("feedchannelcontactid");
    feedchannelid = $(this).attr("feedchannel_id");
    var FeedChannelTitle = $(this).attr("feedchanneltitle");
    
    $("#ChannelLogo").attr("src", $(this).attr("feedchannellogo"));
    $(".SelectResponsePageGroup").text(FeedChannelTitle).attr("FeedChannel_ID", feedchannelid)
    $("#ShowAllGroupandPages").modal("close")
    setTimeout(function () {

        currentTaskfolderid = 1

        SetUpFolder(1)
    }, 10) 
   
   
});
 




