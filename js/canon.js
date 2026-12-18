class Canon {
    constructor(x,y,w,h,angle)
    {
        this.x = x
        this.y = y
        this.w = w
        this.h = h
        this.angle = angle

        this.canon_img = loadImage("assets/CANON.png")
        this.canon_base = loadImage("assets/cannon_base.png")
    }

    display()
    {
        if (keyIsDown(RIGHT_ARROW) && this.angle < 70)
        {
            this.angle += 1
        }
        if(keyIsDown(LEFT_ARROW) && this.angle > -20)
        {
            this.angle -=1
        }
        push()
        translate(this.x, this.y)
        rotate(this.angle)
        imageMode(CENTER)
        image(this.canon_img, 0,0, this.w, this.h)
        pop()
        image(this.canon_base, 70, 25, 200, 200)
    }
}