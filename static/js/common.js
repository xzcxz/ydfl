// var header = `
//
// `
// if (document.querySelector('header')) {
//     $('header').append(header)
// }
//
// var id = $('header[id]').attr('id')
// id ? $('.header .r .nav .item').eq(id).addClass('on') : ''
//
// var footer = `
//
// `
// if (document.querySelector('footer')) {
//     $('footer').append(footer)
// }
//
// var links = ''
// var link = document.createElement('link')
// link.type = 'text/css'
// link.rel = 'stylesheet'
// link.href = links
// document.head.appendChild(link)

function isMobile() {
    return (
        /Android|iPhone|iPad|iPod|Windows Phone/i.test(navigator.userAgent) ||
        (
            window.matchMedia('(max-width: 768px)').matches &&
            navigator.maxTouchPoints > 0
        )
    );
}


var AOS = {
    init: function (e) {
        var allAos = document.querySelectorAll('*[aos]')
        for (let i = 0; i < allAos.length; i++) {
            !isMobile() ? perform() : execution()
            function perform() {
                allAos[i].classList.add('aos-init')
                var offset = allAos[i].getBoundingClientRect().top - document.documentElement.clientHeight
                if (offset < 0) {
                    allAos[i].classList.add('aos-animate')
                } else if (e.once !== true) {
                    allAos[i].classList.remove('aos-animate')
                }
            }

            function execution() {
                allAos[i].removeAttribute('aos')
                allAos[i].removeAttribute('aos-delay')
            }
        }
    }
}

const countItems = document.querySelectorAll('[data-to]');

function onIntersection(entries, observer) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const e = entry.target;
            animateCount(e);
            // observer.unobserve(e);
        }
    });
}

const observer = new IntersectionObserver(onIntersection);
countItems.forEach(item => observer.observe(item));

function animateCount(e) {
    var demo = {score: 0},
        scoreDisplay = e,
        to = e.getAttribute('data-to'),
        speed = e.getAttribute('data-speed') * 1;
    var re = /[^0123456789.]/g;
    var result;
    var array = [];
    while ((result = re.exec(to)) !== null) {
        result.index = to.length - result.index - 1
        array.unshift(result)
    }
    var automatic = 0;
    if (to !== null) {
        if (to.indexOf('.') !== -1) {
            automatic = (to.length - 1) - to.indexOf('.')
        }
    }
    if (speed === 0) {
        speed = 1;
    }
    TweenLite.to(demo, speed, {
        score: to.replaceAll(re, ''),
        onUpdate: showScore
    });

    function showScore() {
        let formatted = formatNumberWithCommasAndDecimal(demo.score, automatic, array);
        if (/^0\d+/.test(to)) {
            while (formatted.length < to.length) {
                formatted = "0" + formatted;
            }
        }
        scoreDisplay.innerHTML = formatted;
    }
}

function formatNumberWithCommasAndDecimal(number, decimalPlaces, separator) {
    var formattedNumber = number.toFixed(decimalPlaces);
    if (separator.length > 0) {
        for (let i = 0; i < separator.length; i++) {
            if (formattedNumber.length > separator[i].index) {
                formattedNumber = formattedNumber.slice(0, formattedNumber.length - separator[i].index) + separator[i][0] + formattedNumber.slice(formattedNumber.length - separator[i].index)
            }
        }
    }
    return formattedNumber;
}


$('video:not(video[muted])').trigger('pause')

function video_alert(e) {
    if (!isMobile()) {
        lenis.stop()
    }else {
        $('body,html').css('overflow','hidden')
    }
    $('.alert_video .joke .close').show()
    var data_video = $(e).attr('data-video')
    var alert = $('.alert_video')
    $('.alert_video .joke .video').html('<video src="' + data_video + '">')
    var video = $('.alert_video .joke .video video')
    $(video).attr('controls', '')
    $(video).attr('loop', '')
    $(alert).addClass('video_active')
    $(video).trigger('play');
    if ($(e).is('.all')) {
        $(alert).addClass('all')
    } else {
        $(alert).removeClass('all')
    }
}

function video_close() {
    if (!isMobile()) {
        lenis.start()
    }else {
        $('body,html').css('overflow','unset')
    }
    $('.alert_video .joke .close').hide()
    $('.alert_video').removeClass('video_active')
    $('.alert_video .joke .video video').trigger('pause');
    $('.alert_video .joke .item').removeClass('item_active')
    $('.alert_video .joke .video').html('')
}

