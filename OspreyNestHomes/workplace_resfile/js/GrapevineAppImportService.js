var importService = [
    { // GrapevineSalesDotNet
        AppName: 'Sales.Net',
        AppPath: '/GrapevineSalesDotNet',
        indexPage:'/SalesDotNet/index.html',
        serviceUrl: [
                   '../../GrpvServices/Company/CompanyEntityTypeService.js',
                   '../../GrpvServices/Tax/TaxService.js',
                   '../../GrpvServices/Location/LocationService.js',
                   '../../GrpvServices/Page/PageService.js',
                   '../../GrpvServices/Leads/LeadService.js',
                   '../../GrpvServices/CrmPartnerAssignment/PartnerAssignmentService.js',
                   '../../GrpvServices/workSpace/workspaceService.js',
                   '../../SalesDotNet/js/salesDotNet-route.js',
                    '../../SalesDotNet/js/salesDotNet.js',
                    '../../SalesDotNet/AccessSelection/access-selection.js',
                    '../../SalesDotNet/Administrator/administrator.js', //Administrator Start
                    '../../SalesDotNet/Administrator/Manager/manager.js',
                    '../../SalesDotNet/Administrator/Dashboard/dashboard.js',
                    '../../SalesDotNet/Administrator/Post/post.js',
            '../../SalesDotNet/Administrator/Report/report.js',
                    // settings
                    '../../SalesDotNet/Administrator/Settings/settings.js',
                    '../../SalesDotNet/Administrator/Settings/GeoLevels/geo-levels.js',
                    '../../SalesDotNet/Administrator/Settings/GeoLevels/AddGeoLevels/add-geo-levels.js',
                    '../../SalesDotNet/Administrator/Settings/Channels/GeoLevelRoles/geo-level-roles.js',
                    '../../SalesDotNet/Administrator/Settings/Channels/GeoLevelRoles/AddGeoLevelRole/add-geo-level-role.js',
                    '../../SalesDotNet/Administrator/Settings/Channels/GeoLevelRoles/GeoLevelRoleDetail/geo-level-role-detail.js',
                    '../../SalesDotNet/Administrator/Settings/Channels/GeoLevelRoles/GeoLevelRoleDetail/Perdiem/perdiem.js',
                    '../../SalesDotNet/Administrator/Settings/Channels/GeoLevelRoles/GeoLevelRoleDetail/Perdiem/AddPerdiem/add-perdiem.js',
                    '../../SalesDotNet/Administrator/Settings/Channels/GeoLevelRoles/GeoLevelRoleDetail/SalesCreditStructure/sales-credit-structure.js',
                    '../../SalesDotNet/Administrator/Settings/Channels/GeoLevelRoles/GeoLevelRoleDetail/SalesCreditStructure/AddSalesCreditStructure/add-sales-credit-structure.js',
                    '../../SalesDotNet/Administrator/Settings/Channels/AddChannel/add-channel.js',
            '../../SalesDotNet/Administrator/Settings/Channels/channels.js',
            '../../SalesDotNet/Administrator/Settings/Channels/AddChannelPath/add-channel-path.js',
            '../../SalesDotNet/Administrator/Settings/Channels/ChannelPartner/channel-partner.js',
            '../../SalesDotNet/Administrator/Settings/Channels/ChannelPartner/addChannelPartner/add-channel-partner.js',
            '../../SalesDotNet/Administrator/Settings/Channels/ChannelExecutive/addChannelExecutive/add-channel-executive.js',
            '../../SalesDotNet/Administrator/Settings/Channels/ChannelExecutive/addChannelExecutive/add-channel-executive.js',
            '../../SalesDotNet/Administrator/Settings/Channels/ChannelSetting/addChannelSetting/add-channel-setting.js',
            '../../SalesDotNet/Administrator/Settings/Channels/ChannelSetting/channel-setting.js',
             

                    ]
    },
    { //GrapevineBots
        AppName: 'BOT',
        AppPath: '/BOT',
        indexPage: '/Bots/bot-component.html',
        serviceUrl: [
            '../../workplace_resfile/js/common-service.js',
            '../../Bots/js/bots.js',
            '../../Bots/bot.js',
            '../../Bots/bot-route.js',
            '../../Bots/bot-service.js',
 
            '../../Bots/MyBots/my-bots.js',   
            '../../Bots/MyBots/AddMyBots/add-my-bots.js',
            '../../Bots/SubscribedBots/subscribed-bots.js',
            '../../Bots/SubscribedBots/AddSubscribedBots/add-subscribed-bots.js',
            '../../Bots/BotAvatar/bot-avatar.js',  //Avatar---

            '../../Bots/BotAvatar/AddBotAvatar/add-bot-avatar.js',  //Add Avatar---
            
            '../../Bots/BotDailogFlow/bot-dailog-flow.js',  //bot Dailog---
            '../../Bots/BotDailogFlow/AddBotResponse/add-bot-response.js',  //bot Dailog---
            '../../Bots/BotSetting/bot-setting.js',  //Setting
            '../../Bots/BotSetting/BotAAB/bot-aab.js',  //Setting
            '../../Bots/BotSetting/BotAAB/AddAAB/add-aab.js',  //Setting
            '../../Bots/BotSetting/BotUAB/bot-uab.js',  //Setting
            '../../Bots/BotSetting/BotUAB/AddUAB/add-uab.js',  //Setting
            '../../Bots/BotTemplate/bot-template.js',  //template
            '../../Bots/BotTemplate/BotTemplateSubscription/AddBotTemplateSubscription/add-bot-template-subscription.js',  //template
            '../../Bots/BotTemplate/BotTemplateSubscription/bot-template-subscription.js',  //template
        ]
    }
]

