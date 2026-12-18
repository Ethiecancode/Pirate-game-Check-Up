const Engine = Matter.Engine;
const World= Matter.World;
const Body = Matter.Body
const Bodies = Matter.Bodies;
const Constraint = Matter.Constraint

var engine, world
var bg_img
var tower, tower_img
var ground
var canon, canonBall
var score = 0
var angle 
var balls = []
var boats = []
var boatAnimation = []
var boatSpritedata, boatSpritesheet

var brokenBoatAnimation = []
var brokenBoatSpritedata, brokenBoatSpritesheet 

function preload ()
{
    bg_img = loadImage("assets/background.gif")
    tower_img = loadImage("assets/tower.png")
    boatSpritedata = loadJSON("assets/boat/boat.json")
    boatSpritesheet = loadImage("assets/boat/boat.png")

    brokenBoatSpritedata = loadJSON ("assets/boat/brokenBoat.json")
    brokenBoatSpritesheet = loadImage("assets/boat/brokenBoat.png")
}

function setup()
{
    createCanvas(1200,600);
    engine = Engine.create();
    world = engine.world;

    angleMode(DEGREES)
    angle = 30

    var options = {
        isStatic: true
    }
    
    ground = Bodies.rectangle(0,height - 1, width * 2, 1, options)
    World.add(world, ground)

    tower = Bodies.rectangle(160, 350, 160, 310, options)
    World.add(world, tower)

    canon = new Canon(180, 110, 130, 100, angle)

    var boatFrames = boatSpritedata.frames

    for (var i = 0; i < boatFrames.length; i++)
    {
        var pos = boatFrames [i].position
        var img = boatSpritesheet.get(pos.x, pos.y, pos.w, pos.h)
        boatAnimation.push(img)
    }

    var brokenBoatFrames = brokenBoatSpritedata.frames

    for (var i = 0; i < brokenBoatFrames.length; i++)
    {
        var pos = brokenBoatFrames[i].position
        var img = brokenBoatSpritesheet.get(pos.x, pos.y, pos.w, pos.h)
        brokenBoatAnimation.push(img)
    }
}

function draw()
{
    image(bg_img, 0,0,width,height)
    Engine.update(engine);
   
    rect(ground.position.x, ground.position.y, width * 2, 1)

    push()
    imageMode(CENTER)
    image(tower_img, tower.position.x, tower.position.y, 160, 310)
    pop()

    canon.display()

    showBoats()

    for (var i = 0; i < balls.length; i++)
    {
        showCanonBalls (balls[i], i)
        collisionWithBoat(i)
    }
}
function keyPressed ()
{
    if (keyCode === DOWN_ARROW)
    {
         canonBall = new CanonBall(canon.x, canon.y)
         canonBall.trajectory = []
         Body.setAngle(canonBall.body, canon.angle)
         balls.push(canonBall)
    }
}

function showCanonBalls (ball, index)
{
    if(ball)
    {
        ball.display()
        if(ball.body.position.x >= width || ball.body.position.y >= height - 50)
        {ball.remove(index)}
    }
}

function keyReleased ()
{
    if(keyCode === DOWN_ARROW)
    {
        balls[balls.length-1].shoot()
    }
}

function showBoats ()
{
    if(boats.length > 0)
    {
        if(boats[boats.length -1].body.position.x < width - 300)
        {
            var positions = [-40, -60, -70, -20]
            var position = random(positions)
            var boat = new Boat(width, height- 60, 170, 170, position, boatAnimation)
            boats.push(boat)
        }

        for(var i = 0; i < boats.length; i++)
        {
            if(boats[i])
            {
                Body.setVelocity(boats[i].body, {x: -1,y: 0})
                boats[i].display()
                boats[i].animate()
            }
        }

    }
    else
    {
        var boat = new Boat(width, height- 60, 170, 170, -80, boatAnimation)
        boats.push(boat)
    }
}

function collisionWithBoat (index)
{
    for(var i = 0; i < boats.length; i++)
    {
        if(balls[index] !== undefined && boats[i] !== undefined)
        {
            var collision = Matter.SAT.collides(balls[index].body, boats[i].body)
            if(collision.collided())
            {
                boats[i].remove(i)
                World.remove(world, balls[index].body)
                delete ball[index]
            }
        }
    }
}