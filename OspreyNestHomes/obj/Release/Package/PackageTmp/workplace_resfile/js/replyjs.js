    $(document).ready(function () {

        $(".mycommentE").each(function () {
            if ($(this).height() > 79) {
                $(this).addClass("contreading");
            }

        });

        $(".contlink").click(function () {
            $(this).prev().toggleClass("fullme");




        });



        $(".vote a.votebtn").click(function () {
            $(".vote a.votebtn").removeClass("thumbactive")
            $(this).addClass("thumbactive");

        })
          

    });
$(document).on("click", ".replydrpbtn", function () {
       
    
    $(".mycommentE").each(function () {
        if ($(this).height() > 79) {
            $(this).addClass("contreading");
        }
    });
   
});
 
