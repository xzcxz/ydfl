("undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : "undefined" != typeof window ? window : "undefined" != typeof global ? global : {}).parcelRequiredcfd.register("4mMH5", (function (e, n) {
    "use strict";
    var r = document.getElementById("bgCv");
    xe();
    var t = {
        SIM_RESOLUTION: 128,
        DYE_RESOLUTION: 1024,
        CAPTURE_RESOLUTION: 512,
        DENSITY_DISSIPATION: 2.4,
        VELOCITY_DISSIPATION: .52,
        PRESSURE: .1,
        PRESSURE_ITERATIONS: 20,
        CURL: 6,
        SPLAT_RADIUS: .15,
        SPLAT_FORCE: 6e3,
        SHADING: !0,
        COLORFUL: !1,
        COLOR_UPDATE_SPEED: 5,
        PAUSED: !1,
        BACK_COLOR: {r: 0, g: 0, b: 0},
        TRANSPARENT: !1,
        BLOOM: !1,
        BLOOM_ITERATIONS: 8,
        BLOOM_RESOLUTION: 256,
        BLOOM_INTENSITY: .8,
        BLOOM_THRESHOLD: .6,
        BLOOM_SOFT_KNEE: .7,
        SUNRAYS: !1,
        SUNRAYS_RESOLUTION: 196,
        SUNRAYS_WEIGHT: 1
    };

    function i() {
        this.id = -1, this.texcoordX = 0, this.texcoordY = 0, this.prevTexcoordX = 0, this.prevTexcoordY = 0, this.deltaX = 0, this.deltaY = 0, this.down = !1, this.moved = !1, this.color = {
            r: 0,
            g: 0,
            b: 0
        }
    }

    var o = [], a = [];
    o.push(new i);
    var u = function (e) {
        var n, r, t = {alpha: !0, depth: !1, stencil: !1, antialias: !1, preserveDrawingBuffer: !1},
            i = e.getContext("webgl2", t), o = !!i;
        o || (i = e.getContext("webgl", t) || e.getContext("experimental-webgl", t)), o ? (i.getExtension("EXT_color_buffer_float"), r = i.getExtension("OES_texture_float_linear")) : (n = i.getExtension("OES_texture_half_float"), r = i.getExtension("OES_texture_half_float_linear")), i.clearColor(0, 0, 0, 1);
        var a, u, v, f = o ? i.HALF_FLOAT : n.HALF_FLOAT_OES;
        return o ? (a = c(i, i.RGBA16F, i.RGBA, f), u = c(i, i.RG16F, i.RG, f), v = c(i, i.R16F, i.RED, f)) : (a = c(i, i.RGBA, i.RGBA, f), u = c(i, i.RGBA, i.RGBA, f), v = c(i, i.RGBA, i.RGBA, f)), {
            gl: i,
            ext: {formatRGBA: a, formatRG: u, formatR: v, halfFloatTexType: f, supportLinearFiltering: r}
        }
    }(r), v = u.gl, f = u.ext;

    function c(e, n, r, t) {
        if (!function (e, n, r, t) {
            var i = e.createTexture();
            e.bindTexture(e.TEXTURE_2D, i), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, e.NEAREST), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, e.NEAREST), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE), e.texImage2D(e.TEXTURE_2D, 0, n, 4, 4, 0, r, t, null);
            var o = e.createFramebuffer();
            e.bindFramebuffer(e.FRAMEBUFFER, o), e.framebufferTexture2D(e.FRAMEBUFFER, e.COLOR_ATTACHMENT0, e.TEXTURE_2D, i, 0);
            var a = e.checkFramebufferStatus(e.FRAMEBUFFER);
            return a == e.FRAMEBUFFER_COMPLETE
        }(e, n, r, t)) switch (n) {
            case e.R16F:
                return c(e, e.RG16F, e.RG, t);
            case e.RG16F:
                return c(e, e.RGBA16F, e.RGBA, t);
            default:
                return null
        }
        return {internalFormat: n, format: r}
    }

    function l() {
        return /Mobi|Android/i.test(navigator.userAgent)
    }

    l() && (t.DYE_RESOLUTION = 512), f.supportLinearFiltering || (t.DYE_RESOLUTION = 512, t.SHADING = !1, t.BLOOM = !1, t.SUNRAYS = !1);
    var m = function (e, n) {
        this.vertexShader = e, this.fragmentShaderSource = n, this.programs = [], this.activeProgram = null, this.uniforms = []
    };
    m.prototype.setKeywords = function (e) {
        for (var n = 0, r = 0; r < e.length; r++) n += we(e[r]);
        var t = this.programs[n];
        if (null == t) {
            var i = T(v.FRAGMENT_SHADER, this.fragmentShaderSource, e);
            t = h(this.vertexShader, i), this.programs[n] = t
        }
        t != this.activeProgram && (this.uniforms = d(t), this.activeProgram = t)
    }, m.prototype.bind = function () {
        v.useProgram(this.activeProgram)
    };
    var s = function (e, n) {
        this.uniforms = {}, this.program = h(e, n), this.uniforms = d(this.program)
    };

    function h(e, n) {
        var r = v.createProgram();
        if (v.attachShader(r, e), v.attachShader(r, n), v.linkProgram(r), !v.getProgramParameter(r, v.LINK_STATUS)) throw v.getProgramInfoLog(r);
        return r
    }

    function d(e) {
        for (var n = [], r = v.getProgramParameter(e, v.ACTIVE_UNIFORMS), t = 0; t < r; t++) {
            var i = v.getActiveUniform(e, t).name;
            n[i] = v.getUniformLocation(e, i)
        }
        return n
    }

    function T(e, n, r) {
        n = function (e, n) {
            if (null == n) return e;
            var r = "";
            return n.forEach((function (e) {
                r += "#define " + e + "\n"
            })), r + e
        }(n, r);
        var t = v.createShader(e);
        if (v.shaderSource(t, n), v.compileShader(t), !v.getShaderParameter(t, v.COMPILE_STATUS)) throw v.getShaderInfoLog(t);
        return t
    }

    s.prototype.bind = function () {
        v.useProgram(this.program)
    };
    var g, x, E, R, p, S, D, A,
        _ = T(v.VERTEX_SHADER, "\n    precision highp float;\n\n    attribute vec2 aPosition;\n    varying vec2 vUv;\n    varying vec2 vL;\n    varying vec2 vR;\n    varying vec2 vT;\n    varying vec2 vB;\n    uniform vec2 texelSize;\n\n    void main () {\n        vUv = aPosition * 0.5 + 0.5;\n        vL = vUv - vec2(texelSize.x, 0.0);\n        vR = vUv + vec2(texelSize.x, 0.0);\n        vT = vUv + vec2(0.0, texelSize.y);\n        vB = vUv - vec2(0.0, texelSize.y);\n        gl_Position = vec4(aPosition, 0.0, 1.0);\n    }\n"),
        y = T(v.VERTEX_SHADER, "\n    precision highp float;\n\n    attribute vec2 aPosition;\n    varying vec2 vUv;\n    varying vec2 vL;\n    varying vec2 vR;\n    uniform vec2 texelSize;\n\n    void main () {\n        vUv = aPosition * 0.5 + 0.5;\n        float offset = 1.33333333;\n        vL = vUv - texelSize * offset;\n        vR = vUv + texelSize * offset;\n        gl_Position = vec4(aPosition, 0.0, 1.0);\n    }\n"),
        U = T(v.FRAGMENT_SHADER, "\n    precision mediump float;\n    precision mediump sampler2D;\n\n    varying vec2 vUv;\n    varying vec2 vL;\n    varying vec2 vR;\n    uniform sampler2D uTexture;\n\n    void main () {\n        vec4 sum = texture2D(uTexture, vUv) * 0.29411764;\n        sum += texture2D(uTexture, vL) * 0.35294117;\n        sum += texture2D(uTexture, vR) * 0.35294117;\n        gl_FragColor = sum;\n    }\n"),
        L = T(v.FRAGMENT_SHADER, "\n    precision mediump float;\n    precision mediump sampler2D;\n\n    varying highp vec2 vUv;\n    uniform sampler2D uTexture;\n\n    void main () {\n        gl_FragColor = texture2D(uTexture, vUv);\n    }\n"),
        w = T(v.FRAGMENT_SHADER, "\n    precision mediump float;\n    precision mediump sampler2D;\n\n    varying highp vec2 vUv;\n    uniform sampler2D uTexture;\n    uniform float value;\n\n    void main () {\n        gl_FragColor = value * texture2D(uTexture, vUv);\n    }\n"),
        b = T(v.FRAGMENT_SHADER, "\n    precision mediump float;\n\n    uniform vec4 color;\n\n    void main () {\n        gl_FragColor = color;\n    }\n"),
        F = T(v.FRAGMENT_SHADER, "\n    precision highp float;\n    precision highp sampler2D;\n\n    varying vec2 vUv;\n    uniform sampler2D uTexture;\n    uniform float aspectRatio;\n\n    #define SCALE 25.0\n\n    void main () {\n        vec2 uv = floor(vUv * SCALE * vec2(aspectRatio, 1.0));\n        float v = mod(uv.x + uv.y, 2.0);\n        v = v * 0.1 + 0.8;\n        gl_FragColor = vec4(vec3(v), 1.0);\n    }\n"),
        O = T(v.FRAGMENT_SHADER, "\n    precision mediump float;\n    precision mediump sampler2D;\n\n    varying vec2 vUv;\n    uniform sampler2D uTexture;\n    uniform vec3 curve;\n    uniform float threshold;\n\n    void main () {\n        vec3 c = texture2D(uTexture, vUv).rgb;\n        float br = max(c.r, max(c.g, c.b));\n        float rq = clamp(br - curve.x, 0.0, curve.y);\n        rq = curve.z * rq * rq;\n        c *= max(rq, br - threshold) / max(br, 0.0001);\n        gl_FragColor = vec4(c, 0.0);\n    }\n"),
        N = T(v.FRAGMENT_SHADER, "\n    precision mediump float;\n    precision mediump sampler2D;\n\n    varying vec2 vL;\n    varying vec2 vR;\n    varying vec2 vT;\n    varying vec2 vB;\n    uniform sampler2D uTexture;\n\n    void main () {\n        vec4 sum = vec4(0.0);\n        sum += texture2D(uTexture, vL);\n        sum += texture2D(uTexture, vR);\n        sum += texture2D(uTexture, vT);\n        sum += texture2D(uTexture, vB);\n        sum *= 0.25;\n        gl_FragColor = sum;\n    }\n"),
        B = T(v.FRAGMENT_SHADER, "\n    precision mediump float;\n    precision mediump sampler2D;\n\n    varying vec2 vL;\n    varying vec2 vR;\n    varying vec2 vT;\n    varying vec2 vB;\n    uniform sampler2D uTexture;\n    uniform float intensity;\n\n    void main () {\n        vec4 sum = vec4(0.0);\n        sum += texture2D(uTexture, vL);\n        sum += texture2D(uTexture, vR);\n        sum += texture2D(uTexture, vT);\n        sum += texture2D(uTexture, vB);\n        sum *= 0.25;\n        gl_FragColor = sum * intensity;\n    }\n"),
        I = T(v.FRAGMENT_SHADER, "\n    precision highp float;\n    precision highp sampler2D;\n\n    varying vec2 vUv;\n    uniform sampler2D uTexture;\n\n    void main () {\n        vec4 c = texture2D(uTexture, vUv);\n        float br = max(c.r, max(c.g, c.b));\n        c.a = 1.0 - min(max(br * 20.0, 0.0), 0.8);\n        gl_FragColor = c;\n    }\n"),
        P = T(v.FRAGMENT_SHADER, "\n    precision highp float;\n    precision highp sampler2D;\n\n    varying vec2 vUv;\n    uniform sampler2D uTexture;\n    uniform float weight;\n\n    #define ITERATIONS 16\n\n    void main () {\n        float Density = 0.3;\n        float Decay = 0.95;\n        float Exposure = 0.7;\n\n        vec2 coord = vUv;\n        vec2 dir = vUv - 0.5;\n\n        dir *= 1.0 / float(ITERATIONS) * Density;\n        float illuminationDecay = 1.0;\n\n        float color = texture2D(uTexture, vUv).a;\n\n        for (int i = 0; i < ITERATIONS; i++)\n        {\n            coord -= dir;\n            float col = texture2D(uTexture, coord).a;\n            color += col * illuminationDecay * weight;\n            illuminationDecay *= Decay;\n        }\n\n        gl_FragColor = vec4(color * Exposure, 0.0, 0.0, 1.0);\n    }\n"),
        M = T(v.FRAGMENT_SHADER, "\n    precision highp float;\n    precision highp sampler2D;\n\n    varying vec2 vUv;\n    uniform sampler2D uTarget;\n    uniform float aspectRatio;\n    uniform vec3 color;\n    uniform vec2 point;\n    uniform float radius;\n\n    void main () {\n        vec2 p = vUv - point.xy;\n        p.x *= aspectRatio;\n        vec3 splat = exp(-dot(p, p) / radius) * color;\n        vec3 base = texture2D(uTarget, vUv).xyz;\n        gl_FragColor = vec4(base + splat, 1.0);\n    }\n"),
        X = T(v.FRAGMENT_SHADER, "\n    precision highp float;\n    precision highp sampler2D;\n\n    varying vec2 vUv;\n    uniform sampler2D uVelocity;\n    uniform sampler2D uSource;\n    uniform vec2 texelSize;\n    uniform vec2 dyeTexelSize;\n    uniform float dt;\n    uniform float dissipation;\n\n    vec4 bilerp (sampler2D sam, vec2 uv, vec2 tsize) {\n        vec2 st = uv / tsize - 0.5;\n\n        vec2 iuv = floor(st);\n        vec2 fuv = fract(st);\n\n        vec4 a = texture2D(sam, (iuv + vec2(0.5, 0.5)) * tsize);\n        vec4 b = texture2D(sam, (iuv + vec2(1.5, 0.5)) * tsize);\n        vec4 c = texture2D(sam, (iuv + vec2(0.5, 1.5)) * tsize);\n        vec4 d = texture2D(sam, (iuv + vec2(1.5, 1.5)) * tsize);\n\n        return mix(mix(a, b, fuv.x), mix(c, d, fuv.x), fuv.y);\n    }\n\n    void main () {\n    #ifdef MANUAL_FILTERING\n        vec2 coord = vUv - dt * bilerp(uVelocity, vUv, texelSize).xy * texelSize;\n        vec4 result = bilerp(uSource, coord, dyeTexelSize);\n    #else\n        vec2 coord = vUv - dt * texture2D(uVelocity, vUv).xy * texelSize;\n        vec4 result = texture2D(uSource, coord);\n    #endif\n        float decay = 1.0 + dissipation * dt;\n        gl_FragColor = result / decay;\n    }", f.supportLinearFiltering ? null : ["MANUAL_FILTERING"]),
        C = T(v.FRAGMENT_SHADER, "\n    precision mediump float;\n    precision mediump sampler2D;\n\n    varying highp vec2 vUv;\n    varying highp vec2 vL;\n    varying highp vec2 vR;\n    varying highp vec2 vT;\n    varying highp vec2 vB;\n    uniform sampler2D uVelocity;\n\n    void main () {\n        float L = texture2D(uVelocity, vL).x;\n        float R = texture2D(uVelocity, vR).x;\n        float T = texture2D(uVelocity, vT).y;\n        float B = texture2D(uVelocity, vB).y;\n\n        vec2 C = texture2D(uVelocity, vUv).xy;\n        if (vL.x < 0.0) { L = -C.x; }\n        if (vR.x > 1.0) { R = -C.x; }\n        if (vT.y > 1.0) { T = -C.y; }\n        if (vB.y < 0.0) { B = -C.y; }\n\n        float div = 0.5 * (R - L + T - B);\n        gl_FragColor = vec4(div, 0.0, 0.0, 1.0);\n    }\n"),
        z = T(v.FRAGMENT_SHADER, "\n    precision mediump float;\n    precision mediump sampler2D;\n\n    varying highp vec2 vUv;\n    varying highp vec2 vL;\n    varying highp vec2 vR;\n    varying highp vec2 vT;\n    varying highp vec2 vB;\n    uniform sampler2D uVelocity;\n\n    void main () {\n        float L = texture2D(uVelocity, vL).y;\n        float R = texture2D(uVelocity, vR).y;\n        float T = texture2D(uVelocity, vT).x;\n        float B = texture2D(uVelocity, vB).x;\n        float vorticity = R - L - T + B;\n        gl_FragColor = vec4(0.5 * vorticity, 0.0, 0.0, 1.0);\n    }\n"),
        G = T(v.FRAGMENT_SHADER, "\n    precision highp float;\n    precision highp sampler2D;\n\n    varying vec2 vUv;\n    varying vec2 vL;\n    varying vec2 vR;\n    varying vec2 vT;\n    varying vec2 vB;\n    uniform sampler2D uVelocity;\n    uniform sampler2D uCurl;\n    uniform float curl;\n    uniform float dt;\n\n    void main () {\n        float L = texture2D(uCurl, vL).x;\n        float R = texture2D(uCurl, vR).x;\n        float T = texture2D(uCurl, vT).x;\n        float B = texture2D(uCurl, vB).x;\n        float C = texture2D(uCurl, vUv).x;\n\n        vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));\n        force /= length(force) + 0.0001;\n        force *= curl * C;\n        force.y *= -1.0;\n\n        vec2 vel = texture2D(uVelocity, vUv).xy;\n        gl_FragColor = vec4(vel + force * dt, 0.0, 1.0);\n    }\n"),
        Y = T(v.FRAGMENT_SHADER, "\n    precision mediump float;\n    precision mediump sampler2D;\n\n    varying highp vec2 vUv;\n    varying highp vec2 vL;\n    varying highp vec2 vR;\n    varying highp vec2 vT;\n    varying highp vec2 vB;\n    uniform sampler2D uPressure;\n    uniform sampler2D uDivergence;\n\n    void main () {\n        float L = texture2D(uPressure, vL).x;\n        float R = texture2D(uPressure, vR).x;\n        float T = texture2D(uPressure, vT).x;\n        float B = texture2D(uPressure, vB).x;\n        float C = texture2D(uPressure, vUv).x;\n        float divergence = texture2D(uDivergence, vUv).x;\n        float pressure = (L + R + B + T - divergence) * 0.25;\n        gl_FragColor = vec4(pressure, 0.0, 0.0, 1.0);\n    }\n"),
        H = T(v.FRAGMENT_SHADER, "\n    precision mediump float;\n    precision mediump sampler2D;\n\n    varying highp vec2 vUv;\n    varying highp vec2 vL;\n    varying highp vec2 vR;\n    varying highp vec2 vT;\n    varying highp vec2 vB;\n    uniform sampler2D uPressure;\n    uniform sampler2D uVelocity;\n\n    void main () {\n        float L = texture2D(uPressure, vL).x;\n        float R = texture2D(uPressure, vR).x;\n        float T = texture2D(uPressure, vT).x;\n        float B = texture2D(uPressure, vB).x;\n        vec2 velocity = texture2D(uVelocity, vUv).xy;\n        velocity.xy -= vec2(R - L, T - B);\n        gl_FragColor = vec4(velocity, 0.0, 1.0);\n    }\n"),
        V = (v.bindBuffer(v.ARRAY_BUFFER, v.createBuffer()), v.bufferData(v.ARRAY_BUFFER, new Float32Array([-1, -1, -1, 1, 1, 1, 1, -1]), v.STATIC_DRAW), v.bindBuffer(v.ELEMENT_ARRAY_BUFFER, v.createBuffer()), v.bufferData(v.ELEMENT_ARRAY_BUFFER, new Uint16Array([0, 1, 2, 0, 2, 3]), v.STATIC_DRAW), v.vertexAttribPointer(0, 2, v.FLOAT, !1, 0, 0), v.enableVertexAttribArray(0), function (e) {
            v.bindFramebuffer(v.FRAMEBUFFER, e), v.drawElements(v.TRIANGLES, 6, v.UNSIGNED_SHORT, 0)
        }), W = [], k = function (e) {
            var n = v.createTexture();
            v.bindTexture(v.TEXTURE_2D, n), v.texParameteri(v.TEXTURE_2D, v.TEXTURE_MIN_FILTER, v.LINEAR), v.texParameteri(v.TEXTURE_2D, v.TEXTURE_MAG_FILTER, v.LINEAR), v.texParameteri(v.TEXTURE_2D, v.TEXTURE_WRAP_S, v.REPEAT), v.texParameteri(v.TEXTURE_2D, v.TEXTURE_WRAP_T, v.REPEAT), v.texImage2D(v.TEXTURE_2D, 0, v.RGB, 1, 1, 0, v.RGB, v.UNSIGNED_BYTE, new Uint8Array([255, 255, 255]));
            var r = {
                texture: n, width: 1, height: 1, attach: function (e) {
                    return v.activeTexture(v.TEXTURE0 + e), v.bindTexture(v.TEXTURE_2D, n), e
                }
            }, t = new Image;
            return t.onload = function () {
                r.width = t.width, r.height = t.height, v.bindTexture(v.TEXTURE_2D, n), v.texImage2D(v.TEXTURE_2D, 0, v.RGB, v.RGB, v.UNSIGNED_BYTE, t)
            }, t.src = e, r
        }, q = new s(y, U), K = new s(_, L), j = new s(_, w), J = new s(_, b), Q = new s(_, F),
        Z = new s(_, O), $ = new s(_, N), ee = new s(_, B), ne = new s(_, I), re = new s(_, P), te = new s(_, M),
        ie = new s(_, X), oe = new s(_, C), ae = new s(_, z), ue = new s(_, G), ve = new s(_, Y), fe = new s(_, H),
        ce = new m(_, "\n    precision highp float;\n    precision highp sampler2D;\n\n    varying vec2 vUv;\n    varying vec2 vL;\n    varying vec2 vR;\n    varying vec2 vT;\n    varying vec2 vB;\n    uniform sampler2D uTexture;\n    uniform sampler2D uBloom;\n    uniform sampler2D uSunrays;\n    uniform sampler2D uDithering;\n    uniform vec2 ditherScale;\n    uniform vec2 texelSize;\n\n    vec3 linearToGamma (vec3 color) {\n        color = max(color, vec3(0));\n        return max(1.055 * pow(color, vec3(0.416666667)) - 0.055, vec3(0));\n    }\n\n    void main () {\n        vec3 c = texture2D(uTexture, vUv).rgb;\n\n    #ifdef SHADING\n        vec3 lc = texture2D(uTexture, vL).rgb;\n        vec3 rc = texture2D(uTexture, vR).rgb;\n        vec3 tc = texture2D(uTexture, vT).rgb;\n        vec3 bc = texture2D(uTexture, vB).rgb;\n\n        float dx = length(rc) - length(lc);\n        float dy = length(tc) - length(bc);\n\n        vec3 n = normalize(vec3(dx, dy, length(texelSize)));\n        vec3 l = vec3(0.0, 0.0, 1.0);\n\n        float diffuse = clamp(dot(n, l) + 0.7, 0.7, 1.0);\n        c *= diffuse;\n    #endif\n\n    #ifdef BLOOM\n        vec3 bloom = texture2D(uBloom, vUv).rgb;\n    #endif\n\n    #ifdef SUNRAYS\n        float sunrays = texture2D(uSunrays, vUv).r;\n        c *= sunrays;\n    #ifdef BLOOM\n        bloom *= sunrays;\n    #endif\n    #endif\n\n    #ifdef BLOOM\n        float noise = texture2D(uDithering, vUv * ditherScale).r;\n        noise = noise * 2.0 - 1.0;\n        bloom += noise / 255.0;\n        bloom = linearToGamma(bloom);\n        c += bloom;\n    #endif\n\n        float a = max(c.r, max(c.g, c.b));\n        gl_FragColor = vec4(c, a);\n    }\n");

    function le() {
        var e = Ue(t.SIM_RESOLUTION), n = Ue(t.DYE_RESOLUTION), r = f.halfFloatTexType, i = f.formatRGBA,
            o = f.formatRG, a = f.formatR, u = f.supportLinearFiltering ? v.LINEAR : v.NEAREST;
        g = null == g ? se(n.width, n.height, i.internalFormat, i.format, r, u) : he(g, n.width, n.height, i.internalFormat, i.format, r, u), x = null == x ? se(e.width, e.height, o.internalFormat, o.format, r, u) : he(x, e.width, e.height, o.internalFormat, o.format, r, u), E = me(e.width, e.height, a.internalFormat, a.format, r, v.NEAREST), R = me(e.width, e.height, a.internalFormat, a.format, r, v.NEAREST), p = se(e.width, e.height, a.internalFormat, a.format, r, v.NEAREST), function () {
            var e = Ue(t.BLOOM_RESOLUTION), n = f.halfFloatTexType, r = f.formatRGBA,
                i = f.supportLinearFiltering ? v.LINEAR : v.NEAREST;
            S = me(e.width, e.height, r.internalFormat, r.format, n, i), W.length = 0;
            for (var o = 0; o < t.BLOOM_ITERATIONS; o++) {
                var a = e.width >> o + 1, u = e.height >> o + 1;
                if (a < 2 || u < 2) break;
                var c = me(a, u, r.internalFormat, r.format, n, i);
                W.push(c)
            }
        }(), function () {
            var e = Ue(t.SUNRAYS_RESOLUTION), n = f.halfFloatTexType, r = f.formatR,
                i = f.supportLinearFiltering ? v.LINEAR : v.NEAREST;
            D = me(e.width, e.height, r.internalFormat, r.format, n, i), A = me(e.width, e.height, r.internalFormat, r.format, n, i)
        }()
    }

    function me(e, n, r, t, i, o) {
        v.activeTexture(v.TEXTURE0);
        var a = v.createTexture();
        v.bindTexture(v.TEXTURE_2D, a), v.texParameteri(v.TEXTURE_2D, v.TEXTURE_MIN_FILTER, o), v.texParameteri(v.TEXTURE_2D, v.TEXTURE_MAG_FILTER, o), v.texParameteri(v.TEXTURE_2D, v.TEXTURE_WRAP_S, v.CLAMP_TO_EDGE), v.texParameteri(v.TEXTURE_2D, v.TEXTURE_WRAP_T, v.CLAMP_TO_EDGE), v.texImage2D(v.TEXTURE_2D, 0, r, e, n, 0, t, i, null);
        var u = v.createFramebuffer();
        return v.bindFramebuffer(v.FRAMEBUFFER, u), v.framebufferTexture2D(v.FRAMEBUFFER, v.COLOR_ATTACHMENT0, v.TEXTURE_2D, a, 0), v.viewport(0, 0, e, n), v.clear(v.COLOR_BUFFER_BIT), {
            texture: a,
            fbo: u,
            width: e,
            height: n,
            texelSizeX: 1 / e,
            texelSizeY: 1 / n,
            attach: function (e) {
                return v.activeTexture(v.TEXTURE0 + e), v.bindTexture(v.TEXTURE_2D, a), e
            }
        }
    }

    function se(e, n, r, t, i, o) {
        var a = me(e, n, r, t, i, o), u = me(e, n, r, t, i, o);
        return {
            width: e, height: n, texelSizeX: a.texelSizeX, texelSizeY: a.texelSizeY, get read() {
                return a
            }, set read(e) {
                a = e
            }, get write() {
                return u
            }, set write(e) {
                u = e
            }, swap: function () {
                var e = a;
                a = u, u = e
            }
        }
    }

    function he(e, n, r, t, i, o, a) {
        return e.width == n && e.height == r || (e.read = function (e, n, r, t, i, o, a) {
            var u = me(n, r, t, i, o, a);
            return K.bind(), v.uniform1i(K.uniforms.uTexture, e.attach(0)), V(u.fbo), u
        }(e.read, n, r, t, i, o, a), e.write = me(n, r, t, i, o, a), e.width = n, e.height = r, e.texelSizeX = 1 / n, e.texelSizeY = 1 / r), e
    }

    function de() {
        var e = [];
        t.SHADING && e.push("SHADING"), t.BLOOM && e.push("BLOOM"), t.SUNRAYS && e.push("SUNRAYS"), ce.setKeywords(e)
    }

    de(), le();
    var Te = Date.now(), ge = 0;

    function xe() {
        var e = Le(r.clientWidth), n = Le(r.clientHeight);
        return (r.width != e || r.height != n) && (r.width = e, r.height = n, !0)
    }

    function Ee(e) {
        var n, i, o;
        t.BLOOM && function (e, n) {
            if (!(W.length < 2)) {
                var r = n;
                v.disable(v.BLEND), Z.bind();
                var i = t.BLOOM_THRESHOLD * t.BLOOM_SOFT_KNEE + 1e-4, o = t.BLOOM_THRESHOLD - i, a = 2 * i, u = .25 / i;
                v.uniform3f(Z.uniforms.curve, o, a, u), v.uniform1f(Z.uniforms.threshold, t.BLOOM_THRESHOLD), v.uniform1i(Z.uniforms.uTexture, e.attach(0)), v.viewport(0, 0, r.width, r.height), V(r.fbo), $.bind();
                for (var f = 0; f < W.length; f++) {
                    var c = W[f];
                    v.uniform2f($.uniforms.texelSize, r.texelSizeX, r.texelSizeY), v.uniform1i($.uniforms.uTexture, r.attach(0)), v.viewport(0, 0, c.width, c.height), V(c.fbo), r = c
                }
                v.blendFunc(v.ONE, v.ONE), v.enable(v.BLEND);
                for (var l = W.length - 2; l >= 0; l--) {
                    var m = W[l];
                    v.uniform2f($.uniforms.texelSize, r.texelSizeX, r.texelSizeY), v.uniform1i($.uniforms.uTexture, r.attach(0)), v.viewport(0, 0, m.width, m.height), V(m.fbo), r = m
                }
                v.disable(v.BLEND), ee.bind(), v.uniform2f(ee.uniforms.texelSize, r.texelSizeX, r.texelSizeY), v.uniform1i(ee.uniforms.uTexture, r.attach(0)), v.uniform1f(ee.uniforms.intensity, t.BLOOM_INTENSITY), v.viewport(0, 0, n.width, n.height), V(n.fbo)
            }
        }(g.read, S), t.SUNRAYS && (n = g.read, i = g.write, o = D, v.disable(v.BLEND), ne.bind(), v.uniform1i(ne.uniforms.uTexture, n.attach(0)), v.viewport(0, 0, i.width, i.height), V(i.fbo), re.bind(), v.uniform1f(re.uniforms.weight, t.SUNRAYS_WEIGHT), v.uniform1i(re.uniforms.uTexture, i.attach(0)), v.viewport(0, 0, o.width, o.height), V(o.fbo), function (e, n, r) {
            q.bind();
            for (var t = 0; t < r; t++) v.uniform2f(q.uniforms.texelSize, e.texelSizeX, 0), v.uniform1i(q.uniforms.uTexture, e.attach(0)), V(n.fbo), v.uniform2f(q.uniforms.texelSize, 0, e.texelSizeY), v.uniform1i(q.uniforms.uTexture, n.attach(0)), V(e.fbo)
        }(D, A, 1)), null != e && t.TRANSPARENT ? v.disable(v.BLEND) : (v.blendFunc(v.ONE, v.ONE_MINUS_SRC_ALPHA), v.enable(v.BLEND));
        var a = null == e ? v.drawingBufferWidth : e.width, u = null == e ? v.drawingBufferHeight : e.height;
        v.viewport(0, 0, a, u);
        var f, c = null == e ? null : e.fbo;
        t.TRANSPARENT || function (e, n) {
            J.bind(), v.uniform4f(J.uniforms.color, n.r, n.g, n.b, 1), V(e)
        }(c, {r: (f = t.BACK_COLOR).r / 255, g: f.g / 255, b: f.b / 255}), null == e && t.TRANSPARENT && function (e) {
            Q.bind(), v.uniform1f(Q.uniforms.aspectRatio, r.width / r.height), V(e)
        }(c), function (e, n, r) {
            if (ce.bind(), t.SHADING && v.uniform2f(ce.uniforms.texelSize, 1 / n, 1 / r), v.uniform1i(ce.uniforms.uTexture, g.read.attach(0)), t.BLOOM) {
                v.uniform1i(ce.uniforms.uBloom, S.attach(1)), v.uniform1i(ce.uniforms.uDithering, k.attach(2));
                var i = function (e, n, r) {
                    return {x: n / e.width, y: r / e.height}
                }(k, n, r);
                v.uniform2f(ce.uniforms.ditherScale, i.x, i.y)
            }
            t.SUNRAYS && v.uniform1i(ce.uniforms.uSunrays, D.attach(3)), V(e)
        }(c, a, u)
    }

    function Re(e, n, i, o, a) {
        var u, f;
        v.viewport(0, 0, x.width, x.height), te.bind(), v.uniform1i(te.uniforms.uTarget, x.read.attach(0)), v.uniform1f(te.uniforms.aspectRatio, r.width / r.height), v.uniform2f(te.uniforms.point, e, n), v.uniform3f(te.uniforms.color, i, o, 0), v.uniform1f(te.uniforms.radius, (u = t.SPLAT_RADIUS / 100, (f = r.width / r.height) > 1 && (u *= f), u)), V(x.write.fbo), x.swap(), v.viewport(0, 0, g.width, g.height), v.uniform1i(te.uniforms.uTarget, g.read.attach(0)), v.uniform3f(te.uniforms.color, a.r, a.g, a.b), V(g.write.fbo), g.swap()
    }

    !function e() {
        var n = function () {
            var e = Date.now(), n = (e - Te) / 1e3;
            return n = Math.min(n, .016666), Te = e, n
        }();
        xe() && le(), function (e) {
            if (!t.COLORFUL) return !1;
            var n, r, i;
            (ge += e * t.COLOR_UPDATE_SPEED) >= 0 && (n = ge, ge = 0 == (i = 1 - (r = 0)) ? r : (n - r) % i + r, o.forEach((function (e) {
                e.color = {r: .6, g: 161 / 255, b: 1}
            })))
        }(n), a.length > 0 && function (e) {
            for (var n = 0; n < e; n++) {
                var r = ye();
                r.r *= 10, r.g *= 10, r.b *= 10, Re(Math.random(), Math.random(), 1e3 * (Math.random() - .5), 1e3 * (Math.random() - .5), r)
            }
        }(a.pop()), o.forEach((function (e) {
            var n, r, i;
            e.moved && (e.moved = !1, r = (n = e).deltaX * t.SPLAT_FORCE, i = n.deltaY * t.SPLAT_FORCE, Re(n.texcoordX, n.texcoordY, r, i, n.color))
        })), t.PAUSED || function (e) {
            v.disable(v.BLEND), v.viewport(0, 0, x.width, x.height), ae.bind(), v.uniform2f(ae.uniforms.texelSize, x.texelSizeX, x.texelSizeY), v.uniform1i(ae.uniforms.uVelocity, x.read.attach(0)), V(R.fbo), ue.bind(), v.uniform2f(ue.uniforms.texelSize, x.texelSizeX, x.texelSizeY), v.uniform1i(ue.uniforms.uVelocity, x.read.attach(0)), v.uniform1i(ue.uniforms.uCurl, R.attach(1)), v.uniform1f(ue.uniforms.curl, t.CURL), v.uniform1f(ue.uniforms.dt, e), V(x.write.fbo), x.swap(), oe.bind(), v.uniform2f(oe.uniforms.texelSize, x.texelSizeX, x.texelSizeY), v.uniform1i(oe.uniforms.uVelocity, x.read.attach(0)), V(E.fbo), j.bind(), v.uniform1i(j.uniforms.uTexture, p.read.attach(0)), v.uniform1f(j.uniforms.value, t.PRESSURE), V(p.write.fbo), p.swap(), ve.bind(), v.uniform2f(ve.uniforms.texelSize, x.texelSizeX, x.texelSizeY), v.uniform1i(ve.uniforms.uDivergence, E.attach(0));
            for (var n = 0; n < t.PRESSURE_ITERATIONS; n++) v.uniform1i(ve.uniforms.uPressure, p.read.attach(1)), V(p.write.fbo), p.swap();
            fe.bind(), v.uniform2f(fe.uniforms.texelSize, x.texelSizeX, x.texelSizeY), v.uniform1i(fe.uniforms.uPressure, p.read.attach(0)), v.uniform1i(fe.uniforms.uVelocity, x.read.attach(1)), V(x.write.fbo), x.swap(), ie.bind(), v.uniform2f(ie.uniforms.texelSize, x.texelSizeX, x.texelSizeY), f.supportLinearFiltering || v.uniform2f(ie.uniforms.dyeTexelSize, x.texelSizeX, x.texelSizeY);
            var r = x.read.attach(0);
            v.uniform1i(ie.uniforms.uVelocity, r), v.uniform1i(ie.uniforms.uSource, r), v.uniform1f(ie.uniforms.dt, e), v.uniform1f(ie.uniforms.dissipation, t.VELOCITY_DISSIPATION), V(x.write.fbo), x.swap(), v.viewport(0, 0, g.width, g.height), f.supportLinearFiltering || v.uniform2f(ie.uniforms.dyeTexelSize, g.texelSizeX, g.texelSizeY), v.uniform1i(ie.uniforms.uVelocity, x.read.attach(0)), v.uniform1i(ie.uniforms.uSource, g.read.attach(1)), v.uniform1f(ie.uniforms.dissipation, t.DENSITY_DISSIPATION), V(g.write.fbo), g.swap()
        }(n), Ee(null), requestAnimationFrame(e)
    }();
    var pe = {x: 0, y: 0}, Se = {x: 0, y: 0};

    function De(e, n, t, i) {
        e.id = n, e.down = !0, e.moved = !1, e.texcoordX = t / r.width, e.texcoordY = 1 - i / r.height, e.prevTexcoordX = e.texcoordX, e.prevTexcoordY = e.texcoordY, e.deltaX = 0, e.deltaY = 0, e.color = ye()
    }

    function Ae(e, n, t) {
        var i, o;
        e.prevTexcoordX = e.texcoordX, e.prevTexcoordY = e.texcoordY, e.texcoordX = n / r.width, e.texcoordY = 1 - t / r.height, e.deltaX = (i = e.texcoordX - e.prevTexcoordX, (o = r.width / r.height) < 1 && (i *= o), i), e.deltaY = function (e) {
            var n = r.width / r.height;
            return n > 1 && (e /= n), e
        }(e.texcoordY - e.prevTexcoordY), e.moved = Math.abs(e.deltaX) > 0 || Math.abs(e.deltaY) > 0
    }

    function _e(e) {
        e.down = !1
    }

    function ye() {
        var e = function (e, n, r) {
            var t, i, o, a, u, v, f, c;
            switch (a = Math.floor(6 * e), v = r * (1 - n), f = r * (1 - (u = 6 * e - a) * n), c = r * (1 - (1 - u) * n), a % 6) {
                case 0:
                    t = r, i = c, o = v;
                    break;
                case 1:
                    t = f, i = r, o = v;
                    break;
                case 2:
                    t = v, i = r, o = c;
                    break;
                case 3:
                    t = v, i = f, o = r;
                    break;
                case 4:
                    t = c, i = v, o = r;
                    break;
                case 5:
                    t = r, i = v, o = f
            }
            return {r: t, g: i, b: o}
        }(Math.random(), 1, 1);
        return e.r = 152 / 255 / 4, e.g = 161 / 255 / 4, e.b = 252 / 255 / 4, e
    }

    function Ue(e) {
        var n = v.drawingBufferWidth / v.drawingBufferHeight;
        n < 1 && (n = 1 / n);
        var r = Math.round(e), t = Math.round(e * n);
        return v.drawingBufferWidth > v.drawingBufferHeight ? {width: t, height: r} : {width: r, height: t}
    }

    function Le(e) {
        var n = window.devicePixelRatio || 1;
        return Math.floor(e * n)
    }

    function we(e) {
        if (0 == e.length) return 0;
        for (var n = 0, r = 0; r < e.length; r++) n = (n << 5) - n + e.charCodeAt(r), n |= 0;
        return n
    }

    window.innerWidth > 1e3 && function e() {
        if (Se.x === pe.x && Se.y === pe.y) _e(o[0]); else {
            var n = Le(Se.x), r = Le(Se.y), t = o.find((function (e) {
                return -1 == e.id
            }));
            if (null == t && (t = new i), t.down) return;
            De(t, -1, n, r)
        }
        requestAnimationFrame(e)
    }(), document.addEventListener("mousemove", (function (e) {
        var n = o[0], r = pe.x = e.clientX, t = pe.y = e.clientY;
        n.down && Ae(n, r, t)
    })), document.addEventListener("touchstart", (function (e) {
        e.preventDefault();
        for (var n = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0, r = e.targetTouches; r.length >= o.length;) o.push(new i);
        for (var t = 0; t < r.length; t++) {
            var a = Le(r[t].pageX), u = Le(r[t].pageY - n);
            De(o[t + 1], r[t].identifier, a, u)
        }
    })), document.addEventListener("touchmove", (function (e) {
        e.preventDefault();
        for (var n = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0, r = e.targetTouches, t = 0; t < r.length; t++) {
            var i = o[t + 1];
            i.down && Ae(i, Le(r[t].pageX), Le(r[t].pageY - n))
        }
    }), !1), document.addEventListener("touchend", (function (e) {
        for (var n = e.changedTouches, r = function (e) {
            var r = o.find((function (r) {
                return r.id == n[e].identifier
            }));
            null != r && _e(r)
        }, t = 0; t < n.length; t++) r(t)
    })), window.addEventListener("keydown", (function (e) {
        "KeyP" === e.code && (t.PAUSED = !t.PAUSED), " " === e.key && a.push(parseInt(20 * Math.random()) + 5)
    }))
}));
