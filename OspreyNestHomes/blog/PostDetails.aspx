<%@ Page Title="" Language="C#" MasterPageFile="~/blog/postmaster.Master" AutoEventWireup="true" CodeBehind="~/blog/PostDetails.aspx.cs" Inherits="Kanhwizz.blog.PostDetails" %>



<asp:Content ID="Content1" ContentPlaceHolderID="ContentPlaceHolder1" runat="server">
    <style>
        iframe {
            width: 100% !important;
        }
       
    </style>

    <div class="row">
        <div class="col-md-12">
            <div class="trtdrtdt_tri">
            <div class="share_link_sec">
                <div class="post-item">
                    <div class="share-all">
                        <i class="fa fa-share-alt" aria-hidden="true"></i>
                    </div>
                    <div class="share-media">
                        <ul id="sharemedia" runat="server">
                        </ul>
                    </div>
                </div>
            </div>
            <h1 runat="server" class="rfgyu_tri" id="posttitle"></h1>
            <p class="blog-data gewgweg_tri" runat="server" id="postdata">&nbsp;&nbsp;&nbsp;   &nbsp;&nbsp;&nbsp;</p>
            <p class="blog-msg frgrg_tri" runat="server" id="postcontent"></p>
                </div>
        
        <footer class="single-entry-footer">
            <div class="categorized-under" runat="server" id="postUnder" visible="false">Posted Under</div>
            <div class="awaken-category-list" runat="server" id="postUnderlist" visible="false">
            </div>
            <div class="clearfix">
            </div>
            <div class="tagged-under" runat="server" id="Tagged" visible="false">Tagged</div>
            <div class="awaken-tag-list" runat="server" id="TaggedList" visible="false">
            </div>
            <div class="clearfix"></div>
        </footer>

        <nav class="navigation post-navigation" role="navigation" runat="server" id="postnavigation" visible="false">
            <h1 class="screen-reader-text">Post navigation</h1>
            <div class="nav-links">
                <div class="nav-previous" runat="server" id="previousnavigation">
                </div>
                <div class="nav-next" runat="server" id="nextnavigation">
                </div>
            </div>
            <!-- .nav-links -->
        </nav>
    </div>
        </div>
</asp:Content>

