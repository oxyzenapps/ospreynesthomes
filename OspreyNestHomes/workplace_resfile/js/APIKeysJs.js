
$(document).on('click', '.GetCreateKeys', function ()
{

var copyText = document.getElementById("NewGeneratedApiKeys");
copyText.select();
copyText.setSelectionRange(0, 99999);
document.execCommand("copy");
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Copied the text: "' + copyText.value+'</div></div>' });
});


$(document).on('click', '.GetApiKeys', function ()
{
var ActionType = "Get";
var FeedChannelID = "";
var APIKey = "";
var ssn = "";
var APIKeyGenerationDateTime = "";
$.ajax({
url: "/Home/GetFeedChannelID",
type: 'GET',
data: { ssn: ssn },
async: false,
success: function (response)
{

FeedChannelID = response;

}
});
crm_Insert_feed_api_key(ActionType, FeedChannelID, APIKey, APIKeyGenerationDateTime);
});
$(document).on('click', '.CreateNewAppKeys', function ()
{
var ActionType = "Insert";
var FeedChannelID = "";
var APIKey = "";
var ssn = "";
$.ajax({
url: "/Home/GetFeedChannelID",
type: 'GET',
data: { ssn: ssn },
async: false,
success: function (response)
{

FeedChannelID = response;

}
});
crm_Insert_feed_api_key(ActionType, FeedChannelID, APIKey);
crm_Insert_feed_api_key("Get", FeedChannelID, APIKey);

});

function crm_Insert_feed_api_key(ActionType, FeedChannelID, APIKey)
{
$.ajax({
url: "/APIS/crm_Insert_feed_api_key",
type: 'GET',
data:
{
ActionType: ActionType, FeedChannelID: FeedChannelID, APIKey: APIKey
},
async: false,
success: function (response)
{
if (ActionType == "Insert")
{

}
else if (ActionType == "Get")
{


$(".YourAPIKeys").html(" ");
$(".YourAPIKeys").html(response.APIKey);
$("#NewGeneratedApiKeys").val(response.APIKey);


}


}
});

}