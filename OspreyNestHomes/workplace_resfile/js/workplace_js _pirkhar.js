$(document).ready(function () {
    $('.hk-new-ent-details-click').click(function () {
        $('.hk-new-ent-details').slideToggle();



        $(this).find('i').toggleClass('arw-slider');
    });


    $('.note-input-btn').click(function () {
        $('.note-input-row').slideToggle();

        $(this).toggleClass('arw-slider');

        //$(this).find('i').toggleClass('arw-slider');
    });


    $('.hk-reminder-cover-new-click').click(function () {
        $('.hk-reminder-cover-new').slideToggle();



        //$(this).find('i').toggleClass('arw-slider');
    });





});



$(document).ready(function () {

    $('.hkd-sub-drop').click(function () {
        $(this).parent().parent().next().slideToggle();
        $(this).parent().next().find('i').toggleClass('hkd-details-arrow');
    });
    $(".contact-slide").click(function () {
        $(this).next().slideToggle();
        $(this).find('.contact-slide-arrow').toggleClass("rotate-contact-slide-arrow");
    });

});

