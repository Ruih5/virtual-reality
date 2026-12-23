let rnd = (l,u) => Math.random() * (u-l) + l;

let scene, camera, output;
let snowflakes = [];
let snowmen = [];
let darts = [];

let ammo = 0;
let score = 0;

window.addEventListener("DOMContentLoaded",function() {

  scene = document.querySelector("a-scene");
  camera = document.querySelector("a-camera");
  output = document.querySelector("#output");

  for(let i = 0; i < 20; i++){

    let x = rnd(-15,15);
    let z = rnd(-15,5);

    snowflakes.push(new Snowflake(x,z));

  }

  for(let i = 0; i < 5; i++){

    let x = rnd(-8,8);
    let z = rnd(-15,-5);

    snowmen.push(new Snowman(x,z));

  }

  window.onclick = ()=>{
    if(ammo > 0){
      darts.push(new Dart());
      ammo--;
    }
  }

  setTimeout(loop,100);

})

function loop(){

  for(let snowflake of snowflakes){

    if(!snowflake.collected && distance(snowflake.obj,camera) < 1.7){

      snowflake.collected = true;
      snowflake.obj.setAttribute("opacity",0);

      ammo++;

    }

  }

  for(let snowman of snowmen){
    snowman.move();
  }

  for(let dart of darts){

    dart.fly();

    for(let snowman of snowmen){

      if(!snowman.hit && distance(dart.obj,snowman.body) < 1.8){

        snowman.hit = true;

        snowman.body.setAttribute("color","lightblue");
        snowman.middle.setAttribute("color","lightblue");
        snowman.head.setAttribute("color","lightblue");

        dart.obj.setAttribute("opacity",0);

        score++;

      }

    }

  }

  output.setAttribute("value",`Score: ${score} Ammo: ${ammo}`);

  window.requestAnimationFrame(loop);

}

function distance(obj1,obj2){

  let x1 = obj1.object3D.position.x;
  let y1 = obj1.object3D.position.y;
  let z1 = obj1.object3D.position.z;

  let x2 = obj2.object3D.position.x;
  let y2 = obj2.object3D.position.y;
  let z2 = obj2.object3D.position.z;

  let d = Math.sqrt(
    Math.pow(x1-x2,2) +
    Math.pow(y1-y2,2) +
    Math.pow(z1-z2,2)
  );

  return d;
}