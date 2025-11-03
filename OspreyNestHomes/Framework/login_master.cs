using Microsoft.AspNetCore.Mvc.ApplicationModels;
using OspreyNestHomes.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.UI.WebControls;

namespace OspreyNestHomes.Framework
{
    public class User_Details
    {
        public string FeedActivityCategoryIconPath { get; set; }
        public string FeedActivityCategorySMALLIconPath { get; set; }
        public string full_name { get; set; }
        public string email { get; set; }
        public string mobile { get; set; }
        public string Profile_Pic { get; set; }
        public string User_Language { get; set; }
        public string DisplayMode { get; set; }
        public LoginUser_detail _LoginUser_detail { get; set; }
        public Feed_Channel_List _Feed_Channel_List { get; set; }
        public FriendUser_detail _FriendUser_detail { get; set; }

        public string FeedActivityCategoryID { get; set; }
        public string FeedActivityTypeID { get; set; }
        public string OptonTitleHint { get; set; }
        public string FeedActivityCategory { get; set; }
        public string Path { get; set; }

        public string FeedActivityCategoryIcon { get; set; }
        public string FeedActivityCategorySMALLIcon { get; set; }
        public string Performance { get; set; }
        public string FeedActivityCategoryImage { get; set; }
        public string ActivityOption { get; set; }
        public string OptionTitle { get; set; }

        public string PageInfoRequired { get; set; }
        public string PageTypeID { get; set; }
        public string PageHint { get; set; }
        public string FeedChannel_ID { get; set; }
        public string FeedChannelParticipantGroupID { get; set; }

        public string FeedChannelParticipantTypeID { get; set; }
        public string OptionList { get; set; }
        public string FeedChannels { get; set; }

        public Feed_Channel_List _Feed_Channel_List1 { get; set; }

        public List<User_Friends_List> _List_User_Friends_List { get; set; }

        public List<User_Details> _FeedActivityCategory { get; set; }
    }
    public class User_Friends_List
    {

        public List<User_Friends_List> _User_Friends_List { get; set; }
        public string ProfilePic { get; set; }
        public string full_name { get; set; }
        public string ContactID { get; set; }
        public int Mutual { get; set; }
        public int Recent { get; set; }
        public string FriendSince { get; set; }
        public string FeedChannelID { get; set; }
        public int Follwoing { get; set; }
        public int IsFriend { get; set; }
        public int IsBlocked { get; set; }
        public int status { get; set; }
        public int Totalall { get; set; }
        public int TotalMutual { get; set; }
        public int TotalSuggestions { get; set; }
        public int TotalRecent { get; set; }
        public string ParticipantStatusID { get; set; }
        public string StatusDescription { get; set; }
        public string PageID { get; set; }
        public int Count { get; set; }


    }
    public class LoginUser_detail
    {
        public string full_name { get; set; }
        public string email { get; set; }
        public string mobile { get; set; }
        public string mobile_Country_Code { get; set; }
        public string DateOfBirth { get; set; }
        public string dob_formatted { get; set; }
        public string Profile_Pic { get; set; }
        public string User_Language { get; set; }
        public string Cover_Photo { get; set; }
        public string ContactID { get; set; }
        public string FeedChannelID { get; set; }
        public string ParticipantTypeID { get; set; }
        public string FeedChannelParticipantGroupID { get; set; }
        public string Followers { get; set; }
        public string Following { get; set; }
        public string salutation { get; set; }
    }

    public class login_master
    {
        public int id { get; set; }
        public string applicant_id { get; set; }
        public string email { get; set; }
        public string mobile_no { get; set; }
        public string name { get; set; }
        public string password { get; set; }
        public string medium { get; set; }
        public string status { get; set; }
        public Nullable<System.DateTime> created_date { get; set; }
        public string gender { get; set; }
        public Nullable<System.DateTime> dob { get; set; }
        public string country_code { get; set; }
        public string fb_id { get; set; }
        public string lastname { get; set; }
        public string firstname { get; set; }
        public string fb_idapnaweekedn { get; set; }
    }
    public class loginInfo
    {
        public string name { get; set; }
        public string image { get; set; }
        public string DeviceID { get; set; }
        public string mobile_verified { get; set; }
        public string email_verified { get; set; }
        public string email { get; set; }
        public string mobile { get; set; }
        public string wishlistcount { get; set; }
        public string dob_verified { get; set; }
        public string Latitude { get; set; }
        public string Longitude { get; set; }
        public string Address { get; set; }
        public string FeedChannelID { get; set; }
        public string EducationalDetail { get; set; }
        public string StatusText { get; set; }
        public string GoogleApiKey { get; set; }
        public string ContactID { get; set; }
        public string gender { get; set; }
        public string CDN_ROOT_PATH { get; set; }
        public string ffmpegpath { get; set; }
        public string CityID { get; set; }
        public string AndroidDeviceTokens { get; set; }
        public string AppleDeviceTokens { get; set; }
        public string FeedChannelStatusText { get; set; }

    }

    public class FriendUser_detail
    {
        public string JoiningDateTime { get; set; }
        public string FeedChannelID { get; set; }
        public string FeedChannelTitle { get; set; }
        public string full_name { get; set; }
        public string email { get; set; }
        public string mobile { get; set; }
        public string Profile_Pic { get; set; }
        public string User_Language { get; set; }
        public string salutation { get; set; }
        public string Cover_Photo { get; set; }
        public string dob { get; set; }
        public string formatdob { get; set; }
        public int Followers { get; set; }
        public int Following { get; set; }
        public int IsFriend { get; set; }
        public int ICanPost { get; set; }
        public int isFollowing { get; set; }
        public bool isSeeFirst { get; set; }
        public string HomeTown { get; set; }
        public string CurrentCity { get; set; }
        public string FeedChannelWebsite { get; set; }
        public string FeedChannelStatusText { get; set; }
        public string FeedChannelStatusUpdatedOn { get; set; }
        public string FeedChannelStatusMedia { get; set; }
        public string FeedChannelGroupID { get; set; }
        public string StatusText { get; set; }
        public int FriendShipStatus { get; set; }
        public string Describeyourself { get; set; }
        public string AnthemTrackFeedID { get; set; }
        public string PinAnthemToProfile { get; set; }
        public string gender { get; set; }
        public string university { get; set; }
        public List<Feed_ObjectFilePath> _FeedObjectFilePath { get; set; }
        public List<User_EducationDetail> _List_Education { get; set; }
        public List<User_WorkDetails> _User_WorkDetails { get; set; }
        public List<FeaturedImages> _FeaturedImages { get; set; }

        public string Locked { get; set; }
        public string Gender { get; set; }
        public string LockedLine { get; set; }
    }

    public class FeaturedImages
    {
        public string Images { get; set; }
    }
    public class User_EducationDetail
    {
        public string Education { get; set; }
    }
    public class Feed_ObjectFilePath
    {

        public List<Feed_ObjectFilePath> _Feed_ObjectFilePath { get; set; }
        public string WebsiteID { get; set; }
        public string FeedObjectFilePath { get; set; }
        public string OriginalFeedObjectFilePath { get; set; }
        public string VideoImagePath { get; set; }
        public string MPDObjectFilePathFull { get; set; }
        public string HLSObjectFilePathFull { get; set; }
        public string FeedObjectAccessTypeiD { get; set; }
        public string AudioReference { get; set; }
        public string Extension { get; set; }
        public string FileSize { get; set; }
        public string FileName { get; set; }
        public string TimeOfPost { get; set; }
        public string FeedID { get; set; }
        public string ObjectID { get; set; }
        public string CommentID { get; set; }
        public string MyLikeTypeID { get; set; }
        public string MyLiketypeDescription { get; set; }
        public string MyLiketypeIcon { get; set; }
        public string LikeIcons { get; set; }
        public string PDuration { get; set; }
        public string vLikeCount { get; set; }
        public string vCommentsCount { get; set; }
        public string vSeenCount { get; set; }
        public string FeedObjectType { get; set; }
        public int FeedObjectTypeID { get; set; }
        public int LikeCount { get; set; }
        public int CommentCount { get; set; }
        public string ShortLikeCount { get; set; }
        public string ShortCommentsCount { get; set; }
        public string ShortShareCount { get; set; }
        public string ShortSeenCount { get; set; }

        public string FeedText { get; set; }
        public string ObjectText { get; set; }

        public string AdsButtonName { get; set; }
        public string AdFeedTitle { get; set; }
        public string AdFeedLogoPic { get; set; }
        public string AdFeedLink { get; set; }
        public List<Feed_Likes> _PhotosLikes { get; set; }
    }

    public class User_WorkDetails
    {
        public string WorkDetails { get; set; }
        public string Joining { get; set; }
        public string WorkEmailID { get; set; }
        public string WorkMobileNumber { get; set; }
    }

    public class Feed_Likes
    {
        public List<Feed_Likes> _Feed_Like_Icons { get; set; }
        public List<Feed_Likes> _Like { get; set; }
        public string WebsiteID { get; set; }
        public string FeedID { get; set; }
        public string CommentID { get; set; }
        public string ObjectID { get; set; }
        public string FeedLikeTypeID { get; set; }
        public string FeedLikedbyContactID { get; set; }
        public string FeedLikedbyEnitytTyoeID { get; set; }
        public string FeedLikedbyEnitytID { get; set; }
        public string Likedatetime { get; set; }
        public string Contact_ProfilePic { get; set; }
        public string Contact_Name { get; set; }
        public string FeedLikeIcon { get; set; }
        public string FeedLikeDescription { get; set; }
        public string likecount { get; set; }

    }

    public class FeaturedPhotos
    {
        public string ImageID { get; set; }
        public string ContactID { get; set; }
        public string ImagePath { get; set; }
        public string CreationDate { get; set; }
        public string ImagePaths { get; set; }
        public string ImageNo { get; set; }
        public string FeedID { get; set; }
        public string ObjectID { get; set; }
    }

    public class NewProfileModel
    {
        public NewProfileModel()
        {
            _Applicant_Document_List = new List<Applicant_Document_List>();
        }
        public List<Applicant_Document_List> _Applicant_Document_List { get; set; }
    }

    public class Applicant_Document_List
    {

