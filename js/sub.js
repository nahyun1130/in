$(function () {
    // 공통 header
    $('header nav > ul > li').mouseenter(function () {
        $(this).find('ul').stop().slideDown(200)
    })
    $('header nav > ul > li').mouseleave(function () {
        $('header ul ul').stop().slideUp(200)
    })
    $('header .hamburger').click(function () {
        $('.mobilemenu').toggleClass('on')
    })
    $(window).on('scroll', function () {
        var titleSection = $('.title');

        if (titleSection.length > 0) {
            var changePoint = titleSection.offset().top + titleSection.outerHeight();
            var scrollTop = $(window).scrollTop();

            if (scrollTop >= changePoint) {
                $('header h1 img').attr('src', 'images/logo_b.png')
                $('header nav').css('color', '#275F98')
                $('header').css({
                    'box-shadow': '0 2px 5px rgba(0,0,0,0.1)',
                    'background': 'rgba(255,255,255,0.7)',
                    'backdrop-filter': 'blur(10px)'
                })
                $('header nav>ul>li').addClass('on')
                $('.hamburger span').addClass('on')
            } else {
                $('header h1 img').attr('src', 'images/logo_w.png')
                $('header nav').css('color', '#fff')
                $('header').css({
                    'box-shadow': '0 2px 5px rgba(0,0,0,0.1)',
                    'background': 'none',
                    'backdrop-filter': 'blur(0px)'
                })
                $('header nav>ul>li').removeClass('on')
                $('.hamburger span').removeClass('on')
            }
        }
    });

})



