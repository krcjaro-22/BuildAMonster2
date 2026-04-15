class Monster extends Phaser.Scene {
    constructor() {
        super("monsterScene");
        this.my = {sprite: {}};  // Create an object to hold sprite bindings

        //Create constants for the monster location
        this.bodyX = 400;
        this.bodyY = 350;

        this.rightArmX = this.bodyX + 100;
        this.rightArmY = this.bodyY + 20;
        

        this.leftArmX = this.bodyX - 100;
        this.leftArmY = this.bodyY + 20;

        this.rightLegX = this.bodyX + 60;
        this.rightLegY = this.bodyY + 125;

        this.leftLegX = this.bodyX - 50;
        this.leftLegY = this.bodyY + 125;

        this.earX = this.bodyX + 50;
        this.earY = this.bodyY - 80;

        this.hornX = this.bodyX - 50;
        this.hornY = this.bodyY - 80;

        this.smileX = this.bodyX;
        this.smileY = this.bodyY + 20;

        this.fangX = this.bodyX;
        this.fangY = this.bodyY + 20;

        this.eyeX = this.bodyX + 5;
        this.eyeY = this.bodyY - 30;
        
    }

    // Use preload to load art and sound assets before the scene starts running.
    preload() {
        // Assets from Kenny Assets pack "Monster Builder Pack"
        // https://kenney.nl/assets/monster-builder-pack
        this.load.setPath("./assets/");
        
        // Load sprite atlas
        this.load.atlasXML("monsterParts", "spritesheet_default.png", "spritesheet_default.xml");
        
        // update instruction text
        document.getElementById('description').innerHTML = '<h2>Monster.js<br>S - smile // F - show fangs<br>A - move left // D - move right</h2>'
    }

    create() {
        let my = this.my;   // create an alias to this.my for readability
        
        my.sprite.monstArm=this.add.sprite(this.rightArmX, this.rightArmY, "monsterParts", "arm_redA.png");
        my.sprite.monstLeftArm=this.add.sprite(this.leftArmX, this.leftArmY, "monsterParts", "arm_redA.png");
        my.sprite.monstLeftArm.flipX = true;

        my.sprite.monstLeg=this.add.sprite(this.rightLegX, this.rightLegY, "monsterParts", "leg_redC.png");
        my.sprite.monstLeftLeg=this.add.sprite(this.leftLegX, this.leftLegY, "monsterParts", "leg_redC.png");
        my.sprite.monstLeftLeg.flipX = true;

        my.sprite.monstBody=this.add.sprite(this.bodyX, this.bodyY, "monsterParts", "body_redD.png");

        my.sprite.monstEar=this.add.sprite(this.earX, this.earY, "monsterParts", "detail_red_ear.png");
        my.sprite.monstHorn=this.add.sprite(this.hornX, this.hornY, "monsterParts", "detail_red_horn_large.png");
        my.sprite.monstHorn.flipX = true

        my.sprite.monstFang=this.add.sprite(this.fangX, this.fangY, "monsterParts", "mouthJ.png");
        my.sprite.monstFang.visible = false;
        my.sprite.monstSmile=this.add.sprite(this.smileX, this.smileY, "monsterParts", "mouthE.png");
       
        my.sprite.monstEye = this.add.sprite(this.eyeX, this.eyeY, "monsterParts","eye_angry_red.png" );
        
        this.sKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S); 
        this.fKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.F); 
        this.aKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A); 
        this.dKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D); 
        this.moveSpeed = 5;
        // Create the main body sprite
        //
        // this.add.sprite(x,y, "{atlas key name}", "{name of sprite within atlas}")
        //
        // look in spritesheet_default.xml for the individual sprite names
        // You can also download the asset pack and look in the PNG/default folder.

        //my.sprite.body = this.add.sprite(this.bodyX, this.bodyY, "monsterParts", "body_greenD.png");

        
    }

    update() {
        let my = this.my;    // create an alias to this.my for readability
        
        if (Phaser.Input.Keyboard.JustDown(this.sKey)) {
            my.sprite.monstSmile.visible = true;
            my.sprite.monstFang.visible = false;
        }

        if (Phaser.Input.Keyboard.JustDown(this.fKey)) {
            my.sprite.monstSmile.visible = false;
            my.sprite.monstFang.visible = true;
        }

        if (this.aKey.isDown) {
            for (let spriteMonst in my.sprite) {
                my.sprite[spriteMonst].x -= this.moveSpeed;
            }
        }
    
        if (this.dKey.isDown) {
            for (let spriteMonst in my.sprite) {
                my.sprite[spriteMonst].x += this.moveSpeed;
            }
        }
       
    }

}