        public string fullname { get; set; }
        public string Profile_image { get; set; }
    }
    public class FileDetail
    {
        public string ImageFileLength { get; set; }
        public string FileUrl { get; set; }
        public string FeedObjectTypeID { get; set; }
        public string ParentFeedObjectTypeID { get; set; }
    }
    public class GVConfiguration
    {
        public string App_Name { get; set; }

        public string Key_Set_Name { get; set; }

        public string Publish_Key { get; set; }

        public string Subscribe_Key { get; set; }

        public string Secret_Key { get; set; }

        public string UUID { get; set; }

        public string Purpose { get; set; }
    }

    public class ProjectDoc
    {
        public string ProjectID { get; set; }
        public string ProjectName { get; set; }
        public string Full_File_Path { get; set; }
        public string Title { get; set; }
        public string ContentID { get; set; }
        public string ContentType { get; set; }
        public string KnowledgeBaseArticleClassID { get; set; }
        public string KnowledgeBaseArticleClassDescription { get; set; }
        public string typeis { get; set; }
        public string FileType { get; set; }
        public string FileTypeImage { get; set; }

    }
    public class Feed_Channel_List
    {
        public Feed_Channel_List()
        {
            _ReviewsDetail = new List<ReviewsDetail>();
            _Country = new List<Feed_Channel_List>();
            State = new List<Feed_Channel_List>();
            _City = new List<Feed_Channel_List>();
            DeliveryType = new List<Feed_Channel_List>();
            _Currencys = new List<Feed_Channel_List>();
            DeliveryLimits = new List<Feed_Channel_List>();
            unittype = new List<Feed_Channel_List>();


        }

        public List<Feed_Channel_List> DeliveryLimits { get; set; }
        public List<Feed_Channel_List> unittype { get; set; }
        public List<Feed_Channel_List> _Country { get; set; }
        public List<Feed_Channel_List> State { get; set; }
        public List<Feed_Channel_List> _City { get; set; }
        public List<Feed_Channel_List> DeliveryType { get; set; }
        public List<Feed_Channel_List> _Currencys { get; set; }
        public List<CRM_FeedChannelJoiningType> _CRM_FeedChannelJoiningType { get; set; }
        public List<CRM_FeedChannelPrivacyType> _CRM_FeedChannelPrivacyType { get; set; }
        public List<CRM_FeedChannelPrivacyType> _CRM_FeedChannelPrivacyGroupType { get; set; }
        public List<Crm_FeedWorkTeamType> _Crm_FeedWorkTeamType { get; set; }
        public List<Crm_FeedWorkTeamType> _Crm_FeedGroupType { get; set; }
        public List<Feed_Channel_List> _Feed_Channel_List { get; set; }
        public List<Feed_Channel_List> _Feed_Channel_List_Created { get; set; }
        public List<Feed_Channel_List> _Feed_Channel_List_Member { get; set; }
        public List<Feed_Channel_List> _Feed_Channel_List_Pinned { get; set; }
        public List<GroupAdminMembers> _GroupAdminMembers { get; set; }
        public List<GroupMembers> _GroupMembers { get; set; }
        public GroupMemberShip _GroupMemberShip { get; set; }
        //public List<CustomList> _CustomList { get; set; }
        //public ShareLinkRecord _ShareLinkRecord { get; set; }
        //public List<Notifications> _Notifications { get; set; }
        //public GroupDetails _GroupDetails { get; set; }
        //public List<AllChatMedia> _ListAllChatMedia { get; set; }
        //public List<BackGroundImages> _BackGroundImages { get; set; }
        //public List<Countries> _Countries { get; set; }
        public List<ReviewsDetail> _ReviewsDetail { get; set; }
        public List<ReviewRating> _ReviewRating { get; set; }
        public string Visible { get; set; }
        public string AddressString { get; set; }
        public string AddressNickName { get; set; }
        public string rowid { get; set; }
        public string EntityFeedChannelID { get; set; }
        public string FirstLetter { get; set; }
        public string Unit_id { get; set; }
        public string currencyid { get; set; }
        public string currency { get; set; }
        public string country_id { get; set; }
        public string Country { get; set; }
        public string CountClass { get; set; }
        public string district_id { get; set; }
        public string district_name { get; set; }
        public string State_Id { get; set; }
        public string State_Name { get; set; }

        public string AgentMode { get; set; }

        public string FilterOnFeedChannelID { get; set; }
        public string AgentFeedChannelID { get; set; }
        public string FeedListDeliveryTypeID { get; set; }
        public string FeedListDeliveryType { get; set; }
        public string FeedChannel_ID { get; set; }
        public string FeedEmail { get; set; }
        public string FeedMobile { get; set; }
        public string PubnubChannel { get; set; }
        public string WebsiteID { get; set; }
        public string FeedChannelTypeID { get; set; }
        public string FeedChannelParticiapntTypeID { get; set; }
        public string MetaDetail { get; set; }
        public string FeedChannelParticipantGroupID { get; set; }
        public string FeedChannelLogo { get; set; }
        public string FeedChannelBanner { get; set; }
        public string FeedListDeliveryLimitID { get; set; }
        public string FeedListDeliveryLimit { get; set; }
        public string LastUserHisaabKitaabAddressID { get; set; }
        public string StateID { get; set; }
        public string CountryID { get; set; }
        public string CityID { get; set; }
        public string TaxStatusID { get; set; }
        public string CitizenshipStatusID { get; set; }
        public string EntityName { get; set; }
        public string LastUsedHissabKitaabEntityFeedChannelID { get; set; }
        public string FeedChannelParticipantTypeID { get; set; }
        public string FeedChannelStatusID { get; set; }
        public string Title { get; set; }
        public string Applicant_ID { get; set; }
        public string ListingvalueTo { get; set; }
        public string ContactAddressType { get; set; }
        public string Mobile { get; set; }
        public string Details { get; set; }
        public string FeedChannelID { get; set; }

        public string LLoginFeedChannelID { get; set; }
        public string Followers { get; set; }
        public string Following { get; set; }
        public string FeedChannelTitle { get; set; }
        public string CreationDate_Time { get; set; }
        public string WorkTeamID { get; set; }
        public string FeedChannelParticipantTypeDescription { get; set; }
        public string ChannelParticipants { get; set; }
        public string EntityID { get; set; }
        public string FeedChannelPrivacyTypeID { get; set; }
        public string FeedChannelJoiningTypeID { get; set; }
        public string FeedCount { get; set; }
        public string LastSeenName { get; set; }
        public int UnreadFeedCount { get; set; }
        public string FriendFeedChannelID { get; set; }
        public string LastSeen { get; set; }
        public int NotificaitonScopeID { get; set; }
        public string NotificaitonScope { get; set; }
        public int Seen { get; set; }
        public int ShowTick { get; set; }
        public int IsBlocked { get; set; }
        public string FeedText { get; set; }
        public string DisappearingMessages { get; set; }
        public string Labels { get; set; }
        public string Muted { get; set; }
        public string FeedChannelContactID { get; set; }
        public string FeedChannelLogoWebsiteID { get; set; }
        public string FeedChannelBannerWebsiteID { get; set; }
        public string FeedChannelRenderingMethodID { get; set; }
        public string LastUpdatedTime { get; set; }
        public string Status { get; set; }
        public string InvitedDateTime { get; set; }
        public int pinned { get; set; }
        public int Members { get; set; }
        public int Managedby { get; set; }
        public string Posts { get; set; }
        public string MemberText { get; set; }
        public string TotalLiked { get; set; }
        public string PageCategory { get; set; }
        public string FriendsImage { get; set; }
        public int IsFriend { get; set; }
        public int IsFollow { get; set; }
        public int IsInvited { get; set; }
        public int PendingQuestions { get; set; }
        public int AreRules { get; set; }
        public string MutualFriends { get; set; }
        public string SeeFirst { get; set; }
        public string AdsButtonName { get; set; }
        public string lastPostedon { get; set; }

