// 全局变量
var scrollTop = 0,
    all_mobile = 1024,
    clientWidth = document.documentElement.clientWidth,
    clientHeight = document.documentElement.clientHeight,
    body = document.querySelector('body'),
    header = document.querySelector('.header'),
    common_banner = document.querySelector('.common_banner'),
    direction = 'down',
    parallax = document.querySelector('.parallax'),
    interleaveOffset = 0.5;

// 滚动条初始化
var Scrollbar = window.Scrollbar;
Scrollbar.initAll({damping: 0.07,renderByPixels: false});
var scrollbar = Scrollbar.get(document.querySelector('[data-scrollbar]'))
scrollbar.addListener((status) => {
    window.pageYOffset = scrollbar.scrollTop;
    getScrollTop(window.pageYOffset)
});

// 全局初始化
function pageInit() {
    setTimeout(function () {
        AOS.init({scroll: 0, mobile: all_mobile, once: true});
        !document.documentElement.querySelector('#index') ? $('.each_animate').addClass('on') : ''
        common_banner ? common_banner.classList.add('on') : ''
    }, 50)

    link_scroll()
}

getScrollTop(window.pageYOffset)

// 滚动处理
function getScrollTop(scrollTop) {
    AOS.init({scroll: 0, mobile: all_mobile, once: true});
    header ? scrollTop > 100 ? header.classList.add('on') : header.classList.remove('on') : ''
    parallax ? getTransform(parallax,scrollTop * 0.9) : ''
}

// anchor
function GetRequest() {
    var url = location.search;
    var theRequest = {};
    if (url.indexOf("?") !== -1) {
        var str = url.substr(1);
        strs = str.split("&");
        for(var i = 0; i < strs.length; i ++) {
            theRequest[strs[i].split("=")[0]] = unescape(strs[i].split("=")[1]);
        }
    }
    return theRequest;
}

function link_scroll() {
    var anchor = GetRequest().scrollTo;
    if(anchor!==''){
        var ele = document.querySelector('#'+anchor);
        if(ele){
            var offsetTop = ele.offsetTop
            if (clientWidth > all_mobile) {
                scrollbar.scrollTo(0, offsetTop, 1200);
            }else {
                $('html').animate({
                    scrollTop: offsetTop
                },1000)
            }
        }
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

function backTop() {
    window.pageYOffset !== 0 ? scrollbar.scrollTo(0, 0, 1200) : ''
}

function MouseDown() {
    // 下
}

function MouseUp() {
    // 上
}

$('.each_animate').each(function (index, ele) {
    var $span = $(ele).find('span');
    var text = $(ele).text(); // 获取<p>标签的内部HTML内容
    if ($span.length === 0) {
        // 如果没有找到<span>，直接对整个文本进行拆分
        var textArray = text.split('');
        var html = '';
        for (var i in textArray) {
            html += '<div style="display: inline-block;">' + textArray[i] + '</div>';
        }
        $(ele).html(html); // 替换原来的<p>内容
    } else {
        // 如果找到了<span>，对<span>内部的文本进行拆分
        var spanText = $span.html();
        var spanTextArray = spanText.split('');
        var spanHtml = '';
        for (var i in spanTextArray) {
            spanHtml += '<div style="display: inline-block;">' + spanTextArray[i] + '</div>';
        }
        $span.html(spanHtml); // 替换<span>内部的内容
    }

    $(ele).contents().filter(function () {
        return this.nodeType === 3; // 保留文本节点
    }).each(function () {
        var text = $(this).text();
        var textArray = text.split('');
        var html = '';
        for (var i in textArray) {
            html += '<div style="display: inline-block;">' + textArray[i] + '</div>';
        }
        $(this).replaceWith(html);
    });

    $(ele).find('div').each(function (index, ele) {
        let delay = index * 0.03 + 0.2;
        $(ele).css({
            'transition-delay': delay + 's',
            'opacity': '0',
            'transform': 'translateX(10px)',
            'min-width': '10px'
        });
    });
});

// addEventListener
$(document).on('mousewheel', function(event) {
    var delta = event.originalEvent.deltaY || -event.originalEvent.detail;
    if (delta > 0) {
        direction = 'down';
        MouseDown()
    } else {
        direction = 'up';
        MouseUp()
    }
});

// Swiper

pageInit()

