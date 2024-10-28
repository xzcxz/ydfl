// 全局变量
var scrollTop = 0,
    all_mobile = 1024,
    clientWidth = document.documentElement.clientWidth,
    clientHeight = document.documentElement.clientHeight,
    body = document.querySelector('body'),
    header = document.querySelector('.header'),
    common_banner = document.querySelector('.common_banner'),
    parallax = document.querySelector('.parallax'),
    allOnce = false

// 滚动条初始化
if (clientWidth > all_mobile) {
    var lenis = new Lenis()
    lenis.on('scroll', (e) => {
        scrollTop = e.actualScroll
        getScrollTop(scrollTop)
    })
    function raf(time) {
        lenis.raf(time)
        requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)
    getScrollTop(lenis.actualScroll)
}else {
    window.addEventListener('scroll',function () {
        var scrollTop = document.documentElement.scrollTop || document.body.scrollTop
        getScrollTop(scrollTop)
    })
}

function pageInit() {
    setTimeout(function () {
        getAnchor()
        common_banner ? common_banner.classList.add('on') : ''
        $('.parallax .common_bg').addClass('on')
    }, 50)
}
pageInit()

// 滚动处理
function getScrollTop(scrollTop) {
    AOS.init({mobile: all_mobile, once: allOnce});
    header ? scrollTop > 300 ? header.classList.add('on') : header.classList.remove('on') : ''
    parallax ? getTransform(parallax,scrollTop) : ''
}

// anchor
function getAnchor() {
    var currentUrl = window.location.href;
    var url = new URL(currentUrl);
    var idParameter = url.searchParams.get('scrollTo');
    if (idParameter) {
        lenis.scrollTo('#'+idParameter)
    }
}

function getTransform(a,b,end) {
    if (end) {
        b > end ? b = end : ''
        if (b <= end) {
            a.style.transform = `matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, ${b}, 0, 1)`;
        }
    }else{
        a.style.transform = `matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, ${b}, 0, 1)`;
    }
}

function clickDown(e) {
    $(e).parent().toggleClass('on')
    $(e).parent().siblings().removeClass('on')
    $(e).siblings().stop().slideToggle(300)
    $(e).parent().siblings().find('.hide').slideUp(300)
}

// Horizontal
function getHorizontal(ele) {
    $(ele).each(function (i,e) {
        var height = ($(e).find('.x').width() - $(e).find('.wrap').width()) + clientHeight
        var start = $(e).position().top
        var end = (start + height) - clientHeight
        $(ele).css('height', height + 'px')
        if (scrollTop >= start && scrollTop <= end) {
            $(e).find('.x').css('transform', 'translate3d(-' + (scrollTop - start) + 'px, 0px, 0px)')
        }else if (scrollTop <= start) {
            $(e).find('.x').css('transform', 'translate3d(0px, 0px, 0px)')
        }
        if (scrollTop >= end) {
            $(e).find('.x').css('transform', 'translate3d(-'+ (height-clientHeight) +'px, 0px, 0px)')
        }
    })
}

$(document).on('click','.anchor',function () {
    lenis.scrollTo('#'+$(this).attr('data-anchor'))
})

function backTop() {
    window.pageYOffset !== 0 ? lenis.scrollTo(0,{lerp:0.08}) : ''
}