        public List<FeedLikeTypes> _FeedLikeTypes { get; set; }
        public List<AllFeeds> _AllFeeds { get; set; }
        //public List<ActivityLogFeed> _ActivityLogFeed { get; set; }
        public List<Feed_By> _List_Feed_By { get; set; }
        public List<EntityList> _EntityList { get; set; }
        public string SearchID { get; set; }
        public string PageNo { get; set; }
        public string PageName { get; set; }
        public string PageDescription { get; set; }
        public string Logo { get; set; }
        public string Banner { get; set; }
        public string FeedID { get; set; }
        public string CRMActivityChannelID { get; set; }
        public string Phone { get; set; }
        public string Email { get; set; }
        public List<SuggestedFriends> _SuggestedFriends { get; set; }
        public List<PendingInvitations> _PendingInvitation { get; set; }
        public List<User_Details> _UserDetails { get; set; }
        public Feed_Likes _Feed_Likes { get; set; }
        public List<Feed_Reactions> _Feed_Reactions { get; set; }
        public List<crm_FeedChannelParticipantType> _crm_FeedChannelParticipantType { get; set; }
        public List<Crm_FeedVisiblity> _List_Crm_FeedVisiblity { get; set; }
        public List<FeedTagType> _FeedTagType { get; set; }
        public List<FilePathToPost> FileLink { get; set; }
        public List<Currency> _Currency { get; set; }
        public UserPreferences _UserPreferences { get; set; }
        public List<FriendsImages> _FriendsImages { get; set; }
        public List<loginInfo> loginInfo { get; set; }
        public string Locality { get; set; }
        public string city { get; set; }
        public string Age { get; set; }
        public string OtherCanSeeMyage { get; set; }
        public string Vehicle_Model { get; set; }
        public string TravelledDistance { get; set; }
        public string Currency { get; set; }
        public string ExpectedPrice { get; set; }
        public string Canedit { get; set; }

    }
    public class Feed_Like_Reactions
    {
        public string vLikeCount { get; set; }
        public string vCommentsCount { get; set; }
        public string vShareCount { get; set; }
        public string vSeenCount { get; set; }
        public int LikeCount { get; set; }
        public int Viewcount { get; set; }
        public int CommentsCount { get; set; }
        public int ShareCount { get; set; }
        public int SeenCount { get; set; }
        public string ShortLikeCount { get; set; }
        public string ShortCommentsCount { get; set; }
        public string ShortShareCount { get; set; }
        public string ShortSeenCount { get; set; }
        public string MyLikeTypeID { get; set; }
        public string MyLiketypeDescription { get; set; }
        public string MyLiketypeIcon { get; set; }
        public string FeedID { get; set; }
        public string ObjectID { get; set; }
        public string ExceptFriendList { get; set; }
        public string SpecificFriendList { get; set; }
        public string CustomListID { get; set; }
        public List<FeedLikeTypes> _FeedLikeTypes { get; set; }
    }
    public class AllFeeds
    {
        public string SearchID { get; set; }
        public string FeedID { get; set; }
        public string WebsiteID { get; set; }
        public string FeedChannelID { get; set; }
        //public EventDetail FeedText_Json { get; set; }
        public string testdata { get; set; }
        public string NotificationsAllowed { get; set; }
        public string FeedObjectTypeID { get; set; }
        public string ObjectType { get; set; }
        public string ObjectID { get; set; }
        public string FeedByID { get; set; }
        public string BOTID { get; set; }
        public string FeedByContactid { get; set; }
        public string SentDateTime { get; set; }
        public string DateOfPost { get; set; }
        public string FeedVisibilityID { get; set; }
        public string FeedVisibilityIcon { get; set; }
        public string Visible { get; set; }
        public string FeedObjectType { get; set; }
        public string FeedText { get; set; }
        public string FileName { get; set; }
        public string FeedByContact_Img { get; set; }
        public string FeedByContact_Banner { get; set; }
        public string FeedByContact_Name { get; set; }
        public string MyFeedByContact_Name { get; set; }
        public string FeedByParticipantTypeID { get; set; }
        public string FeedByContactMobile { get; set; }
        public string FeedChannelTitle { get; set; }
        public string FeedChannel_Img { get; set; }
        public string TimeOfPost { get; set; }
        public string TimeOfPost_Full { get; set; }
        public string MDay { get; set; }
        public string vFeed_Like_Count { get; set; }
        public string vFeed_Comment_Count { get; set; }
        public string vFeed_Seen_Count { get; set; }
        public string vFeed_Share_Count { get; set; }
        public int Feed_Like_Count { get; set; }
        public int Feed_Share_Count { get; set; }
        public int Feed_Comment_Count { get; set; }
        public int Feed_Seen_Count { get; set; }
        public string FeedbyFeedChannelID { get; set; }
        public int ShareCount { get; set; }
        public int IsSeen { get; set; }
        public string ApplicationDescription { get; set; }
        public string ApplicationLogo { get; set; }
        public string MyLikeTypeID { get; set; }
        public string MyLiketypeDescription { get; set; }
        public string MyLiketypeIcon { get; set; }
        public string FeedTagString { get; set; }
        public string SharedFeedID { get; set; }
        public string FeelingIcon { get; set; }
        public string CommentsAllowed { get; set; }
        public string longitude { get; set; }
        public string Latitude { get; set; }
        public string LocalityID { get; set; }
        public string Place { get; set; }
        public string IsMessageFeed { get; set; }
        public string MyFeeds { get; set; }
        public int isDelete { get; set; }
        public int AdFeedID { get; set; }
        public int PhotoCount { get; set; }
        public int VideoCount { get; set; }
        public bool MediaShow { get; set; }
        public string ViewCount { get; set; }
        public string Starred { get; set; }
        public string LikeIcons { get; set; }
        public string FeedChannelParticiapntTypeID { get; set; }
        public string LanguageID { get; set; }
        public string LabelID { get; set; }
        public string ParticipantTypeID { get; set; }
        public string SavedCount { get; set; }
        public string FeedChannelTitleGoTo { get; set; }
        public string Announcement { get; set; }
        public string Pinned { get; set; }
        public string FeedDetailTitle { get; set; }
        public string FeedDetailDescription { get; set; }
        public string IsFollow { get; set; }
        public string ParentFileObjectType { get; set; }
        public List<Feed_ObjectFilePath> _FeedObjectFilePath { get; set; }
        public Feed_Likes _Feed_Likes { get; set; }
        public List<Feed_Likes> _List_Feed_Likes { get; set; }
        //public List<Feed_Comments> _Feed_Comments { get; set; }
        public List<GroupAdminMembers> _GroupMembers { get; set; }
        public List<FeedLikeTypes> _FeedLikeTypes { get; set; }
        public AllFeeds SharedFeed { get; set; }
        public crm_FeedLocation _crm_FeedLocation { get; set; }
        //public SharedLinkRecord _SharedLinkRecord { get; set; }
        //public ActivityPollDetails _ActivityPollDetails { get; set; }
        //public List<FeedContacts> _FeedContacts { get; set; }
        public List<FeedLabels> _FeedLabels { get; set; }
        //public Feed_Like_Reactions _Feed_Like_Reactions { get; set; }
        public List<BindJobListingValueUnit> _BindJobListingValueUnit { get; set; }
        public List<CampaignMessageModel> _MessageTemplates { get; set; }
    }
    public class BindJobListingValueUnit
    {
        public string CustomInt2 { get; set; }
        public string CustomInt3 { get; set; }
        public string ResponseID { get; set; }
        public string ListingStatus { get; set; }
        public string FeedChannelParticipantGroupID { get; set; }
        public string ListingCommercialPercentage { get; set; }
        public string JobBrandbyFeedChannelID { get; set; }
        public string JobBrandByFeedChannelTitle { get; set; }
        public string JobBrandByFeedChannelLogo { get; set; }
        public string ListingContractTypeId { get; set; }
        public string FeedChannelProfileImage { get; set; }
        public string Newviews { get; set; }
        public int Isposted { get; set; }
        public string NewApplicationCount { get; set; }
        public string ListingID { get; set; }
        public string ListingByFeedChannelID { get; set; }
        public string FeedID { get; set; }
        public string ListingCategoryID { get; set; }
        public string ListingTitle { get; set; }
        public string ListingHeadLine { get; set; }
        public string ListingDescription { get; set; }
        public string CreationUpdationDate { get; set; }
        public string ScheduleDate { get; set; }
        public string ScheduleDateNormal { get; set; }
        public string ExpiryDateNormal { get; set; }
        public int Expires { get; set; }
        public string ExpiryDate { get; set; }
        public string Active { get; set; }
        public string Currency { get; set; }
        public string ListingValueFrom { get; set; }
        public string ListingValueTo { get; set; }
        public string ListingValueUnitID { get; set; }
        public string FromDate { get; set; }
        public string ToDate { get; set; }
        public string FeedChannelID { get; set; }
        public string FeedByContactID { get; set; }
        public string ListingTopicsID { get; set; }
        public string FeedChannelTitle { get; set; }
        public string ListingCategory { get; set; }
        public string IsPastListing { get; set; }
        public string ListingContractType { get; set; }
        public string ListingValueUnit { get; set; }
        public string Duration { get; set; }
        public string DurationforSinglePage { get; set; }
        public string ButtonColor { get; set; }
        public string FullWide { get; set; }
        public string ButtonName { get; set; }
        public string ButtonIcon { get; set; }
        public string PageCategory { get; set; }
        public string FeedChannelParticiapntTypeID { get; set; }
        public string AllowResponseDocument { get; set; }
        public string Members { get; set; }
        public string ChannelCreationDateTime { get; set; }
        public string FeedChannellogo { get; set; }
        public string StockUnitID { get; set; }
        public string StockUnitVariantID { get; set; }
        public string AvailableUnit { get; set; }
        public string Price { get; set; }
        public string Discount { get; set; }
        public string NetPrice { get; set; }
        public string Taxes { get; set; }
        public string TotalPrice { get; set; }
        public string CountryID { get; set; }
        public string SellerNote { get; set; }
        public string DeliveryPeriod { get; set; }
        public string PeriodTypeID { get; set; }
        public string CancellationPolicy { get; set; }
        public string RefundPolicy { get; set; }
        public string BrandbyFeedChannelID { get; set; }
        public string BrandbyFeedChannelTitle { get; set; }
        public string StockUnitName { get; set; }
        public string StockUnitModel { get; set; }
        public string PackedQuantity { get; set; }
        public string StockUnitServiceDescription { get; set; }
        public string StockUnitWarrantyDescription { get; set; }
        public string BrandbyFeedChannelProfileImage { get; set; }
        public string StockUnitDescription { get; set; }
        public string FeedListTopic { get; set; }
        public string FeedChannelParticiapntType { get; set; }
        public string Place { get; set; }
        public string ListingCommercial { get; set; }
        public string BrandByFeedChannelLogo { get; set; }
        public string CustomInt1 { get; set; }
        public string CustomNvarchar1 { get; set; }
        public string CustomNvarchar2 { get; set; }
        public string PromoCode { get; set; }
        public string Websitelink { get; set; }
        public string Age { get; set; }
        public string DurationforManagePage { get; set; }
        public int DistanceInKM { get; set; }
        public string PageNo { get; set; }

        //public List<BindJobFeedIDTable2> _BindImages { get; set; }
        public List<Feed_ObjectFilePath> _BindImages { get; set; }
        //public SaleListProject _RealStateLisiting { get; set; }
        //public BindJobFeedIDTable4 _Place { get; set; }
        public BindJobFeedIDTable4 _BindJobFeedIDTable4 { get; set; }
        public BindJobFeedIDLocation _BindJobFeedIDLocation { get; set; }
        //public BindJobFeedIDTable2 _BindJobFeedIDTable2 { get; set; }
        //public BindJobFeedIDTable1 _BindJobFeedIDTable1 { get; set; }
        public BindJobFeedIDTable3 _BindJobFeedIDTable3 { get; set; }
        //public Contact_Detail _Contact_Detail { get; set; }
        public Feed_Like_Reactions _Feed_Like_Reactions { get; set; }
        //public UserEditPagedetails _UserEditPagedetails { get; set; }
        //public DatingList _Dating { get; set; }
        //public Vehicle _Vehicle { get; set; }
    }