$(document).on('click', '.alert_video .joke .close', function () {
    video_close()
})

$(document).on('click', '.alert_video .black', function () {
    video_close()
})

var video_html = '';
video_html += `<div class="alert_video">
    <div class="joke">
        <div class="video"></div>
        <div class="close">
            <svg t="1676432369827" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg"
                 p-id="2743" width="64" height="64">
                <path d="M548.992 503.744L885.44 167.328a31.968 31.968 0 1 0-45.248-45.248L503.744 458.496 167.328 122.08a31.968 31.968 0 1 0-45.248 45.248l336.416 336.416L122.08 840.16a31.968 31.968 0 1 0 45.248 45.248l336.416-336.416L840.16 885.44a31.968 31.968 0 1 0 45.248-45.248L548.992 503.744z"
                      p-id="2744"></path>
            </svg>
        </div>
    </div>
    <div class="black"></div>
</div>`

if ($('*[onclick*="video_alert(this)"]').length > 0) {
    $('body').append(video_html)
}

function on(trigger, ...targets) {
    const index = $(trigger).index();
    $(trigger).addClass('on').siblings().removeClass('on');
    targets.forEach(selector => {
        $(selector).removeClass('on').eq(index).addClass('on');
    });
}

function log(t) {
    console.log(t)
}

function logLength(t) {
    console.log(t[0].getTotalLength())
}

document.querySelectorAll('[data-wheel]').forEach(function (element) {
    element.addEventListener('wheel', function (e) {
        e.stopPropagation();
    });
});

$('.common_stop').on('mousewheel', function (e) {
    return false;
});


$('.text_effect').each(function (index, ele) {
    var ly = $(ele).data('delay');
    if (ly === undefined) {
        ly = 20;
    }
    var text = $(ele).find('.appoint').text();
    $(ele).find('.appoint').html('<div class="fist">' + text + '</div> <div class="fist">' + text + '</div>');
    new SplitText($(ele).find('.fist'), {type: "chars"});
    $(ele).find('.fist').each(function (i, e) {
        $(e).find('div').each(function (i, e) {
            var delay = i * ly;
            $(e).css({
                'transition': '0.6s cubic-bezier(0.76, 0, 0.24, 1) ' + delay + 'ms'
            })
        })
    })
})

// magnets
var magnets = document.querySelectorAll('.hover_button');

magnets.forEach((magnet) => {
    magnet.addEventListener('mousemove', moveMagnet);
    $(this.parentNode).removeClass('not-active');
    magnet.addEventListener('mouseleave', function (event) {
        gsap.to(event.currentTarget, 1.5, {
            x: 0,
            y: 0,
            ease: Elastic.easeOut
        });
        gsap.to($(this).find(".hover_text"), 1.5, {
            x: 0,
            y: 0,
            ease: Elastic.easeOut
        });
    });
});

// Mouse move
function moveMagnet(event) {
    var magnetButton = event.currentTarget;
    var bounding = magnetButton.getBoundingClientRect();
    var magnetsStrength = magnetButton.getAttribute("data-strength");
    !magnetsStrength ? magnetsStrength = 50 : magnetsStrength
    var magnetsStrengthText = magnetButton.getAttribute("data-strength-text");
    !magnetsStrengthText ? magnetsStrengthText = 20 : magnetsStrengthText

    gsap.to(magnetButton, 1.5, {
        x: (((event.clientX - bounding.left) / magnetButton.offsetWidth) - 0.5) * magnetsStrength,
        y: (((event.clientY - bounding.top) / magnetButton.offsetHeight) - 0.5) * magnetsStrength,
        rotate: "0.001deg",
        ease: Power4.easeOut
    });
    gsap.to($(this).find(".hover_text"), 1.5, {
        x: (((event.clientX - bounding.left) / magnetButton.offsetWidth) - 0.5) * magnetsStrengthText,
        y: (((event.clientY - bounding.top) / magnetButton.offsetHeight) - 0.5) * magnetsStrengthText,
        rotate: "0.001deg",
        ease: Power4.easeOut
    });
}


