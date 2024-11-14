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
    getAnchor()
    Text()
    setTimeout(function () {
        common_banner ? common_banner.classList.add('on') : ''
        $('.parallax .common_bg').addClass('on')
        $('.each_animate').addClass('on')
    },10)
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
        if (height >= clientHeight) {
            $(ele).css('height', height + 'px')
        }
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

// animateText
function Text() {
    $('[animateText]').each(function (i,e) {
        let split = new SplitText(e, {type: "chars"});
        var delay = e.getAttribute('data-delay')
        delay === null ? delay = 0.04 : delay
        gsap.from(split.chars, {
            autoAlpha: 0,
            // rotationX: -90,
            x: 10,
            stagger: delay,
            duration: 1,
        })
    })
}

$('.each_animate').each(function (index, ele) {
    var text = $(ele).html();
    var size = $(ele).css('font-size')
    var html = '';
    var parts = text.split(/(<br\s*\/?>|<span.*?>|<\/span>)/);
    var currentDelay = 0.20;
    for (var i = 0; i < parts.length; i++) {
        var part = parts[i];
        if (part === '<br>' || part === '<br />') {
            html += '<br>';
        } else if (part.startsWith('<span')) {
            html += part;
        } else if (part === '</span>') {
            html += part;
        } else if (part) {
            for (var j = 0; j < part.length; j++) {
                var char = part[j];
                if (char === ' ') {
                    html += `<div style="display: inline-block; width: ${parseFloat(size)*0.3}px;"></div>`;
                } else {
                    html += `<div style="display: inline-block; transition-delay: ${currentDelay.toFixed(2)}s; opacity: 0; transform: translateX(10px);">${char}</div>`;
                    currentDelay += 0.03;
                }
            }
        }
    }
    $(ele).html(html);
});

$(document).on('click','.anchor',function () {
    lenis.scrollTo('#'+$(this).attr('data-anchor'))
})

function backTop() {
    window.pageYOffset !== 0 ? lenis.scrollTo(0,{lerp:0.08}) : ''
}