    public class Output
    {
        //public List<Output> _Outputs { get; set; }
        public string email { get; set; }
        public string mobile { get; set; }
        public string Logo { get; set; }
        public string Details { get; set; }
        public string Applicant_ID { get; set; }
        public string FeedChannelID { get; set; }
        public string Title { get; set; }
        public string Followers { get; set; }
        public string Following { get; set; }
        public string Banner { get; set; }
        public string BioOrSlogan { get; set; }
        public string Views { get; set; }
        public string age { get; set; }
        public string LegalEntityID { get; set; }
        public string name { get; set; }
    }
    public class CampaignMessageModel
    {
        public string EntityFeedChannelID { get; set; }
        public string ProjectID { get; set; }
        public string ListCampaignID { get; set; }
        public string MessagePurposeID { get; set; }
        public string LanguageID { get; set; }
        public string HeaderText { get; set; }
        public string MessageFeedID { get; set; }
        public string Message { get; set; }
        public string FooterText { get; set; }
        public List<ReplyButtonText> _ReplyButtonText { get; set; }
        public string URLText { get; set; }
        public string URLToOpen { get; set; }
        public string CallBackText { get; set; }
        public string CallBackNumber { get; set; }
        public string ViewLocationText { get; set; }
        public string vlLat { get; set; }
        public string vlLng { get; set; }
        public string ShareLocationText { get; set; }
        public string slLat { get; set; }
        public string slLng { get; set; }
        public string CreateCalEventText { get; set; }
        public string ActivityID { get; set; }
        public string EventTitle { get; set; }
        public string EventDescription { get; set; }
        public string EventStartDateTime { get; set; }
        public string EventEndDateTime { get; set; }
        public string MessageTemplateID { get; set; }
        public string FormName { get; set; }
        public string OptionsText { get; set; }
        public string OptionsTextList { get; set; }
        public string EmbeddedFormURL { get; set; }
        public string WorkteamID { get; set; }
        public string TemplateName { get; set; }
        public string TemplateStatusID { get; set; }
        public string TemplateID { get; set; }
        public string MediaType { get; set; }
        public string MediaID { get; set; }
        public string ActivityChannelID { get; set; }
        public string Channel_Description { get; set; }
        public string ChannelLogo { get; set; }
        public string AppAccountID { get; set; }
        public string AppListingID { get; set; }
        public string LanguageDescription { get; set; }
        public string ShortCode { get; set; }
        public string Description { get; set; }
        public string App_ProjectID { get; set; }
        public string AppProject { get; set; }
        public string MessagePurpose { get; set; }
        public string ProjectName { get; set; }
        public string ProjectLogo { get; set; }
        public string Title { get; set; }
        public string PageFeedchannelID { get; set; }
        public string statusdatetime { get; set; }
        public List<Feed_ObjectFilePath> _FeedObjectFilePath { get; set; }
    }
    public class ReplyButtonText
    {
        public string type { get; set; }
        public RepliesButton reply { get; set; }
    }
    public class RepliesButton
    {
        public string id { get; set; }
        public string title { get; set; }
    }
    public class FeedLabels
    {
        public string FeedID { get; set; }
        public string FeedLabelID { get; set; }
        public string FeedLabelGroupID { get; set; }
        public string FeedLabelText { get; set; }
        public string FeedLabelColorCode { get; set; }
        public string FeedLabelType { get; set; }
        public string AddedbyFeedChannelID { get; set; }

    }

    public class crm_FeedLocation
    {
        public string FeedID { get; set; }
        public string Longitude { get; set; }
        public string Latitude { get; set; }
        public string LocalityID { get; set; }
        public string Place { get; set; }
        public string PlaceID { get; set; }
        public string PlaceName { get; set; }
        public string CItyName { get; set; }
        public string DisplayString { get; set; }
        public string CheckInString { get; set; }
        public int CheckedInCount { get; set; }
        public string CheckedIn { get; set; }
    }
    public class EntityList
    {
        public List<EntityList> _List_EntityList { get; set; }

        public string PageID { get; set; }
        public string CompanyName { get; set; }
        public string Logo { get; set; }
        public string Company_ID { get; set; }
        public string EntityName { get; set; }
        public string EntityLogo { get; set; }
        public string EntityTypeID { get; set; }
        public string EntityID { get; set; }
        public string EntityFeedChannelID { get; set; }
        public string CanEdit { get; set; }
        public string RoleDescription { get; set; }

    }
    public class Currency
    {
        public string Symbol { get; set; }
        public string currency { get; set; }
        public string name { get; set; }
    }

    public class FilePathToPost
    {
        public string FileLink { get; set; }
        public string FileName { get; set; }
        public string ObjectID { get; set; }
        public string TempfileID { get; set; }
        public string FeedID { get; set; }
        public string FileSize { get; set; }
        public string FeedObjectType { get; set; }
        public string Time_Duration { get; set; }
        public string FeedObjectTypeID { get; set; }
        public string Width { get; set; }
        public string Height { get; set; }
        public string FeedText { get; set; }
    }
    public class FeedTagType
    {
        public string TagValueIconPath { get; set; }
        public string FeedTagTypeID { get; set; }
        public string FeedTagTypeDescription { get; set; }
        public string Conjunction { get; set; }
        public string FeedTagTypeValueID { get; set; }
        public string FeedTagTypeParentValueID { get; set; }
        public string Tagvalue { get; set; }

    }
    public class Crm_FeedVisiblity
    {
        public string FeedVisibilityID { get; set; }
        public string FeedVisibility { get; set; }
        public string FeedVisibilityIcon { get; set; }
    }

    public class crm_FeedChannelParticipantType
    {
        public string FeedChannelParticipantTypeID { get; set; }
        public string FeedChannelParticipantTypeDescription { get; set; }
        public string PTypeCount { get; set; }
        public string UnseenCount { get; set; }

        public string ButtonID { get; set; }
        public string ParentButtonID { get; set; }
        public string ButtonName { get; set; }

        public string FeedTypeID { get; set; }
        public string ObjectTypeID { get; set; }
        public string SortOrder { get; set; }
        public string FeedCount { get; set; }

        public string ChildCount { get; set; }

        public string ChildButton { get; set; }
        public string ChildButtonName { get; set; }
        public List<crm_FeedChannelParticipantType> _crm_FeedChannelParticipantTypeChild { get; set; }
    }
    public class UserPreferences
    {
        public List<Feed_By> _List_Feed_By { get; set; }
        public string LoginID { get; set; }
        public string FeedByID { get; set; }
        public string FeedByDescription { get; set; }
        public string LastUsedMediaButtonID { get; set; }
        public string LastUsedActivityButtonID { get; set; }
        public string LastUsedMediaButton { get; set; }
        public string LastUsedActivityButton { get; set; }
        public string LastUsedListingButtonID { get; set; }
        public string LastUsedListingButton { get; set; }
        public string LastUsedListingCategoryID { get; set; }
        public string LastUsedListingCategory { get; set; }
        public string LastUsedListingTopicID { get; set; }
        public string LastUsedVisibilityID { get; set; }
        public string MessageWallPaperColorCode { get; set; }
        public string SelfMessageColorCode { get; set; }
        public string OtherMessageColorCode { get; set; }
        public string NotificationonrelevantActivities { get; set; }
        public string ListingFeedChannelID { get; set; }
        public string ListingFeedChannelTitle { get; set; }
        public string ListingFeedChannelLogo { get; set; }
        public string LastUsedNewsViewTypeID { get; set; }
        public string LastUsedEntityFeedChannelID { get; set; }
        public string LastUsedFolderID { get; set; }
        public int NotificationCount { get; set; }
        public List<ParticipantCounts> _ParticipantCounts { get; set; }
    }
    public class ParticipantCounts
    {
        public string ParticipantTypeID { get; set; }
        public string Count { get; set; }
    }
    public class Feed_By
    {
        public string FeedBy_ID { get; set; }
        public string FeedByDescription { get; set; }
        public string FeedChannelID { get; set; }
    }
    public class FriendsImages
    {
        public string Images { get; set; }
        public string Name { get; set; }
    }
    public class Feed_Reactions
    {
        public string FeedID { get; set; }
        public string FeedLikeTypeID { get; set; }
        public string FeedLikeIcon { get; set; }
        public string FeedLikeDescription { get; set; }
        public string likecount { get; set; }
    }
    public class FeedLikeTypes
    {
        public string FeedLikeTypeID { get; set; }
        public string FeedLikeDescription { get; set; }
        public string FeedLikeIcon { get; set; }
    }
    public class GroupMemberShip
    {
        public List<GroupAdminMembers> _GroupAdminMembers { get; set; }
        public List<GroupMembers> _GroupMembers { get; set; }
        public List<GroupInvitedMembers> _GroupInvitedMembers { get; set; }
        public List<GroupBlockedMembers> _GroupBlockedMembers { get; set; }
    }
    public class GroupInvitedMembers
    {
        public string full_name { get; set; }
        public string email { get; set; }
        public string mobile { get; set; }
        public string ProfilePic { get; set; }
        public string JoiningDateTime { get; set; }
        public string applicant_id { get; set; }
    }

    public class GroupBlockedMembers
    {
        public string full_name { get; set; }
        public string email { get; set; }
        public string mobile { get; set; }
        public string ProfilePic { get; set; }
        public string JoiningDateTime { get; set; }
        public string applicant_id { get; set; }
    }
    public class ReviewsDetail
    {
        public int WebsiteID { get; set; }
        public string ThreadID { get; set; }
        public string Review_ThreadId { get; set; }
        public string Guestid { get; set; }
        public string GuestPic { get; set; }
        public string GuestName { get; set; }
        public string ThreadTitle { get; set; }
        public string GuestText { get; set; }
        public string ReviewDate { get; set; }
        public string Review_Status { get; set; }
        public string Thread_Type { get; set; }
        public string RootNodeId { get; set; }
        public string ParentThreadID { get; set; }
        public int Count { get; set; }
        public int ReviewCount { get; set; }
        public string CurrentCustomer { get; set; }
        public string TotalUpvote { get; set; }
        public string TotalDownvote { get; set; }
        public string TotalHelpful { get; set; }
        public string TotalReport { get; set; }
        public string TagTypeData { get; set; }
        public string TagID { get; set; }
        public int GuestUpvote { get; set; }
        public int GuestDownvote { get; set; }
        public int GuestHelpful { get; set; }
        public string GuestReport { get; set; }
        public string head { get; set; }
        public string backUrl { get; set; }
        public List<ReviewRating> _Rating { get; set; }
    }