let d = document.querySelector(".cursor")
if (d) {
    let speed = document.querySelector('.cursor').getAttribute('data-speed')
    if (speed === null) {
        speed = 0.9
    } else {
        speed = speed / 10
    }

    function S() {
        d && function (e) {
            gsap.set(e, {
                xPercent: -50,
                yPercent: -50
            });
            let t = e,
                r = {
                    x: window.innerWidth / 2,
                    y: window.innerHeight / 2
                },
                o = {
                    x: r.x,
                    y: r.y
                },
                a = gsap.quickSetter(t, "x", "px"),
                n = gsap.quickSetter(t, "y", "px");
            document.body.addEventListener("mousemove", e => {
                o.x = e.x, o.y = e.y
            }), gsap.ticker.add(() => {
                const e = 1 - Math.pow(speed, gsap.ticker.deltaRatio());
                r.x += (o.x - r.x) * e, r.y += (o.y - r.y) * e, a(r.x), n(r.y)
            })
        }(d)
    }

    window.addEventListener("DOMContentLoaded", () => {
        S();
    })
}

(function ($) {
    function initDownPull(selector) {
        var $root = selector ? $(selector) : $(document)
        $root.find('.down_pull').each(function () {
            var $wrap = $(this)
            var $list = $wrap.find('.pull_list')
            var noPlaceholder = $wrap.data('no-placeholder') === true
            if (!noPlaceholder) {
                if ($list.find('p.placeholder').length === 0) {
                    $('<p class="placeholder disabled">请选择</p>').prependTo($list)
                }
            }
            if (!$wrap.data('initial-text')) {
                $wrap.data('initial-text', $wrap.find('.txt').text())
            }
            applySelectedFromHtml($wrap)
        })
        $root.on('click.downPull', '.down_pull', function (e) {
            e.stopPropagation()
            var $wrap = $(this)
            $('.down_pull').not($wrap).removeClass('on')
            $wrap.toggleClass('on')
        })
        $root.on('click.downPull', '.down_pull .pull_list p', function (e) {
            e.stopPropagation()
            var $item = $(this)
            var $wrap = $item.closest('.down_pull')
            var hasPlaceholder = !$wrap.data('no-placeholder')
            if (hasPlaceholder && $item.index() === 0) {
                resetDownPull($wrap)
                return
            }
            var text = $item.text()
            $item.addClass('on').siblings().removeClass('on')
            $wrap.find('.txt').text(text)
            $wrap.find('.down-input').val(text)
            $wrap.removeClass('on').addClass('selected')
            $wrap.trigger('down:change', {
                value: text,
                index: $item.index()
            })
        })
        $(document).on('click.downPull', function () {
            $('.down_pull').removeClass('on')
        })
    }
    function applySelectedFromHtml($wrap) {
        var $selected = $wrap.find('.pull_list p.on').first()
        if (!$selected.length) return
        if ($selected.index() === 0) return
        var text = $selected.text()
        $wrap.find('.txt').text(text)
        $wrap.find('.down-input').val(text)
        $wrap.addClass('selected')
        $wrap.trigger('down:change', {
            value: text,
            index: $selected.index()
        })
    }
    function resetDownPull($wrap) {
        var initialText = $wrap.data('initial-text') || ''
        $wrap.find('.txt').text(initialText)
        $wrap.find('.down-input').val('')
        $wrap.find('.pull_list p').removeClass('on')
        $wrap.removeClass('on selected')
        $wrap.trigger('down:change', {
            value: '',
            index: 0
        })
    }
    function clearDownPull(selector) {
        var $wraps = selector ? $(selector) : $('.down_pull')
        $wraps.each(function () {
            resetDownPull($(this))
        })
    }
    function setDownPull($wrap, options) {
        var $items = $wrap.find('.pull_list p')
        if (options.index != null && $items.eq(options.index).length) {
            $items.eq(options.index).trigger('click')
            return
        }
        if (options.value) {
            $items.each(function () {
                if ($(this).text() === options.value) {
                    $(this).trigger('click')
                    return false
                }
            })
        }
    }
    window.initDownPull = initDownPull
    window.clearDownPull = clearDownPull
    window.setDownPull = setDownPull
})(jQuery)

initDownPull()

// $('.down_pull').on('down:change', function (e, data) {
//     console.log(data.value)
// })
// setDownPull($('.down_pull'), {
//     value: ''
// })
// setDownPull($('.down_pull'), {
//     index: 2
// })

