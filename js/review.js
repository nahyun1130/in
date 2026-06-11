$(function () {
    // review-tab
    $('.tabmenu li').click(function () {
        $(this).addClass('on').siblings().removeClass('on')
        let idx = $(this).index()
        $('.tabcontent ul').removeClass('on')
        $('.tabcontent ul').eq(idx).addClass('on')
    })
})
// review-count
const observerOptions = {
    threshold: 0.5
};
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            $(entry.target).find('.count_num').each(function () {
                const $this = $(this);
                const target = $this.data('count');

                $({ val: 0 }).animate({ val: target }, {
                    duration: 1500,
                    step: function () { $this.text(Math.floor(this.val).toLocaleString()); },
                    complete: function () { $this.text(target.toLocaleString()); }
                });
            });
        } else {
            $(entry.target).find('.count_num').text('0').stop();
        }
    });
}, observerOptions);
observer.observe(document.querySelector('.count'));