    public class ReviewRating
    {
        public int ParameterID { get; set; }
        public int ID { get; set; }
        public string Interaction_ID { get; set; }
        public string GuestID { get; set; }
        public string PropertyID { get; set; }
        public string ReviewParameterID { get; set; }
        public int Score { get; set; }
        public int WebsiteID { get; set; }
        public string fi_id { get; set; }
        public string loan_typeid { get; set; }
        public int MaxScore { get; set; }
        public string TagTypeID { get; set; }
        public string ParameterDescription { get; set; }
    }

    public class Crm_FeedWorkTeamType
    {
        public string CRM_FeedWorkTeamTypeID { get; set; }
        public string CRM_FeedWorkTeamType { get; set; }
        public string CommunityGroupTypeIcon { get; set; }
        public string Purpose { get; set; }
        public string WorkteamTypeicon { get; set; }
    }
    public class CRM_FeedChannelPrivacyType
    {
        public string FeedChannelPrivacyTypeID { get; set; }
        public string FeedChannelPrivacyType { get; set; }
        public string PrivacyText { get; set; }
    }

    public class CRM_FeedChannelJoiningType
    {
        public string FeedChannelJoiningTypeID { get; set; }
        public string FeedChannelJoiningType { get; set; }
    }
    public class GroupAdminMembers
    {
        public string WebsiteID { get; set; }
        public string WorkTeamID { get; set; }
        public string MemberID { get; set; }
        public string MemberRole { get; set; }
        public string ReportingToMemberID { get; set; }
        public string ReportingToMemberRole { get; set; }
        public string FeedChannelParticipantStatusID { get; set; }
        public string full_name { get; set; }
        public string email { get; set; }
        public string mobile { get; set; }
        public string ProfilePic { get; set; }
        public string JoiningDateTime { get; set; }
        public string EducationDetails { get; set; }
        public string IsFriend { get; set; }
        public string applicant_id { get; set; }
        public string admincontactfeedchannelid { get; set; }
        public string AdminRole { get; set; }
        public string AdminroleDescription { get; set; }
        public string MutualFriends { get; set; }
        public string IsSelf { get; set; }
        public string Invited { get; set; }
        public string Blocked { get; set; }
        public string Resigned { get; set; }
        public string Removed { get; set; }
        public string Active { get; set; }
        public string Muted { get; set; }
        public string Leftt { get; set; }
        public string FeedChannel_ID { get; set; }
        public string TagXCoordinate { get; set; }
        public string TagYCoordinate { get; set; }


    }
    public class GroupMembers
    {
        public string full_name { get; set; }
        public string email { get; set; }
        public string mobile { get; set; }
        public string ProfilePic { get; set; }
        public string JoiningDateTime { get; set; }
        public string applicant_id { get; set; }
    }
    public class PendingInvitations
    {
        public string FeedChannel_ID { get; set; }
        public string FeedChannelTitle { get; set; }
        public string FeedChannelParticipantGroupID { get; set; }
        public string FeedChannelLogo { get; set; }
        public string FeedChannelParticipantTypeDescription { get; set; }
        public string JoiningDateTime { get; set; }
        public string InvitedByContactID { get; set; }
        public string InvitedByFeedChannel { get; set; }
        public string InvitedByFeedTitle { get; set; }
        public string MutualFriends { get; set; }
    }

    public class SuggestedFriends
    {
        public string FeedChannelLogo { get; set; }
        public string FeedChannelTitle { get; set; }
        public string MutualFriends { get; set; }
        public string FeedChannel_ID { get; set; }
        public string FeedChannelParticipantGroupID { get; set; }
        public string Duration { get; set; }
        public string FriendFeedChannelID { get; set; }
        public string FriendSince { get; set; }
        public string PageType { get; set; }
        public int Following { get; set; }
        public int isFriend { get; set; }
        public int isBlocked { get; set; }
        public int status { get; set; }
        public int IsChecked { get; set; }
        public string PageNo { get; set; }
        public string TotalFriends { get; set; }
    }

    public class PropertyDetail
    {
        public PropertyDetail()
        {
            _PropertyDetail = new List<Project>();
            _ConfigurationDetail = new List<ConfigurationDetail>();
            _Projectimages = new List<Projectimages>();
            _projectCount = new List<projectCount>();

        }
        public List<ReraDetails> _ReraDetails { get; set; }
        public List<showprojectlistserachdetails> _showprojectlistserachdetails { get; set; }
        public List<InteractionDetails> _InteractionDetails { get; set; }
        public List<Project> _PropertyDetail { get; set; }
        public List<ConfigurationDetail> _ConfigurationDetail { get; set; }
        public List<Projectimages> _Projectimages { get; set; }
        public List<projectCount> _projectCount { get; set; }

        public string RecCount { get; set; }
        public string Search_ID { get; set; }
        public string pageno { get; set; }
        public string projecttotalcount { get; set; }

    }
    public class projectCount
    {
        public int project_count { get; set; }
    }

    public class InteractionDetails
    {
        public int project_id { get; set; }
        public int Interactiontype { get; set; }
        public int Interactioncount { get; set; }
    }
    public class Projectimages
    {
        public int Project_id { get; set; }
        public string Img_Path { get; set; }
    }
    public class DeveloperDetail
    {
        public string developer_HTML_Description { get; set; }
        public string devloper_logo { get; set; }
        public string Company_Name { get; set; }
        public string Project_id { get; set; }
        public List<Company_Office_type> _Company_Office_type { get; set; }
        public List<AwardMilestone> _AwardMilestone { get; set; }
        public List<Company_detailaddress> _Company_detailaddress { get; set; }
        public List<Company_detailRegis> _Company_detailRegis { get; set; }
        public List<Company_detailExecu> _Company_detailExecu { get; set; }
    }
    public class Company_detailRegis
    {
        public string RegistrationNumber { get; set; }
        public string RegistrationType { get; set; }
        public string RegistrationSince { get; set; }
        public string Validupto { get; set; }
    }
    public class Company_Office_type
    {
        public string Company_Address_typeID { get; set; }
        public string Company_Address_Type { get; set; }
        public string Company_City_Name { get; set; }
        public string Company_ID { get; set; }
    }
    public class AwardMilestone
    {
        public string AwardMilestoneDateTime { get; set; }
        public string AwardEventMilestoneTitle { get; set; }
        public string AwardBy { get; set; }
        public string AwardFor { get; set; }
        public string AwardMilestoneHTML { get; set; }
    }

    public class Company_detailExecu
    {
        public string Company_Executives { get; set; }
        public string Company_Designation { get; set; }

    }
    public class Company_Officetype
    {
        public string Company_Address_typeID { get; set; }
        public string Company_Address_Type { get; set; }
        public string Company_City_Name { get; set; }
        public string Company_ID { get; set; }
    }
    public class Company_detailaddress
    {
        public string AddressLine1 { get; set; }
        public string AddressLine2 { get; set; }
        public string company_address { get; set; }
        public string Company_State_Name { get; set; }
        public string Company_Country_Name { get; set; }
        public string Company_Address_Type { get; set; }
        public string PinCode { get; set; }
        public string Company_Phoneno { get; set; }
        public string Company_emailid { get; set; }
        public string Credit_Type { get; set; }
        public string Company_name { get; set; }
        public string ContactAddressType { get; set; }
        public string AddressName { get; set; }
    }
    public class List_RWA
    {
        public string CHSRWAID { get; set; }
        public string City { get; set; }
        public string Locality { get; set; }
        public string SocietyRWADescription { get; set; }
        public string ProjectName { get; set; }
        public int Project_ID { get; set; }
        public int ProjectID { get; set; }
        public string Pincode { get; set; }
        public string LocalityID { get; set; }
        public string RegionID { get; set; }
        public string CityID { get; set; }
        public string latitude { get; set; }
        public string longitude { get; set; }
        public string AddressLine1 { get; set; }
        public string AddressLine2 { get; set; }
    }
    public class Project
    {
        public Project()
        {
            // SerachPage = new search_page();
            Prodetail1 = new ProjectDetails();
            Amenities1 = new Amenities();
            // Footer_model = new FooterModel();
            // siteoffer = new Siteoffer();
        }
        public List<InteractionDetails> _InteractionDetails { get; set; }
        public List<ConfigurationDetail> _ConfigurationDetail { get; set; }
        public List<Features_Type> _Features_Type { get; set; }
        public List<Features_Subtype> _Features_Subtype { get; set; }
        public Feed_Like_Reactions _Feed_Like_Reactions { get; set; }

        public bool isgoogle { get; set; }
        public string ProjectTypeID { get; set; }
        public string highlights { get; set; }
        public string ProjectLogo { get; set; }
        public string ProjectArea { get; set; }
        public string NoOfPhotos { get; set; }
        public string Pincode { get; set; }
        public string Locality { get; set; }
        public string City { get; set; }
        public string Project_SubType { get; set; }
        public string ProjectSubTypeID { get; set; }
        public string isFollow { get; set; }
        public string DeveloperFeedChannelID { get; set; }
        public string RecCount { get; set; }
        public string BannerImage { get; set; }
        public string FeedID { get; set; }
        public string DiscussionGroupFeedChannelID { get; set; }
        public string FeedChannelPageID { get; set; }
        public string CustomeriD { get; set; }
        public string UserStatus { get; set; }
        public string Rera_State_Name { get; set; }
        public string Rera_Registration_Number { get; set; }
        public int Agency_count { get; set; }
        public int Developer_count { get; set; }
        public string currency { get; set; }
        public string basepriceper { get; set; }
        public ProjectDetails Prodetail1 { get; set; }
        public string developer_logo { get; set; }
        public string developer_Establishment_year { get; set; }
        public string developer_HTML_Description { get; set; }
        public string Rera_URL { get; set; }
        public string ProjectPhaseDescription { get; set; }
        public string site_layout_img1 { get; set; }
        public string site_layout_img2 { get; set; }
        public string dealscount { get; set; }
        public string offercount { get; set; }
        public string fbShort_Desc { get; set; }
        public string unit_name { get; set; }
        public string CompanyAddress { get; set; }
        public string Company_Registration { get; set; }
        public string Company_Executives { get; set; }
        public string ListingUserStatusDescription { get; set; }
        public int ReraID { get; set; }
        public int Total_projects { get; set; }
        public int reracount { get; set; }
        public string FeedChannelID { get; set; }

