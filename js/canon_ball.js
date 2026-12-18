class CanonBall {
    constructor(x,y)
    {
        this.x = x
        this.y = y
        this.r = 30

        var options = {
            isStatic: true
        }

        this.body = Bodies.circle(this.x, this.y, this.r, options)
        this.image = loadImage("assets/cannonball.png")
        this.trajectory = []
        World.add(world, this.body)
    }

    remove(index)
    {
        Body.setVelocity(this.body, {x:0, y:0})
        setTimeout(() => {
            World.remove(world, this.body)
            delete balls[index]
        }, 1000)
    }

    shoot ()
    {
        var newAngle = canon.angle - 25
        newAngle = newAngle*(3.14/180) // converts degree to radians
        var velocity = p5.Vector.fromAngle(newAngle) //uses fromAngle from p5 library
        velocity.mult(0.5) // increases velocity(speed basically)
        Body.setStatic(this.body, false) // transfroms ball from static to movable 
        Body.setVelocity(this.body, { // then gives velocity in x and y axis
            x:velocity.x*(180/3.14), 
            y:velocity.y*(180/3.14)
        })
    }

    display()
    {
        var pos = this.body.position
        var angle = this.body.angle
        push()
        imageMode(CENTER)
        image(this.image, pos.x, pos.y, this.r, this.r)
        pop()
        if(this.body.velocity.x > 0 && pos.x > 10)
        {
            var position = [pos.x, pos.y]
            this.trajectory.push(position)
        }

        for(var i = 0; i < this.trajectory.length; i++)
        {
            image(this.image, this.trajectory[i][0], this.trajectory[i][1], 10,10)
        }
    }
}