var langText = $('*[onclick="getLang(this)"]').attr('data-text')
if(!langText) {
    langText = '选择您的语言'
    if ($('html').attr('lang') === 'en') {
        langText = 'Choose your language'
    }
}
var lang_html = '';
lang_html += `<div class="lang_mask">
    <div class="color"></div>
    <div class="box">
        <div class="close">
            <svg t="1747300309545" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="7975" width="28" height="28"><path d="M0 0h1024v1024H0z" fill="#FFFFFF" fill-opacity=".01" p-id="7976"></path><path d="M797.4912 183.0912a30.72 30.72 0 0 1 43.4688 43.4176l-614.4 614.4a30.72 30.72 0 0 1-43.4688-43.4176l614.4-614.4z" fill="#222222" p-id="7977"></path><path d="M183.0912 183.0912a30.72 30.72 0 0 1 43.4688 0l614.4 614.4a30.72 30.72 0 0 1-43.4688 43.4176l-614.4-614.4a30.72 30.72 0 0 1 0-43.4176z" fill="#222222" p-id="7978"></path></svg>
        </div>
        <div class="title">
            <h3>${langText}</h3>
        </div>
        <div class="select">
            <div class="list"></div>
        </div>
    </div>
</div>`

if ($('*[onclick*="getLang(this)"]').length > 0) {
    $('body').append(lang_html)
}

function getLang(ele) {
    if (!isMobile()) {
        lenis.stop()
    }else {
        $('body,html').css('overflow','hidden')
    }
    $('.lang_mask').addClass('active')
    var lang = $(ele).find('template').html()
    $('.lang_mask .box .select .list').html(lang)
}

$(document).on('click', '.lang_mask .color,.lang_mask .box .close', function () {
    if (!isMobile()) {
        lenis.start()
    }else {
        $('body,html').css('overflow','unset')
    }
    $('.lang_mask').removeClass('active')
})

function createMultipleScrollImageAnimations(configs) {
    const controllers = [];
    configs.forEach(config => {
        const containers = document.querySelectorAll(config.containerSelector);
        containers.forEach(container => {
            const canvas = container.querySelector('canvas');
            if (!canvas) {
                console.warn('Canvas not found in container:', container);
                return;
            }
            const context = canvas.getContext("2d");
            const images = [];
            const frameState = { frame: 0 };

            const getImagePath = i =>
                config.imagePath.replace('{index}', (i + 1).toString().padStart(1, '0'));

            function setCanvasSize() {
                canvas.width = container.clientWidth;
                canvas.height = container.clientHeight;
                render();
            }

            function render() {
                context.clearRect(0, 0, canvas.width, canvas.height);
                const img = images[frameState.frame];
                if (img && img.complete) {
                    const canvasRatio = canvas.width / canvas.height;
                    const imgRatio = img.width / img.height;

                    let drawWidth, drawHeight, offsetX, offsetY;

                    if (imgRatio > canvasRatio) {
                        // 图片更宽，裁掉左右
                        drawHeight = canvas.height;
                        drawWidth = img.width * (canvas.height / img.height);
                        offsetX = (canvas.width - drawWidth) / 2;
                        offsetY = 0;
                    } else {
                        // 图片更高，裁掉上下
                        drawWidth = canvas.width;
                        drawHeight = img.height * (canvas.width / img.width);
                        offsetX = 0;
                        offsetY = (canvas.height - drawHeight) / 2;
                    }

                    context.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
                }
            }

            setCanvasSize();
            window.addEventListener('resize', setCanvasSize);

            for (let i = 0; i < config.frameCount; i++) {
                const img = new Image();
                img.src = getImagePath(i);
                images.push(img);
            }
            images[0].onload = render;

            const scrollTween = gsap.to(frameState, {
                frame: config.frameCount - 1,
                snap: "frame",
                ease: "none",
                paused: false,
                scrollTrigger: {
                    trigger: config.triggerSelector,
                    start: "top top",
                    end: `+=${config.scrollDistance}`,
                    scrub: 0.5
                },
                onUpdate: render
            });

            function playAllFrames(duration = 2) {
                scrollTween.pause();

                gsap.to(frameState, {
                    frame: config.frameCount - 1,
                    snap: "frame",
                    ease: "power1.inOut",
                    duration,
                    onUpdate: render,
                });
            }

            controllers.push({
                container,
                playAllFrames
            });
        });
    });

    return controllers;
}

// const animations = createMultipleScrollImageAnimations([
//     {
//         containerSelector: '.images-canvas',
//         imagePath: 'static/all/{index}.png',
//         frameCount: 360,
//         scrollDistance: 500,
//         triggerSelector: '.box'
//     },
//     {
//         containerSelector: '.images-canvas2',
//         imagePath: 'static/all2/{index}.png',
//         frameCount: 360,
//         scrollDistance: 1000,
//         triggerSelector: '.box2'
//     }
// ]);

// animations[0].playAllFrames(1);