        //public search_page SerachPage { get; set; }
        //public ProjectDetails Prodetail1 { get; set; }
        public Amenities Amenities1 { get; set; }
        //public FooterModel Footer_model { get; set; }
        //public Siteoffer siteoffer { get; set; }
        public int ID { get; set; }
        public int projecttotalcount { get; set; }
        public int Project_id { get; set; }
        public int Imagecount { get; set; }
        public string Name { get; set; }
        public string description { get; set; }
        public string Short_Desc { get; set; }
        public int Developer_Id { get; set; }
        public int City_Id { get; set; }
        public int Region_ID { get; set; }
        public int Locality_Id { get; set; }
        public int project_subtypeid { get; set; }
        public string Site_Address { get; set; }
        public string Longitude { get; set; }
        public string Lattitude { get; set; }
        public int Project_Statusid { get; set; }
        public string Bhk_Caption { get; set; }
        public string Area_Caption { get; set; }
        public string Price_Caption { get; set; }
        public int Buildings { get; set; }
        public int Units { get; set; }
        public string Possession_Date { get; set; }
        public string Launch_Date { get; set; }
        public string Website { get; set; }
        public string Project_Logo { get; set; }
        public string Display_Active { get; set; }
        public string Exclusive_Rights { get; set; }
        public string Title_Verification { get; set; }
        public string Title_PDF { get; set; }
        public string Approving_Authority { get; set; }
        public string Approval_Number { get; set; }
        public int Tax_GroupID { get; set; }
        public int Schedule_ID { get; set; }
        public string district_name { get; set; }
        public string devloper_name { get; set; }
        public string Status_Description { get; set; }
        public string region_name { get; set; }
        public string locality_name { get; set; }
        public string Sub_Type_Name { get; set; }
        public string Value_Range { get; set; }
        public string Project_Logo_logo { get; set; }
        public string price { get; set; }
        public string Projects_Finished_no { get; set; }
        public string Projects_Ongoing_no { get; set; }
        public string Current_projects { get; set; }
        public string City_Name { get; set; }
        public string MinpriceIcon { get; set; }
        public string MaxpriceIcon { get; set; }
        public string Minprice { get; set; }
        public string Maxprice { get; set; }
        public string devloper_logo { get; set; }
        public string Currency { get; set; }
        public string Average_Price_Caption { get; set; }
        public string Offer_Text { get; set; }
        public string OfferImage { get; set; }
        public string poss_shortdate { get; set; }
        public string viewcount { get; set; }
        public string overflow { get; set; }

    }

    public class ProjectDetails
    {
        public string description { get; set; }
        public string Short_Desc { get; set; }
        public string site_layout_img1 { get; set; }
        public string site_layout_img2 { get; set; }
        public string banner_images { get; set; }
        public string developer_HTML_Description { get; set; }
        public string developer_logo { get; set; }
        public string developer_Company_Name { get; set; }
        public string developer_Establishment_year { get; set; }

    }
    public class ProjectSubtypes
    {
        public int Project_subtypeid { get; set; }
        public string Sub_Type_Name { get; set; }
        public string Sub_Type_Image { get; set; }
        public int Project_Typeid { get; set; }
    }

    public class reviewshow
    {
        public string ParameterDescription { get; set; }
        public int averagerating { get; set; }
        public int allaveragerating { get; set; }
    }

    public class ratingshowdeveloper
    {
        public string ParameterDescription { get; set; }
        public int averagerating { get; set; }
        public int allaveragerating { get; set; }
    }

    public class reviewshownew
    {
        public string username { get; set; }
        public string ThreadTitle { get; set; }
        public string GuestText { get; set; }
        public string profile_pic { get; set; }
        public string reviewdate { get; set; }
        public string Review_ThreadId { get; set; }
        public int Upvotecount { get; set; }
        public int Downvotecount { get; set; }

    }

    public class Amenities
    {
        public Amenities()
        {
            Amenitiescat = new List<Amenitiecat>();
            Features_Type = new List<Features_Type>();
            Features_Subtype = new List<Features_Subtype>();
            Project_Photos = new List<Project_Photos>();
            Project_Video = new List<Project_Video>();
            Project_Downloads = new List<Project_Downloads>();
            ProjectDetails_Single = new List<ProjectDetails_Single>();
            Buildings = new List<Buildings>();
            reviewShow = new List<reviewshow>();
            reviewShownew = new List<reviewshownew>();
            SinglePage_Sliders = new List<SinglePage_Slider>();
            ratingshowdevelopers = new List<ratingshowdeveloper>();
            reviewshownewdevelopers = new List<reviewshownewdeveloper>();
        }
        public List<Amenitiecat> Amenitiescat { get; set; }
        public List<Features_Type> Features_Type { get; set; }
        public List<Features_Subtype> Features_Subtype { get; set; }
        public List<Project_Photos> Project_Photos { get; set; }
        public List<Project_Video> Project_Video { get; set; }
        public List<Project_Downloads> Project_Downloads { get; set; }
        public List<ProjectDetails_Single> ProjectDetails_Single { get; set; }
        public List<Buildings> Buildings { get; set; }
        public List<reviewshow> reviewShow { get; set; }
        public List<reviewshownew> reviewShownew { get; set; }
        public List<SinglePage_Slider> SinglePage_Sliders { get; set; }
        public List<ratingshowdeveloper> ratingshowdevelopers { get; set; }
        public List<reviewshownewdeveloper> reviewshownewdevelopers { get; set; }
        public string wishlistprojectcount { get; set; }
    }
    public class reviewshownewdeveloper
    {
        public string username { get; set; }
        public string ThreadTitle { get; set; }
        public string GuestText { get; set; }
        public string profile_pic { get; set; }
        public string reviewdate { get; set; }
        public string Review_ThreadId { get; set; }
        public int Upvotecount { get; set; }
        public int Downvotecount { get; set; }
    }
    public class SinglePage_Slider
    {
        public string path { get; set; }
        public string typeis { get; set; }
        public string Img_Caption { get; set; }
    }
    public class ProjectDetails_Single
    {
        public int ID { get; set; }
        public int Project_id { get; set; }
        public string Name { get; set; }
        public string description { get; set; }
        public string Short_Desc { get; set; }
        public int Developer_Id { get; set; }
        public string Site_Address { get; set; }
        public int Project_Statusid { get; set; }
        public string Bhk_Caption { get; set; }
        public string Area_Caption { get; set; }
        public string Price_Caption { get; set; }
        public string Possession_Date { get; set; }
        public string Launch_Date { get; set; }
        public string Website { get; set; }
        public string Project_Logo { get; set; }
        public string devloper_name { get; set; }
        public string Project_Logo_logo { get; set; }
        public string price { get; set; }
        public string devloper_logo { get; set; }
        public string currency { get; set; }
        public string status { get; set; }
        public string Value_Range { get; set; }
        public string Exclusive_Rights { get; set; }
    }

    public class Amenitiecat
    {
        public int Features_catid { get; set; }
        public string Category_Name { get; set; }
    }

    public class Features_Type
    {
        public int Feature_typeid { get; set; }
        public string Name { get; set; }
        public int Features_catid { get; set; }

    }
    public class Features_Subtype
    {
        public int Feature_subtypeid { get; set; }
        public int Feature_typeid { get; set; }
        public string name { get; set; }
        public string Description { get; set; }
        public string Image_Path { get; set; }
        public string icon_path { get; set; }
    }

    public class Project_Photos
    {
        public string Img_Path { get; set; }
    }
    public class Project_Video
    {
        public string Video_Link { get; set; }
    }
    public class Project_Downloads
    {
        public string Caption { get; set; }
        public string Download_Type { get; set; }
        public string FileName { get; set; }
    }
    public class showprojectlistserachdetails
    {
        public string salable_area { get; set; }
        public string Total_Value { get; set; }
        public string Area_UNIT { get; set; }
        public string AreaType { get; set; }
        public string Basic_Config_Name { get; set; }
        public string Bathconfig { get; set; }
        public int Project_Id { get; set; }
        public int project_config_id { get; set; }
        public string Name { get; set; }
    }
    public class ReraDetails
    {
        public string ReraState { get; set; }
        public string Rera_Registration_Number { get; set; }
        public string Rera_URL { get; set; }
        public string ProjectPhaseDescription { get; set; }
        public string Possession_Date { get; set; }
        public int Project_ID { get; set; }
        public int ReraID { get; set; }

    }
    public class ConfigurationDetail
    {
        public int Project_Id { get; set; }
        public int HousingUnit_ConfigID { get; set; }
        public string HousingUnitConfigID { get; set; }
        public string BHK { get; set; }
        public string Area { get; set; }
        public string Price { get; set; }
        public string MinpriceIcon { get; set; }
        public string MaxpriceIcon { get; set; }
        public string Minprice { get; set; }
        public string Maxprice { get; set; }
        public string Config_Name_Extension { get; set; }
        public string Currency { get; set; }
    }

    public class Buildings
    {
        public int Project_Id { get; set; }
        public int Building_Id { get; set; }
        public string Building_Name { get; set; }
        public int No_of_Wings { get; set; }
        public int No_of_Floors { get; set; }
        public int Total_Units { get; set; }
        public int Total_Parking { get; set; }
        public int Pending_Sales_Units { get; set; }
        public string Commencement_Date { get; set; }
        public string Proposed_Possession_Date { get; set; }
        public string Building_Status { get; set; }
        public string bookedunit { get; set; }
        public string paymentdue { get; set; }
        public string Building_front_direction { get; set; }
        public int Booked_CloseParking { get; set; }
        public int Booked_OpenParking { get; set; }
        public int TotalOpenParking { get; set; }
        public int BookedUnits { get; set; }
        public int TotalFloors { get; set; }
        public int TotalClosedParking { get; set; }
        public string bookedunitper { get; set; }
        public int inventory_count { get; set; }
        public string direction_name { get; set; }
        public List<Buildings> _Buildings { get; set; }
        public List<BulidingImage> _BulidingImage { get; set; }

    }
    public class BulidingImage
    {
        public string ArticleFileFullPath { get; set; }
    }

