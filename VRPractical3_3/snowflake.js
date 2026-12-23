class Snowflake{
  constructor(x,z){

    this.obj = document.createElement("a-sphere");

    this.obj.setAttribute("radius",0.25);
    this.obj.setAttribute("color","lightblue");
    this.obj.setAttribute("position",{x:x,y:1.6,z:z});

    this.collected = false;

    scene.append(this.obj);
  }
}