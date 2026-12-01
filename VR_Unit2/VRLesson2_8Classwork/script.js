let target;

window.addEventListener("DOMContentLoaded",function() {
  target = document.querySelector("#target");
  target.a = 0.3;
  target.da = -0.4;

  loop();
})

function loop(){
  target.a += target.da;

  target.setAttribute("rotation",{x:0, y:target.a, z: 0});

  target.object3D.rotation.x = target.a;

  window.requestAnimationFrame( loop );
}