    public class Property
    {
        public Property()
        {
            _PropertyDetail1 = new List<Project>();
            filtermodel = new FilterModel();
            // Footer_model = new FooterModel();
            PropertyDetail = new PropertyDetail();
            // siteoffer = new Siteoffer();
            wishlists = new List<wishlist>();
            wishlistlists = new List<wishlistlist>();
            wishlistlistsimages = new List<wishlistlistimages>();
        }
        public List<Project> _PropertyDetail1 { get; set; }
        public List<ProjectDoc> _ProjectDoc { get; set; }
        public List<ProjectDoc> _ProjectImg { get; set; }
        public string CustomeriD { get; set; }
        public int CityID { get; set; }
        public int RegionID { get; set; }
        public int LocalityID { get; set; }


        public string URL { get; set; }

        //----27 jan---
        public string Locality_name { get; set; }
        public string LocalityName { get; set; }
        public string LocationMode { get; set; }
        public string Address { get; set; }

        public string City_name { get; set; }
        public string Latitude { get; set; }
        public string Longitude { get; set; }
        public int Distance { get; set; }



        //--------
        public FilterModel filtermodel { get; set; }
        // public FooterModel  { get;  set; }
        public PropertyDetail PropertyDetail { get; set; }
        public bool isgoogle { get; set; }
        public string Username { get; set; }
        public List<wishlist> wishlists { get; set; }
        public List<RERA_Detail> _RERA_Detail { get; set; }
        public List<wishlistlist> wishlistlists { get; set; }
        public List<wishlistlistimages> wishlistlistsimages { get; set; }

    }

    public class RERA_Detail
    {
        public int ReraID { get; set; }
        public int Project_id { get; set; }
        public int ReraState_Id { get; set; }
        public string BuildingID { get; set; }
        public string ReraState { get; set; }
        public string Rera_Registration_Number { get; set; }
        public string Rera_URL { get; set; }
        public string ReraFile { get; set; }
        public string Possession_Date { get; set; }
        public string ProjectPhaseDescription { get; set; }
    }

    public class wishlist
    {
        public int wishlistid { get; set; }
        public int wishlistcount { get; set; }
        public string wishlistname { get; set; }
        public int PrivacySetting { get; set; }
    }

    public class wishlistlist
    {
        public int Project_id { get; set; }
        public string Name { get; set; }
        public string Site_Address { get; set; }
        public string Longitude { get; set; }
        public string Lattitude { get; set; }
        public string Bhk_Caption { get; set; }
        public string Area_Caption { get; set; }
        public string Price_Caption { get; set; }
        public string Possession_Date { get; set; }
        public string City_Name { get; set; }
        public string wishlistid { get; set; }

    }

    public class wishlistlistimages
    {
        public string imagepath { get; set; }
        public int plusvote { get; set; }
        public int minusvote { get; set; }
        public string uservote { get; set; }
        public string WishlistName { get; set; }
        public int Project_id { get; set; }
        public int notecount { get; set; }
        public string allaveragerating { get; set; }
        public string GuestNote { get; set; }
        public int reviewcount { get; set; }
    }

    public class FilterModel
    {


        public FilterModel()
        {
            ProjectType = new List<ProjectType>();
            Bhktype = new List<Bhktype>();
            MinPrice = new List<MinPrice>();
            MaxPrice = new List<MaxPriceminbasis>();
            Minarea = new List<Minarea>();
            maxarea = new List<MaxareaMinbase>();
            locality_list = new List<Localitylist>();
            Subscriptions = new List<Subscriptions>();
            ProjectStatus = new List<ProjectStatus>();
            MinPriceList = new List<SelectListItem>();
            MaxPriceList = new List<SelectListItem>();
            MinAreaList = new List<SelectListItem>();
            MaxAreaList = new List<SelectListItem>();
            Localityselect = new List<SelectListItem>();
            _bhknames = new List<bhknames>();
            _project_subtype = new List<project_subtype>();
        }
        public decimal? MinPriceitem { get; set; }
        public decimal? MaxPriceitem { get; set; }
        public decimal? MinAreaitem { get; set; }
        public decimal? MaxAreaitem { get; set; }
        public int? localityitem { get; set; }
        public List<Localitylist> locality_list { get; set; }
        public List<Bhktype> Bhktype { get; set; }
        public List<MaxPriceminbasis> MaxPrice { get; set; }
        public List<MinPrice> MinPrice { get; set; }
        public List<ProjectType> ProjectType { get; set; }
        public List<Minarea> Minarea { get; set; }
        public List<MaxareaMinbase> maxarea { get; set; }
        public List<Subscriptions> Subscriptions { get; set; }
        public List<ProjectStatus> ProjectStatus { get; set; }
        public List<SelectListItem> MinPriceList { get; private set; }
        public List<SelectListItem> MaxPriceList { get; private set; }
        public List<SelectListItem> MinAreaList { get; private set; }
        public List<SelectListItem> MaxAreaList { get; private set; }
        public List<SelectListItem> Localityselect { get; private set; }
        public int? bathroom { get; set; }
        public int? bedroom { get; set; }
        public string searchtype { get; set; }
        public int? search_id { get; set; }
        public string hot { get; set; }
        public string CountMinprice { get; set; }
        public string CountMaxprice { get; set; }

        public string newlist { get; set; }
        public string featured { get; set; }
        public string searchhome { get; set; }
        public string radius { get; set; }
        public string bhkhidden { get; set; }
        public string subtypehidden { get; set; }
        public List<bhknames> _bhknames { get; set; }
        public List<project_subtype> _project_subtype { get; set; }
    }
    public class Bhktype
    {
        public string HousingUnit_Config { get; set; }
        public string Basic_Config_Name { get; set; }
        public bool ischecked { get; set; }
    }
    public class MinPrice
    {
        public decimal value { get; set; }
        public string Name { get; set; }
    }
    public class MaxPriceminbasis
    {
        public decimal value { get; set; }
        public string Name { get; set; }
    }

    public class Minarea
    {
        public decimal area { get; set; }
        public string Name { get; set; }
    }
    public class MaxareaMinbase
    {
        public decimal area { get; set; }
        public string Name { get; set; }
    }
    public class Subscriptions
    {
        public int Lead_ThreadID { get; set; }
        public string subscription_type { get; set; }
    }
    public class ProjectStatus
    {
        public int Project_Statusid { get; set; }
        public string Status_Description { get; set; }
    }
    public class Localitylist
    {
        public int locality_id { get; set; }
        public string locality_name { get; set; }
        public string Search_ID { get; set; }
        public string Name { get; set; }
        public string typename { get; set; }

    }

    public class bhknames
    {
        public string Basic_Config_Name { get; set; }
        public string HousingUnit_ConfigID { get; set; }
    }

    public class project_subtype
    {
        public string Sub_Type_Name { get; set; }
        public string Project_subtypeid { get; set; }
    }

    public class SelectListItem
    {
        public bool Selected { get; set; }

        public string Text { get; set; }

        public string Value { get; set; }
    }
    public class ProjectType
    {
        public ProjectType()
        {
            Myprojectsubtype = new List<Projectsubtype>();
        }
        public int Project_Typeid { get; set; }
        public String Name { get; set; }
        public List<Projectsubtype> Myprojectsubtype { get; set; }
    }
    public class Projectsubtype
    {
        public int Project_subtypeid { get; set; }
        public string Sub_Type_Name { get; set; }
        public bool ischecked { get; set; }
    } 
    public class FeedChannelPages
    {

        public string ListingTitle { get; set; }
        public string name { get; set; }
        public string ContactFeedChannelID { get; set; }
        public string CustomInt1 { get; set; }
        public string ListingByFeedChannelID { get; set; }
        public string CustomNvarchar1 { get; set; }
        public string StockUnitID { get; set; }
        public string ListingCategory { get; set; }
        public string WebsiteID { get; set; }
        public string FeedChannelPageID { get; set; }
        public string FeedChannelPageTypeID { get; set; }
        public string FeedChanelLegalEntityTypeID { get; set; }
        public string FeedChannelLegalEntityID { get; set; }
        public string PageName { get; set; }
        public string SearchID { get; set; }
        public string Logo { get; set; }
        public string Banner { get; set; }
        public string PageDescription { get; set; }
        public string PageFolder { get; set; }
        public string PageWebsite { get; set; }
        public string CreationDateTime { get; set; }
        public string PageVisible { get; set; }
        public string ParentPageID { get; set; }
        public string FeedChannelID { get; set; }
        public string PageTemplateID { get; set; }
        public string FeedChannelPageType { get; set; }
        public string FeedChannelPageTemplatesID { get; set; }
        public string FeedChannelPageTemplates { get; set; }
        public string TabGroupID { get; set; }
        public string ButtonGroupID { get; set; }
        public string TemplateImage { get; set; }
        public string TemplateDescription { get; set; }
        public int IsPinned { get; set; }
        public int IsLike { get; set; }
        public string SavedFeed { get; set; }
        public string IsAdmin { get; set; }
        public string ListingTopicID { get; set; }
        public string PhysicalLocation { get; set; }
        public string AppointmentInvitation { get; set; }
        public string TravelToCustomers { get; set; }
        public string OnlineGoodsServices { get; set; }
        public FeedChannelPage_Category _FeedChannelPageCategory { get; set; }   /*index1*/
        //public PostReachtable _PostReachtable { get; set; } /*index2*/
        //public NewPageLikestable _NewPageLikestable { get; set; } /*index3*/
        //public PageCheckInstable _PageCheckInstable { get; set; }/*index4*/
        //public List<TabIcontable> _TabIcontable { get; set; }/*index5*/
        //public List<ToolbarButtonIcontable> _ToolbarButtonIcontable { get; set; }  /*index6*/
        //public List<PlaceNametable> _PlaceNametable { get; set; } /*index7*/
        //public List<OpenStatusShortDescriptiontable> _OpenStatusShortDescriptiontable { get; set; }  /*index8*/
        //public List<DigitalAddressTypeDescriptiontable> _DigitalAddressTypeDescriptiontable { get; set; } /*index9*/
        //public List<ServiceArea> _ServiceArea { get; set; } /*index12*/
        //public Feed_EditPage_Setting _Feed_EditPage_Setting { get; set; }/*index13*/
        //public List<ToolbarTabAdd> _ToolbarTabAdd { get; set; }  /*index14*/
        //public List<AdminRoles> _AdminRoles { get; set; }/*index15*/
        //public List<crm_feed_ListingContractType> _crm_feed_ListingContractType { get; set; }
        //public List<Units> _units { get; set; }
        public List<FriendsImages> _FriendsImage { get; set; }
        public string ResponseID { get; set; }
        public string PageID { get; set; }
        public string PageLikeString { get; set; }
        public string FromDate { get; set; }
        public string ToDate { get; set; }
        public int LikeCount { get; set; }
        public int FollowCount { get; set; }
        public int IsFollow { get; set; }
        public string ListingTopicsID { get; set; }
        public string Longitude { get; set; }
        public string Latitude { get; set; }
        public string LocalityID { get; set; }
        public string Place { get; set; }
        public string Type { get; set; }

