<%@ Page Title="" Language="C#" MasterPageFile="~/blog/postmaster.Master" AutoEventWireup="true" CodeBehind="default.aspx.cs" Inherits="Kanhwizz.blog._default" %>
<asp:Content ID="Content1" ContentPlaceHolderID="ContentPlaceHolder1" runat="server">
        <div id="myCarousel" class="carousel slide" data-ride="carousel">
            <div class="carousel-inner">
                <asp:Repeater ID="RepeaterSlider" runat="server" OnItemDataBound="RepeaterSlider_ItemDataBound">
                    <ItemTemplate>
                        <div id="divslider" runat="server" class="item">
                            <div class="col-md-12 col12banner">
                                <div class="row rowbanner">
                                          <div class="post-item">
                                                 <div class="share-all">
                                             <i class="fa fa-share-square-o" aria-hidden="true"></i>
                                         </div>
                                         <div class="share-media">                                             
                                             <ul>                                                 
                                                 <li><a href="http://www.facebook.com/sharer.php?u=<%#Eval("websiteUrl")%>/blog/<%#Eval("slug")%>" onclick = "window.open('http://www.facebook.com/sharer.php?u=<%#Eval("websiteUrl")%>/blog/<%#Eval("slug")%>" target = "_blank"><i class="fa fa-facebook" aria-hidden="true"></i></a></li>
                                                 <li><a href="https://twitter.com/intent/tweet?text=<%#Eval("websiteUrl")%>/blog/<%#Eval("slug")%>" onclick = "window.open('https://twitter.com/intent/tweet?text=<%#Eval("websiteUrl")%>/blog/<%#Eval("slug")%>" target = "_blank" ><i class='fa fa-twitter' aria-hidden='true'></i></a></li>
                                                 <li><a href="https://www.addtoany.com/add_to/whatsapp?linkurl=<%#Eval("websiteUrl")%>/blog/<%#Eval("slug")%>" onclick = "window.open('https://www.addtoany.com/add_to/whatsapp?linkurl=<%#Eval("websiteUrl")%>/blog/<%#Eval("slug")%>" target="_blank" ><i class='fa fa-whatsapp' aria-hidden='true'></i></a></li>
                                             </ul>
                                         </div>
                                            </div>
                                    <img src="<%#Eval("image")%>" class="hideonmobile" alt="" />
                                    <img src="<%#Eval("image")%>" class="hideondesktop formainpage" alt="" />
                                    <div class="maindivforbannertext petalsbanner-text">
                                        <div class="bannertext">
                                            <a href="#!">
                                                <h4><%#Eval("title")%></h4>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </ItemTemplate>
                </asp:Repeater>
            </div>
            <a class="left carousel-control" href="#myCarousel" data-slide="prev">
                <span class="fa fa-angle-left"></span>
                <span class="sr-only">Previous</span>
            </a>
            <a class="right carousel-control" href="#myCarousel" data-slide="next">
                <span class="fa fa-angle-right"></span>
                <span class="sr-only">Next</span>
            </a>
        </div>
     <asp:UpdatePanel ID="UpdatePanel1" runat="server" >
        <ContentTemplate>
            <div class="row">
                <asp:DataList ID="DataListPosts" RepeatLayout="Flow" RepeatColumns="2" RepeatDirection="Vertical" runat="server">
                    <ItemTemplate>
                        <div class="col-md-6">
                              <div class="post-item">
                                                 <div class="share-all">
                                             <i class="fa fa-share-square-o" aria-hidden="true"></i>
                                         </div>
                                         <div class="share-media">
                                             <ul>
                                                 <li>
                                                     <a href="http://www.facebook.com/sharer.php?u=<%#Eval("websiteUrl")%>/blog/<%#Eval("slug")%>" onclick = "window.open('http://www.facebook.com/sharer.php?u=<%#Eval("websiteUrl")%>/blog/<%#Eval("slug")%>" target = "_blank"><i class="fa fa-facebook" aria-hidden="true"></i></a>
                                                 </li>
                                                 <li><a href="https://twitter.com/intent/tweet?text=<%#Eval("websiteUrl")%>/blog/<%#Eval("slug")%>" onclick = "window.open('https://twitter.com/intent/tweet?text=<%#Eval("websiteUrl")%>/blog/<%#Eval("slug")%>" target = "_blank" ><i class='fa fa-twitter' aria-hidden='true'></i></a></li>
                                                 <li><a href="https://www.addtoany.com/add_to/whatsapp?linkurl=<%#Eval("websiteUrl")%>/blog/<%#Eval("slug")%>" onclick = "window.open('https://www.addtoany.com/add_to/whatsapp?linkurl=<%#Eval("websiteUrl")%>/blog/<%#Eval("slug")%>" target="_blank" ><i class='fa fa-whatsapp' aria-hidden='true'></i></a></li>
                                                 
                                             </ul>
                                         </div>
                                            </div>

                            <div class="blog_sec relative bolg-sec-hover"  onclick="location.href='<%#Eval("websiteUrl")%>/blog/<%#Eval("slug")%>/'" style="cursor: pointer;">
                                <div class="absolute border-webSecondary">
                            <div class="bg-webSecondary py-1 px-3">
                                <p class="event-month"><%#Eval("DateCreated")%></p>
                            </div>
                        </div>
                                <div class="">
                            <img class="img-responsive" src="<%#Eval("Image")%>" alt="" />
                                    </div>
                                <div class="new-d-j">
                                <span class="blog-icon-new-h"><i class="fa fa-link" aria-hidden="true"></i>
</span></div>
                           <div class="fgh_tri"> <h3><%#Eval("title")%></h3></div>
                            <p class="blog-data"><%--<%#Eval("DateCreated")%>--%><%#Eval("Author")%>&nbsp;&nbsp;&nbsp;</p>
                            <p class="blog-msg"><%#Eval("Description")%> <%--<a>[Read more]</a>--%></p>
                                <a class="blog-read-more">Read More</a>
                        </div>

                           

                            </div>
                    </ItemTemplate>
                </asp:DataList>
            </div>
            <div class="row">
                <div class="col-md-12 pagination-row">
                    <ul class="pagination">
                        <asp:Repeater ID="rptPager" runat="server">
                            <ItemTemplate>
                                <li>
                                    <asp:LinkButton ID="lnkPage" runat="server" Text='<%#Eval("Text") %>' CommandArgument='<%#Eval("Value") %>'
                                        CssClass='<%#Convert.ToBoolean(Eval("Enabled")) ? "page_enabled" : "page_disabled" %>'
                                        OnClick="Page_Changed" OnClientClick='<%# !Convert.ToBoolean(Eval("Enabled")) ? "return false;" : "" %>'></asp:LinkButton>
                                </li>
                            </ItemTemplate>
                        </asp:Repeater>
                    </ul>
                </div>
            </div>




            
        </ContentTemplate>
    </asp:UpdatePanel>
   
     
                        
       
</asp:Content>




