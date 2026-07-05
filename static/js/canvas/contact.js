import * as THREE from 'three';
import { OrbitControls } from "three/addons/OrbitControls.js";

let waveMeshArr = [];
const cities = [

    {
        lnglat: [120.21,33],
        color: '#ff0000',
        text: '江苏',
    },
    {
        lnglat: [121.30,31.14],
        color: '#ff0000',
        text: '上海',
    },
    {
        lnglat: [119.30,30.34],
        color: '#ff0000',
        text: '杭州',
    },
    {
        lnglat: [113.30,31.34],
        color: '#ff0000',
        text: '地名1',
    },
    {
        lnglat: [113,29.34],
        color: '#ff0000',
        text: '地名2',
    },
    {
        lnglat: [115,29.34],
        color: '#ff0000',
        text: '地名3',
    },
    {
        lnglat: [110,29.6],
        color: '#ff0000',
        text: '地名4',
    },
    {
        lnglat: [108,28.34],
        color: '#ff0000',
        text: '地名5',
    },
    {
        lnglat: [113,23.50],
        color: '#ff0000',
        text: '地名5',
    },

];
var clock = new THREE.Clock();
const scene = new THREE.Scene();
scene.background = null;
var canvas = document.querySelector('#earth');

var w = canvas.clientWidth;
const camera = new THREE.OrthographicCamera(-17, 17, 17, -17, 1, 1e3);
const renderer = new THREE.WebGLRenderer({antialias: true, alpha: true, precision: "highp"});
renderer.setSize(w, w);
renderer.outputEncoding = THREE.SRGBColorSpace
renderer.shadowMap.enabled = false;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.setClearColor(16777215, 0);
renderer.domElement.focus = false
canvas.appendChild(renderer.domElement);

const groupDots = new THREE.Group();
const groupLines = new THREE.Group();
const aGroup = new THREE.Group();

const loader = new THREE.TextureLoader();
const map_texture = loader.load("static/images/map1.jpg");
map_texture.anisotropy = 8
map_texture.wrapS = map_texture.wrapT = THREE.ClampToEdgeWrapping
map_texture.minFilter = THREE.LinearMipMapLinearFilter
map_texture.magFilter = THREE.LinearFilter;

const geometry = new THREE.SphereGeometry(15, 128, 128);

const material = new THREE.MeshBasicMaterial({color: 16777215, map: map_texture,transparent: true});

const earth = new THREE.Mesh(geometry, material);
scene.add(earth);

// const light = new THREE.AmbientLight(0x404040, 4); // 柔和的白光
// scene.add(light);

const control = new OrbitControls(camera, renderer.domElement);
const group = new THREE.Group();
//
control.enableZoom = false;
control.enablePan = false;
control.autoRotateSpeed = 1;
control.enableDamping = true;
control.autoRotate = true;
control.addEventListener('start', function () {
    $('.about3 .wrap .r .position .point').removeClass('on');
    $('.about3 .wrap .l .content .matter .flex .list').removeClass('on');
});

camera.position.z = 90;
var pointMeshArr = [];

// 创建点位 Mesh
for (var i = 0; i < cities.length; i++) {
    let position = createPosition(cities[i].lnglat, 15);
    var cityPointMaterial = new THREE.MeshBasicMaterial({
        color: new THREE.Color(cities[i].color),
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        depthTest: true,
    });
    var cityGeometry = new THREE.PlaneGeometry(1, 0.5);
    cityGeometry.translate(0, 0.5, 0);
    var cityMesh = new THREE.Mesh(cityGeometry, cityPointMaterial);
    cityMesh.scale.set(1, 2, 1);
    cityMesh.position.copy(position);
    scene.add(cityMesh);
    pointMeshArr.push(cityMesh);
}

function createPosition(lnglat, radius) {
    let spherical = new THREE.Spherical();
    spherical.radius = radius;
    const lng = lnglat[0];
    const lat = lnglat[1];
    spherical.phi = (90 - lat) * (Math.PI / 180);
    spherical.theta = (lng + 90) * (Math.PI / 180);
    let position = new THREE.Vector3();
    position.setFromSpherical(spherical);
    return position;
}

function rotateToPoint(lnglat, index) {
    const spherical = new THREE.Spherical();
    spherical.radius = camera.position.distanceTo(scene.position);
    spherical.phi = (90 - lnglat[1]) * (Math.PI / 180);
    spherical.theta = (lnglat[0] + 90) * (Math.PI / 180);

    const targetPosition = new THREE.Vector3();
    targetPosition.setFromSpherical(spherical);

    const currentPos = new THREE.Vector3().copy(camera.position);
    const tween = new TWEEN.Tween(currentPos)
        .to(targetPosition, 1000)
        .easing(TWEEN.Easing.Quartic.InOut)
        .onComplete(function () {
            $('.about3 .wrap .r .position .point').eq(index).addClass('on')
        })
        .onUpdate(() => {
            camera.position.copy(currentPos);
            camera.lookAt(scene.position);
        })
        .start();
}

function animate(time) {
    requestAnimationFrame(animate);
    TWEEN.update(time);
    control.update();
    renderer.render(scene, camera);

    for (let i in pointMeshArr) {
        const meshPosition = pointMeshArr[i].position.clone().project(camera);
        const x = (meshPosition.x * 0.5 + 0.5) * canvas.clientWidth;
        const y = (-meshPosition.y * 0.5 + 0.5) * canvas.clientHeight;
        $('.point').eq(i)[0].style.transform = `translate(${x}px, ${y}px)`;

        const worldPosition = pointMeshArr[i].getWorldPosition(new THREE.Vector3());
        const s = worldPosition.dot(camera.getWorldDirection(new THREE.Vector3()));
        if (s >= -7) {
            gsap.to($('.point').eq(i), {opacity: 0, duration: 0.1});
            $('.point').eq(i).removeClass('point_on')
        } else {
            gsap.to($('.point').eq(i), {opacity: s > -.1 && s <= 0 ? -10 * s : 1, duration: 0.5});
            $('.point').eq(i).addClass('point_on')
        }
    }
}

animate();



var menu_isCooldown = false;

var menu_isCooldown2 = false;


rotateToPoint([100, 0], 0);
$('.point:not(.ban)').each(function (i,e) {
    $(e).click(function () {
        if (!menu_isCooldown2) {
            var index = $(this).index();
            $('.fixed').addClass('on')
            on(this)
            $('.fixed .fixed_box .fixed_box_item').removeClass('on').eq(i).addClass('on')
            $(this).addClass('on2').siblings().removeClass('on2')
            control.autoRotate = false;
            rotateToPoint(cities[index].lnglat, index);
            setTimeout(() => {
                $('.index_global .fix #earth').addClass('on2')
            }, 800);
            menu_isCooldown2 = true;
            setTimeout(() => {
                menu_isCooldown2 = false;
            }, 1000);
        }
    })
})




