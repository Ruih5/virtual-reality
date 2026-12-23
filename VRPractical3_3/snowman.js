class Snowman{
  constructor(x,z){

    this.x = x;
    this.z = z;
    this.dx = 0.01;
    this.hit = false;

    this.body = document.createElement("a-sphere");
    this.body.setAttribute("radius",1.25);
    this.body.setAttribute("color","white");
    this.body.setAttribute("position",{x:this.x,y:1.25,z:this.z});

    this.middle = document.createElement("a-sphere");
    this.middle.setAttribute("radius",1.05);
    this.middle.setAttribute("color","white");
    this.middle.setAttribute("position",{x:this.x,y:3.25,z:this.z});

    this.head = document.createElement("a-sphere");
    this.head.setAttribute("radius",0.85);
    this.head.setAttribute("color","white");
    this.head.setAttribute("position",{x:this.x,y:4.9,z:this.z});

    this.eye1 = document.createElement("a-sphere");
    this.eye1.setAttribute("radius",0.15);
    this.eye1.setAttribute("color","black");
    this.eye1.setAttribute("position",{x:this.x-0.25,y:5,z:this.z+0.7});

    this.eye2 = document.createElement("a-sphere");
    this.eye2.setAttribute("radius",0.15);
    this.eye2.setAttribute("color","black");
    this.eye2.setAttribute("position",{x:this.x+0.25,y:5,z:this.z+0.7});

    this.nose = document.createElement("a-cone");
    this.nose.setAttribute("height",0.5);
    this.nose.setAttribute("radius-bottom",0.1);
    this.nose.setAttribute("radius-top",0.01);
    this.nose.setAttribute("color","tomato");
    this.nose.setAttribute("position",{x:this.x,y:4.75,z:this.z+0.9});
    this.nose.setAttribute("rotation",{x:90,y:0,z:0});

    this.arm1 = document.createElement("a-cylinder");
    this.arm1.setAttribute("height",2);
    this.arm1.setAttribute("radius",0.15);
    this.arm1.setAttribute("color","#A52A2A");
    this.arm1.setAttribute("position",{x:this.x-1.25,y:3,z:this.z});
    this.arm1.setAttribute("rotation",{x:0,y:0,z:60});

    this.arm2 = document.createElement("a-cylinder");
    this.arm2.setAttribute("height",2);
    this.arm2.setAttribute("radius",0.15);
    this.arm2.setAttribute("color","#A52A2A");
    this.arm2.setAttribute("position",{x:this.x+1.25,y:3,z:this.z});
    this.arm2.setAttribute("rotation",{x:0,y:0,z:-60});

    scene.append(this.body);
    scene.append(this.middle);
    scene.append(this.head);
    scene.append(this.eye1);
    scene.append(this.eye2);
    scene.append(this.nose);
    scene.append(this.arm1);
    scene.append(this.arm2);
  }

  move(){

    if(!this.hit){

      this.x += this.dx;

      if(this.x < -10 || this.x > 10){
        this.dx = -this.dx;
      }

      this.body.setAttribute("position",{x:this.x,y:1.25,z:this.z});
      this.middle.setAttribute("position",{x:this.x,y:3.25,z:this.z});
      this.head.setAttribute("position",{x:this.x,y:4.9,z:this.z});

      this.eye1.setAttribute("position",{x:this.x-0.25,y:5,z:this.z+0.7});
      this.eye2.setAttribute("position",{x:this.x+0.25,y:5,z:this.z+0.7});

      this.nose.setAttribute("position",{x:this.x,y:4.75,z:this.z+0.9});

      this.arm1.setAttribute("position",{x:this.x-1.25,y:3,z:this.z});
      this.arm2.setAttribute("position",{x:this.x+1.25,y:3,z:this.z});

    }

  }
}