        public string PlaceID { get; set; }
        public string ListingCategoryID { get; set; }
        public string PlaceName { get; set; }
        public string FeedID { get; set; }
        public string CheckedIn { get; set; }
        public string FeedListTopicID { get; set; }
        public string FeedListCategoryID { get; set; }
        public string FeedListParentTopicID { get; set; }
        public string FeedListTopic { get; set; }
        public string Icon { get; set; }
        public string Description { get; set; }
        public string ListingID { get; set; }
        public string FeedVisibilityID { get; set; }
        public string CreatedbyFeedChannelID { get; set; }
        public string BrandbyFeedChannelID { get; set; }
        public string StockUnitModel { get; set; }
        public string StockUnitTopicID { get; set; }
        public string StockUnitName { get; set; }
        public string StockUnitDescription { get; set; }
        public string StockUnitServiceDescription { get; set; }
        public string StockUnitWarrantyDescription { get; set; }
        public string BrandByName { get; set; }
        public string BrandByPic { get; set; }
        public string StockUnitVariantModel { get; set; }
        public string PackedQuantity { get; set; }
        public string QuantityUnitID { get; set; }
        public string StockUnitWeight { get; set; }
        public string StockUnitWeightUnitID { get; set; }
        public string StockUnitLength { get; set; }
        public string StockUnitWidth { get; set; }
        public string StockUnitHeight { get; set; }
        public string StockUnitDimensionunitID { get; set; }
        public string StockUnitWeightUnitName { get; set; }
        public string StockUnitDimensionunitName { get; set; }
        public string ImagePath { get; set; }
        public string FeedListTagValueID { get; set; }
        public string FeedListTagValue { get; set; }
        public string FileSize { get; set; }
        public string ObjectID { get; set; }
        public string ObjectSourceID { get; set; }
        public string FeedObjectTypeID { get; set; }
        public string FeedObjectFilePath { get; set; }
        public string Currency_Prefix { get; set; }
        public string StockUnitVariantID { get; set; }
        public string AvailableUnit { get; set; }
        public string DeliveryPeriod { get; set; }
        public string PeriodTypeID { get; set; }
        public string Currency { get; set; }
        public string Price { get; set; }
        public string Discount { get; set; }
        public string NetPrice { get; set; }
        public string Taxes { get; set; }
        public string TotalPrice { get; set; }
        public string CountryID { get; set; }

        public string StockUnitIDName { get; set; }
        public string StockUnitWeightUnit { get; set; }
        public string QuantityUnit { get; set; }
        public string StockUnitDimensionunit { get; set; }
        public List<FeedChannelPages> StockUnit { get; set; }
        public List<FeedChannelPages> StockUnitVariant { get; set; }
        public List<FeedChannelPages> StockImages { get; set; }
        public List<FeedChannelPages> StockTagValues { get; set; }
        public List<BindQuestionsjob> _BindQuestionsjob { get; set; }
        public List<BindJobListingValueUnit> _BindJobListingValueUnit { get; set; }
        public List<BindJobFeedIDTable1> _BindJobFeedIDTable1 { get; set; }
        public List<BindJobFeedIDTable2> _BindJobFeedIDTable2 { get; set; }
        public List<BindJobFeedIDLocation> _BindJobFeedIDLocation { get; set; }
        public List<BindJobFeedIDTable3> _BindJobFeedIDTable3 { get; set; }
        public List<BindJobFeedIDTable4> _BindJobFeedIDTable4 { get; set; }
        public GroupMemberShip _GroupMemberShip { get; set; }
        public FeedChannel_Templates _FeedChannel_Templates { get; set; }
        public List<FeedChannelPages> _Place { get; set; }
        public List<FeedChannelPages> _TopicsList { get; set; }
        public List<FeedChannelPages> _lOCATIONS { get; set; }
        public List<FeedChannelPages> _STOCKS { get; set; }
        
    }

    public class BindJobFeedIDTable4
    {

        public string FeedChannelID { get; set; }
        public string FeedChannelDigitalContactID { get; set; }
        public string ListingCategoryID { get; set; }
        public string ListingTopicsID { get; set; }
        public string ListingID { get; set; }
        public string name { get; set; }
        public string FeedID { get; set; }
        public string email { get; set; }
        public string mobile { get; set; }

    }
    public class BindJobFeedIDTable1
    {
        public string ListingID { get; set; }
        public string QuestionID { get; set; }
        public string QuestionText { get; set; }
        public string QuestionHint { get; set; }
        public string QuestionReplyTypeID { get; set; }
        public string ReplyChoiseList { get; set; }
        public string FeedChannelID { get; set; }
        public string ListingCategoryID { get; set; }
        public string ListingTopicsID { get; set; }
        public string FeedID { get; set; }

    }
    //                      

    public class BindJobFeedIDTable2
    {
        public string WebsiteID { get; set; }
        public string FeedID { get; set; }
        public string FileSize { get; set; }
        public string ObjectID { get; set; }
        public string ObjectSourceID { get; set; }
        public string FeedObjectTypeID { get; set; }
        public string FeedObjectFilePath { get; set; }
        public string FeedChannelID { get; set; }
        public string ListingCategoryID { get; set; }
        public string ListingTopicsID { get; set; }
        public string ListingID { get; set; }


        public string Longitude { get; set; }
        public string Latitude { get; set; }
        public string LocalityID { get; set; }
        public string Place { get; set; }


        public string PlaceID { get; set; }
        public string CheckedIn { get; set; }
        public string PlaceName { get; set; }

        public List<Feed_ObjectFilePath> _Feed_ObjectFilePath { get; set; }

    }
    //                      
    public class BindJobFeedIDLocation
    {
        public string FeedID { get; set; }
        public string Longitude { get; set; }
        public string Latitude { get; set; }
        public string LocalityID { get; set; }
        public string Place { get; set; }
        public string PlaceID { get; set; }
        public string CheckedIn { get; set; }
        public string PlaceName { get; set; }
        public string FeedChannelID { get; set; }
        public string ListingCategoryID { get; set; }
        public string ListingTopicsID { get; set; }
        public string ListingID { get; set; }
        public string City { get; set; }
        public string Locality { get; set; }

    }
    //             
    public class BindJobFeedIDTable3
    {
        public string ListingID { get; set; }
        public string ListingTopicID { get; set; }
        public string FeedChannelID { get; set; }
        public string ListingCategoryID { get; set; }
        public string ListingTopicsID { get; set; }
        public string FeedID { get; set; }
        public string FeedListTopic { get; set; }


    }
    public class BindQuestionsjob
    {
        public string CommunityGroupID { get; set; }
        public string QuestionID { get; set; }
        public string Question { get; set; }
        public string ReplyTypeID { get; set; }
        public string ReplyChoiceList { get; set; }

    }
    public class FeedChannelPage_Category
    {
        public string FeedChannelID { get; set; }
        public string FeedChannelPageCategoryID { get; set; }
        public string FeedChannelPageCategory { get; set; }
    }
    public class FeedChannel_Templates
    {
        public List<Page_Templates> _Page_Templates { get; set; }
        public List<Page_Templates_Details> _Page_Templates_Details { get; set; }
        public List<Template_ToolbarButton_Group> _Template_ToolbarButton_Group { get; set; }
    }
    public class Page_Templates
    {
        public string FeedChannelPageTemplatesID { get; set; }
        public string FeedChannelPageTemplates { get; set; }
        public string TabGroupID { get; set; }
        public string ButtonGroupID { get; set; }
        public string TemplateImage { get; set; }
        public string TemplateDescription { get; set; }
        public int CurrentTemplate { get; set; }

    }
    public class Page_Templates_Details
    {
        public string TabGroupID { get; set; }
        public string TabGroupName { get; set; }
        public string TabGroupDescription { get; set; }
        public string FeedChannelParticipantTypeID { get; set; }
        public string FeedChannelPageTemplatesID { get; set; }
        public string FeedChannelPageTemplates { get; set; }
        public string ButtonGroupID { get; set; }
        public string TemplateImage { get; set; }
        public string TemplateDescription { get; set; }
        public string TabName { get; set; }
        public string TabDescription { get; set; }
        public string TabID { get; set; }
        public string SortOrder { get; set; }
        public string TabIconImagePath { get; set; }
    }
    public class Template_ToolbarButton_Group
    {
        public string ToolbarButtonGroupID { get; set; }
        public string ToolbarButtonGroupName { get; set; }
        public string FeedChannelParticipantTypeID { get; set; }
        public string FeedChannelPageTemplatesID { get; set; }
        public string FeedChannelPageTemplates { get; set; }
        public string TabGroupID { get; set; }
        public string ButtonGroupID { get; set; }
        public string TemplateImage { get; set; }
        public string TemplateDescription { get; set; }
        public string ToolbarButtonDescription { get; set; }
        public string ToolbarButtonName { get; set; }
        public string ButtonIconImagePath { get; set; }
        public string ToolbarButtonID { get; set; }
        public string SortOrder { get; set; }
    }




}