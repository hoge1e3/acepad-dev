if(!Tonyu.load)Tonyu.load=(_,f)=>f();
Tonyu.load({"compiler":{"namespace":"user","defaultSuperClass":"kernel.Actor","dependingProjects":[{"namespace":"kernel"}]},"run":{"mainClass":"user.Patterns","bootClass":"kernel.Boot","globals":{"$defaultFPS":60,"$imageSmoothingDisabled":true,"$soundLoadAndDecode":false}},"plugins":{"Mezonet":1},"kernelEditable":false,"language":"tonyu","version":1740040693405}, ()=>{
Tonyu.klass.define({
  fullName: 'user.Can',
  shortName: 'Can',
  namespace: 'user',
  superclass: Tonyu.classes.kernel.Actor,
  includes: [],
  methods: function (__superClass) {
    return {
      main :function _trc_Can_main() {
        var _this=this;
        
        _this.p=Tonyu.globals.$pat_q;
        _this.zOrder=- 100;
        _this.alpha=200;
        while (true) {
          Tonyu.checkLoop();
          if (_this.x<Tonyu.globals.$course.x) {
            _this.die();
          }
          _this.x-=2;
          if (_this.kicked) {
            _this._kick();
          }
          _this.update();
          
        }
      },
      fiber$main :function* _trc_Can_f_main(_thread) {
        var _this=this;
        
        _this.p=Tonyu.globals.$pat_q;
        _this.zOrder=- 100;
        _this.alpha=200;
        while (true) {
          yield null;
          if (_this.x<Tonyu.globals.$course.x) {
            _this.die();
          }
          _this.x-=2;
          if (_this.kicked) {
            (yield* _this.fiber$_kick(_thread));
          }
          (yield* _this.fiber$update(_thread));
          
        }
        
      },
      kick :function _trc_Can_kick() {
        var _this=this;
        
        _this.kicked=true;
      },
      fiber$kick :function* _trc_Can_f_kick(_thread) {
        var _this=this;
        
        _this.kicked=true;
        
      },
      _kick :function _trc_Can__kick() {
        var _this=this;
        
        _this.vy=0;
        while (true) {
          Tonyu.checkLoop();
          _this.x+=12;
          if (_this.screenOut()) {
            _this.die();
          }
          _this.rotation+=30;
          _this.y+=_this.vy;
          _this.vy+=1;
          _this.update();
          
        }
      },
      fiber$_kick :function* _trc_Can_f__kick(_thread) {
        var _this=this;
        
        _this.vy=0;
        while (true) {
          yield null;
          _this.x+=12;
          if (_this.screenOut()) {
            _this.die();
          }
          _this.rotation+=30;
          _this.y+=_this.vy;
          _this.vy+=1;
          (yield* _this.fiber$update(_thread));
          
        }
        
      },
      __dummy: false
    };
  },
  decls: {"methods":{"main":{"nowait":false,"isMain":true,"vtype":{"params":[],"returnValue":null}},"kick":{"nowait":false,"isMain":false,"vtype":{"params":[],"returnValue":null}},"_kick":{"nowait":false,"isMain":false,"vtype":{"params":[],"returnValue":null}}},"fields":{"kicked":{},"vy":{}}}
});
Tonyu.klass.define({
  fullName: 'user.Course',
  shortName: 'Course',
  namespace: 'user',
  superclass: Tonyu.classes.kernel.Actor,
  includes: [],
  methods: function (__superClass) {
    return {
      main :function _trc_Course_main() {
        var _this=this;
        
        _this.x=0;
        _this.j=- 192;
        Tonyu.globals.$course=_this;
        Tonyu.globals.$score=0;
        Tonyu.globals.$player=Tonyu.globals.$runner=new Tonyu.classes.user.Runner;
        _this.ymin=128;
        Tonyu.globals.$row=7;
        _this.ymax=128+32*Tonyu.globals.$row;
        Tonyu.globals.$level=1;
        _this.fruitp=25;
        _this.fruitc=_this.fruitp;
        Tonyu.globals.$time=10*10*60;
        Tonyu.globals.$sound.playBGM(Tonyu.globals.$se_Fanfare);
        new Tonyu.classes.user.Gauge({layer: Tonyu.globals.$frontLayer});
        new Tonyu.classes.kernel.Label({template: "Score $score",x: 100,y: 20,size: 20});
        Tonyu.globals.$distMax=50000;
        Tonyu.globals.$goaled=false;
        new Tonyu.classes.user.Tg;
        Tonyu.globals.$rush=0;
        _this.gl=new Tonyu.classes.kernel.Actor({x: Tonyu.globals.$screenWidth/2,y: Tonyu.globals.$screenHeight-50,height: 3,width: Tonyu.globals.$screenWidth,fillStyle: "white",layer: Tonyu.globals.$frontLayer});
        _this.gp=new Tonyu.classes.kernel.Actor({x: 0,y: _this.gl.y-16,p: Tonyu.globals.$pat_neko,layer: Tonyu.globals.$frontLayer});
        while (true) {
          Tonyu.checkLoop();
          _this.gp.x=(_this.x/Tonyu.globals.$distMax)*Tonyu.globals.$screenWidth;
          if (_this.x+Tonyu.globals.$screenWidth+48>_this.j) {
            for (let i = 0;
             i<Tonyu.globals.$row ; i++) {
              Tonyu.checkLoop();
              {
                let rp = Tonyu.globals.$norm;
                
                if (_this.rnd(150)<Tonyu.globals.$level) {
                  rp=Tonyu.globals.$slow;
                }
                if (_this.jpc&&_this.rnd(10)<1) {
                  rp=Tonyu.globals.$jump;
                  _this.jpc=0;
                  
                }
                if (_this.x>Tonyu.globals.$distMax&&! _this.goalShown) {
                  rp=Tonyu.globals.$goal;
                  
                }
                new Tonyu.classes.user.Road({x: _this.j+i*32,y: i*32+_this.ymin+32,p: rp,zOrder: 10,rotation: rp==Tonyu.globals.$jump?- 10:0});
              }
            }
            if (_this.x>Tonyu.globals.$distMax) {
              _this.goalShown=true;
            }
            _this.fruitc--;
            if (_this.fruitc<0) {
              _this.jpc=1;
              _this.egc=1;
              new Tonyu.classes.user.Fruit({x: _this.x+Tonyu.globals.$screenWidth,y: _this.rnd(_this.ymin,_this.ymax)});
              _this.fruitc=_this.fruitp;
              
            }
            if (Tonyu.globals.$rush&&! _this.goalShown&&Tonyu.globals.$player.inv) {
              for (let i = 0;
               i<Tonyu.globals.$row ; i++) {
                Tonyu.checkLoop();
                {
                  new Tonyu.classes.user.Can({x: _this.x+Tonyu.globals.$screenWidth+i*32,y: _this.ymin+i*32});
                }
              }
              
            } else {
              if (_this.rnd(100)<Tonyu.globals.$level+5) {
                new Tonyu.classes.user.Can({x: _this.x+Tonyu.globals.$screenWidth,y: _this.rnd(_this.ymin,_this.ymax)});
                
              }
            }
            if (_this.egc&&_this.rnd(10)<1) {
              _this.egc=0;
              new Tonyu.classes.user.Egg({x: _this.x+Tonyu.globals.$screenWidth,y: _this.rnd(_this.ymin,_this.ymax)});
              
            }
            for (let [r] of Tonyu.iterator2(_this.all(Tonyu.classes.user.Road),1)) {
              if (r.x<_this.x-32) {
                r.die();
              }
              
            }
            _this.j+=64;
            
          }
          _this.myx=(_this.x+Tonyu.globals.$screenWidth/2);
          _this.tgx=Tonyu.globals.$runner.x+Tonyu.globals.$runner.vx*22;
          if (_this.tgx-_this.myx>0) {
            _this.x+=(_this.tgx-_this.myx);
            
          }
          Tonyu.globals.$Screen.scrollTo(_this.x,0);
          Tonyu.globals.$time-=3;
          if (Tonyu.globals.$time<0||Tonyu.globals.$goaled) {
            break;
            
          }
          if (Tonyu.globals.$time<30*60) {
            if (_this.rnd(Tonyu.globals.$time+30)<30) {
              new Tonyu.classes.user.Explosion({layer: Tonyu.globals.$frontLayer,x: _this.rnd(Tonyu.globals.$screenWidth),y: _this.rnd(Tonyu.globals.$screenHeight)});
              
            }
            
          }
          _this.update();
          
        }
        if (! Tonyu.globals.$goaled) {
          Tonyu.globals.$sound.stopBGM();
          for (let [o] of Tonyu.iterator2(_this.all(),1)) {
            if (Tonyu.is(o,Tonyu.classes.user.Road)) {
              continue;
              
            }
            o.die();
            
          }
          _this.d=new Tonyu.classes.kernel.Actor({x: Tonyu.globals.$player.x,y: Tonyu.globals.$player.y,p: Tonyu.globals.$player.p});
          _this.updateEx(60);
          Tonyu.globals.$sound.playBGM(Tonyu.globals.$se_gov);
          _this.d.p=Tonyu.globals.$pat_neko+8;
          _this.d.rotation=30;
          for (let i = 0;
           i<100 ; i++) {
            Tonyu.checkLoop();
            {
              _this.d.x=Tonyu.globals.$player.x+_this.rnd(- 5,5);
              _this.d.y=Tonyu.globals.$player.y+_this.rnd(- 5,5)-32;
              for (let j = 0;
               j<4 ; j++) {
                Tonyu.checkLoop();
                {
                  _this.drawLine(_this.d.x+_this.rnd(- 64,64),_this.d.y+_this.rnd(- 64,64),_this.d.x+_this.rnd(- 64,64),_this.d.y+_this.rnd(- 64,64),"yellow",- 100);
                }
              }
              _this.update();
            }
          }
          _this.updateEx(60);
          _this.d.rotation=0;
          _this.parallel(Tonyu.bindFunc(_this,_this.dying),_this.d);
          new Tonyu.classes.kernel.Label({x: Tonyu.globals.$screenWidth/2,y: Tonyu.globals.$screenHeight/2-100,size: 30,text: "Game Over"});
          
        } else {
          Tonyu.globals.$sound.playBGM(Tonyu.globals.$se_goal);
          new Tonyu.classes.kernel.Label({x: Tonyu.globals.$screenWidth/2,y: Tonyu.globals.$screenHeight/2-100,size: 30,text: "GOUL!!"});
          _this.updateEx(120);
          while (Tonyu.globals.$time>0) {
            Tonyu.checkLoop();
            Tonyu.globals.$time-=600;
            Tonyu.globals.$sound.playSE(Tonyu.globals.$se_kick);
            Tonyu.globals.$score+=2000;
            _this.updateEx(10);
            
          }
          
        }
        _this.mesg=['Score ',Tonyu.globals.$score].join('');
        new Tonyu.classes.kernel.Button({top: Tonyu.globals.$screenHeight-100,text: "Replay",onClick: (function anonymous_4071() {
          
          Tonyu.globals.$hard=0;
          _this.loadPage(Tonyu.classes.user.Title);
        }),key: "space"});
        _this.btn=new Tonyu.classes.kernel.Button({top: Tonyu.globals.$screenHeight-200,text: "Share",onClick: (function anonymous_4189() {
          
          _this.tweet();
        }),key: "s"});
      },
      fiber$main :function* _trc_Course_f_main(_thread) {
        var _this=this;
        
        _this.x=0;
        _this.j=- 192;
        Tonyu.globals.$course=_this;
        Tonyu.globals.$score=0;
        Tonyu.globals.$player=Tonyu.globals.$runner=new Tonyu.classes.user.Runner;
        _this.ymin=128;
        Tonyu.globals.$row=7;
        _this.ymax=128+32*Tonyu.globals.$row;
        Tonyu.globals.$level=1;
        _this.fruitp=25;
        _this.fruitc=_this.fruitp;
        Tonyu.globals.$time=10*10*60;
        Tonyu.globals.$sound.playBGM(Tonyu.globals.$se_Fanfare);
        new Tonyu.classes.user.Gauge({layer: Tonyu.globals.$frontLayer});
        new Tonyu.classes.kernel.Label({template: "Score $score",x: 100,y: 20,size: 20});
        Tonyu.globals.$distMax=50000;
        Tonyu.globals.$goaled=false;
        new Tonyu.classes.user.Tg;
        Tonyu.globals.$rush=0;
        _this.gl=new Tonyu.classes.kernel.Actor({x: Tonyu.globals.$screenWidth/2,y: Tonyu.globals.$screenHeight-50,height: 3,width: Tonyu.globals.$screenWidth,fillStyle: "white",layer: Tonyu.globals.$frontLayer});
        _this.gp=new Tonyu.classes.kernel.Actor({x: 0,y: _this.gl.y-16,p: Tonyu.globals.$pat_neko,layer: Tonyu.globals.$frontLayer});
        while (true) {
          yield null;
          _this.gp.x=(_this.x/Tonyu.globals.$distMax)*Tonyu.globals.$screenWidth;
          if (_this.x+Tonyu.globals.$screenWidth+48>_this.j) {
            for (let i = 0;
             i<Tonyu.globals.$row ; i++) {
              yield null;
              {
                let rp = Tonyu.globals.$norm;
                
                if (_this.rnd(150)<Tonyu.globals.$level) {
                  rp=Tonyu.globals.$slow;
                }
                if (_this.jpc&&_this.rnd(10)<1) {
                  rp=Tonyu.globals.$jump;
                  _this.jpc=0;
                  
                }
                if (_this.x>Tonyu.globals.$distMax&&! _this.goalShown) {
                  rp=Tonyu.globals.$goal;
                  
                }
                new Tonyu.classes.user.Road({x: _this.j+i*32,y: i*32+_this.ymin+32,p: rp,zOrder: 10,rotation: rp==Tonyu.globals.$jump?- 10:0});
              }
            }
            if (_this.x>Tonyu.globals.$distMax) {
              _this.goalShown=true;
            }
            _this.fruitc--;
            if (_this.fruitc<0) {
              _this.jpc=1;
              _this.egc=1;
              new Tonyu.classes.user.Fruit({x: _this.x+Tonyu.globals.$screenWidth,y: _this.rnd(_this.ymin,_this.ymax)});
              _this.fruitc=_this.fruitp;
              
            }
            if (Tonyu.globals.$rush&&! _this.goalShown&&Tonyu.globals.$player.inv) {
              for (let i = 0;
               i<Tonyu.globals.$row ; i++) {
                yield null;
                {
                  new Tonyu.classes.user.Can({x: _this.x+Tonyu.globals.$screenWidth+i*32,y: _this.ymin+i*32});
                }
              }
              
            } else {
              if (_this.rnd(100)<Tonyu.globals.$level+5) {
                new Tonyu.classes.user.Can({x: _this.x+Tonyu.globals.$screenWidth,y: _this.rnd(_this.ymin,_this.ymax)});
                
              }
            }
            if (_this.egc&&_this.rnd(10)<1) {
              _this.egc=0;
              new Tonyu.classes.user.Egg({x: _this.x+Tonyu.globals.$screenWidth,y: _this.rnd(_this.ymin,_this.ymax)});
              
            }
            for (let [r] of Tonyu.iterator2(_this.all(Tonyu.classes.user.Road),1)) {
              if (r.x<_this.x-32) {
                r.die();
              }
              
            }
            _this.j+=64;
            
          }
          _this.myx=(_this.x+Tonyu.globals.$screenWidth/2);
          _this.tgx=Tonyu.globals.$runner.x+Tonyu.globals.$runner.vx*22;
          if (_this.tgx-_this.myx>0) {
            _this.x+=(_this.tgx-_this.myx);
            
          }
          Tonyu.globals.$Screen.scrollTo(_this.x,0);
          Tonyu.globals.$time-=3;
          if (Tonyu.globals.$time<0||Tonyu.globals.$goaled) {
            break;
            
          }
          if (Tonyu.globals.$time<30*60) {
            if (_this.rnd(Tonyu.globals.$time+30)<30) {
              new Tonyu.classes.user.Explosion({layer: Tonyu.globals.$frontLayer,x: _this.rnd(Tonyu.globals.$screenWidth),y: _this.rnd(Tonyu.globals.$screenHeight)});
              
            }
            
          }
          (yield* _this.fiber$update(_thread));
          
        }
        if (! Tonyu.globals.$goaled) {
          Tonyu.globals.$sound.stopBGM();
          for (let [o] of Tonyu.iterator2(_this.all(),1)) {
            if (Tonyu.is(o,Tonyu.classes.user.Road)) {
              continue;
              
            }
            o.die();
            
          }
          _this.d=new Tonyu.classes.kernel.Actor({x: Tonyu.globals.$player.x,y: Tonyu.globals.$player.y,p: Tonyu.globals.$player.p});
          (yield* _this.fiber$updateEx(_thread, 60));
          Tonyu.globals.$sound.playBGM(Tonyu.globals.$se_gov);
          _this.d.p=Tonyu.globals.$pat_neko+8;
          _this.d.rotation=30;
          for (let i = 0;
           i<100 ; i++) {
            yield null;
            {
              _this.d.x=Tonyu.globals.$player.x+_this.rnd(- 5,5);
              _this.d.y=Tonyu.globals.$player.y+_this.rnd(- 5,5)-32;
              for (let j = 0;
               j<4 ; j++) {
                yield null;
                {
                  _this.drawLine(_this.d.x+_this.rnd(- 64,64),_this.d.y+_this.rnd(- 64,64),_this.d.x+_this.rnd(- 64,64),_this.d.y+_this.rnd(- 64,64),"yellow",- 100);
                }
              }
              (yield* _this.fiber$update(_thread));
            }
          }
          (yield* _this.fiber$updateEx(_thread, 60));
          _this.d.rotation=0;
          _this.parallel(Tonyu.bindFunc(_this,_this.dying),_this.d);
          new Tonyu.classes.kernel.Label({x: Tonyu.globals.$screenWidth/2,y: Tonyu.globals.$screenHeight/2-100,size: 30,text: "Game Over"});
          
        } else {
          Tonyu.globals.$sound.playBGM(Tonyu.globals.$se_goal);
          new Tonyu.classes.kernel.Label({x: Tonyu.globals.$screenWidth/2,y: Tonyu.globals.$screenHeight/2-100,size: 30,text: "GOUL!!"});
          (yield* _this.fiber$updateEx(_thread, 120));
          while (Tonyu.globals.$time>0) {
            yield null;
            Tonyu.globals.$time-=600;
            Tonyu.globals.$sound.playSE(Tonyu.globals.$se_kick);
            Tonyu.globals.$score+=2000;
            (yield* _this.fiber$updateEx(_thread, 10));
            
          }
          
        }
        _this.mesg=['Score ',Tonyu.globals.$score].join('');
        new Tonyu.classes.kernel.Button({top: Tonyu.globals.$screenHeight-100,text: "Replay",onClick: (function anonymous_4071() {
          
          Tonyu.globals.$hard=0;
          _this.loadPage(Tonyu.classes.user.Title);
        }),key: "space"});
        _this.btn=new Tonyu.classes.kernel.Button({top: Tonyu.globals.$screenHeight-200,text: "Share",onClick: (function anonymous_4189() {
          
          _this.tweet();
        }),key: "s"});
        
      },
      dying :function _trc_Course_dying(d) {
        var _this=this;
        
        let vy = - 8;
        
        while (! d.screenOut()) {
          Tonyu.checkLoop();
          d.y+=vy;
          vy+=0.5;
          _this.update();
          
        }
        d.die();
      },
      fiber$dying :function* _trc_Course_f_dying(_thread,d) {
        var _this=this;
        
        let vy = - 8;
        
        while (! d.screenOut()) {
          yield null;
          d.y+=vy;
          vy+=0.5;
          (yield* _this.fiber$update(_thread));
          
        }
        d.die();
        
      },
      tweet :function _trc_Course_tweet() {
        var _this=this;
        
        _this.btn.die();
        Tonyu.globals.$WebPage.openSharePost(['【',Tonyu.globals.$title,'】 ',_this.mesg].join(''),Tonyu.globals.$url,"ahoge,tonyu2");
      },
      fiber$tweet :function* _trc_Course_f_tweet(_thread) {
        var _this=this;
        
        _this.btn.die();
        Tonyu.globals.$WebPage.openSharePost(['【',Tonyu.globals.$title,'】 ',_this.mesg].join(''),Tonyu.globals.$url,"ahoge,tonyu2");
        
      },
      __dummy: false
    };
  },
  decls: {"methods":{"main":{"nowait":false,"isMain":true,"vtype":{"params":[],"returnValue":null}},"dying":{"nowait":false,"isMain":false,"vtype":{"params":[null],"returnValue":null}},"tweet":{"nowait":false,"isMain":false,"vtype":{"params":[],"returnValue":null}}},"fields":{"j":{},"ymin":{},"ymax":{},"fruitp":{},"fruitc":{},"gl":{},"gp":{},"jpc":{},"goalShown":{},"egc":{},"myx":{},"tgx":{},"d":{},"mesg":{},"btn":{}}}
});
Tonyu.klass.define({
  fullName: 'user.Egg',
  shortName: 'Egg',
  namespace: 'user',
  superclass: Tonyu.classes.kernel.Actor,
  includes: [],
  methods: function (__superClass) {
    return {
      main :function _trc_Egg_main() {
        var _this=this;
        
        _this.radius=16;
        _this.scaleX=1.5;
        _this.scaleY=1;
        _this.fillStyle="white";
        while (true) {
          Tonyu.checkLoop();
          if (_this.screenOut()) {
            _this.die();
          }
          if (_this.crashTo(Tonyu.globals.$player)) {
            break;
            
          }
          _this.update();
          
        }
        _this.vy=- 4;
        while (_this.vy<3) {
          Tonyu.checkLoop();
          _this.x+=12;
          _this.y+=_this.vy;
          _this.vy+=0.5;
          _this.update();
          
        }
        if (_this.vend) {
          new Tonyu.classes.user.Inv({x: _this.x,y: _this.y});
          new Tonyu.classes.user.Skebo({x: _this.x+50,y: _this.y});
          
        } else {
          if (Tonyu.globals.$player.inv) {
            new Tonyu.classes.user.Skebo({x: _this.x,y: _this.y});
            
          } else {
            if (_this.rnd(2)==0) {
              new Tonyu.classes.user.Skebo({x: _this.x,y: _this.y});
              
            } else {
              new Tonyu.classes.user.Inv({x: _this.x,y: _this.y});
              
            }
            
          }
        }
        _this.die();
      },
      fiber$main :function* _trc_Egg_f_main(_thread) {
        var _this=this;
        
        _this.radius=16;
        _this.scaleX=1.5;
        _this.scaleY=1;
        _this.fillStyle="white";
        while (true) {
          yield null;
          if (_this.screenOut()) {
            _this.die();
          }
          if (_this.crashTo(Tonyu.globals.$player)) {
            break;
            
          }
          (yield* _this.fiber$update(_thread));
          
        }
        _this.vy=- 4;
        while (_this.vy<3) {
          yield null;
          _this.x+=12;
          _this.y+=_this.vy;
          _this.vy+=0.5;
          (yield* _this.fiber$update(_thread));
          
        }
        if (_this.vend) {
          new Tonyu.classes.user.Inv({x: _this.x,y: _this.y});
          new Tonyu.classes.user.Skebo({x: _this.x+50,y: _this.y});
          
        } else {
          if (Tonyu.globals.$player.inv) {
            new Tonyu.classes.user.Skebo({x: _this.x,y: _this.y});
            
          } else {
            if (_this.rnd(2)==0) {
              new Tonyu.classes.user.Skebo({x: _this.x,y: _this.y});
              
            } else {
              new Tonyu.classes.user.Inv({x: _this.x,y: _this.y});
              
            }
            
          }
        }
        _this.die();
        
      },
      __dummy: false
    };
  },
  decls: {"methods":{"main":{"nowait":false,"isMain":true,"vtype":{"params":[],"returnValue":null}}},"fields":{"vy":{},"vend":{}}}
});
Tonyu.klass.define({
  fullName: 'user.Explosion',
  shortName: 'Explosion',
  namespace: 'user',
  superclass: Tonyu.classes.kernel.Actor,
  includes: [],
  methods: function (__superClass) {
    return {
      main :function _trc_Explosion_main() {
        var _this=this;
        
        _this.radius=0;
        _this.fillStyle=['hsl(',_this.rnd(45),',100%,50%)'].join('');
        for (let i = 0;
         i<15 ; i++) {
          Tonyu.checkLoop();
          {
            _this.radius+=4;
            _this.alpha-=(255/30);
            _this.update();
          }
        }
        _this.die();
      },
      fiber$main :function* _trc_Explosion_f_main(_thread) {
        var _this=this;
        
        _this.radius=0;
        _this.fillStyle=['hsl(',_this.rnd(45),',100%,50%)'].join('');
        for (let i = 0;
         i<15 ; i++) {
          yield null;
          {
            _this.radius+=4;
            _this.alpha-=(255/30);
            (yield* _this.fiber$update(_thread));
          }
        }
        _this.die();
        
      },
      __dummy: false
    };
  },
  decls: {"methods":{"main":{"nowait":false,"isMain":true,"vtype":{"params":[],"returnValue":null}}},"fields":{}}
});
Tonyu.klass.define({
  fullName: 'user.Fruit',
  shortName: 'Fruit',
  namespace: 'user',
  superclass: Tonyu.classes.kernel.Actor,
  includes: [],
  methods: function (__superClass) {
    return {
      main :function _trc_Fruit_main() {
        var _this=this;
        
        _this.p=Tonyu.globals.$pat_neko+30+_this.rnd(10);
        Tonyu.globals.$level++;
        while (! _this.screenOut()) {
          Tonyu.checkLoop();
          if (_this.crashTo(Tonyu.globals.$runner)&&! Tonyu.globals.$runner.jp) {
            Tonyu.globals.$time+=20*60;
            Tonyu.globals.$sound.playSE(Tonyu.globals.$se_get);
            new Tonyu.classes.user.Point({pnt: 200,x: _this.x,y: _this.y});
            break;
            
            
          }
          _this.update();
          
        }
        _this.die();
      },
      fiber$main :function* _trc_Fruit_f_main(_thread) {
        var _this=this;
        
        _this.p=Tonyu.globals.$pat_neko+30+_this.rnd(10);
        Tonyu.globals.$level++;
        while (! _this.screenOut()) {
          yield null;
          if (_this.crashTo(Tonyu.globals.$runner)&&! Tonyu.globals.$runner.jp) {
            Tonyu.globals.$time+=20*60;
            Tonyu.globals.$sound.playSE(Tonyu.globals.$se_get);
            new Tonyu.classes.user.Point({pnt: 200,x: _this.x,y: _this.y});
            break;
            
            
          }
          (yield* _this.fiber$update(_thread));
          
        }
        _this.die();
        
      },
      __dummy: false
    };
  },
  decls: {"methods":{"main":{"nowait":false,"isMain":true,"vtype":{"params":[],"returnValue":null}}},"fields":{}}
});
Tonyu.klass.define({
  fullName: 'user.Gauge',
  shortName: 'Gauge',
  namespace: 'user',
  superclass: Tonyu.classes.kernel.Actor,
  includes: [],
  methods: function (__superClass) {
    return {
      main :function _trc_Gauge_main() {
        var _this=this;
        
        _this.text="";
        _this.x=Tonyu.globals.$screenWidth/2;
        _this.y=30;
        _this.size=20;
        _this.g=[];
        while (true) {
          Tonyu.checkLoop();
          _this.c=_this.floor(Tonyu.globals.$time/(60*10));
          for (let [e] of Tonyu.iterator2(_this.g,1)) {
            e.die();
          }
          _this.g=[];
          for (let i = 0;
           i<=_this.c ; i++) {
            Tonyu.checkLoop();
            {
              _this.g.push(new Tonyu.classes.kernel.Actor({x: _this.x-8*8+i*10,y: _this.y,p: Tonyu.globals.$pat_gauge,layer: Tonyu.globals.$frontLayer}));
            }
          }
          _this.update();
          
        }
      },
      fiber$main :function* _trc_Gauge_f_main(_thread) {
        var _this=this;
        
        _this.text="";
        _this.x=Tonyu.globals.$screenWidth/2;
        _this.y=30;
        _this.size=20;
        _this.g=[];
        while (true) {
          yield null;
          _this.c=_this.floor(Tonyu.globals.$time/(60*10));
          for (let [e] of Tonyu.iterator2(_this.g,1)) {
            e.die();
          }
          _this.g=[];
          for (let i = 0;
           i<=_this.c ; i++) {
            yield null;
            {
              _this.g.push(new Tonyu.classes.kernel.Actor({x: _this.x-8*8+i*10,y: _this.y,p: Tonyu.globals.$pat_gauge,layer: Tonyu.globals.$frontLayer}));
            }
          }
          (yield* _this.fiber$update(_thread));
          
        }
        
      },
      __dummy: false
    };
  },
  decls: {"methods":{"main":{"nowait":false,"isMain":true,"vtype":{"params":[],"returnValue":null}}},"fields":{"g":{},"c":{}}}
});
Tonyu.klass.define({
  fullName: 'user.Inv',
  shortName: 'Inv',
  namespace: 'user',
  superclass: Tonyu.classes.kernel.Actor,
  includes: [],
  methods: function (__superClass) {
    return {
      main :function _trc_Inv_main() {
        var _this=this;
        
        _this.p=Tonyu.globals.$pat_neko+60;
        _this.zOrder=- 100;
        _this.scaleX=1;
        while (! _this.screenOut()) {
          Tonyu.checkLoop();
          if (_this.crashTo(Tonyu.globals.$runner)) {
            _this.activate();
            break;
            
            
          }
          _this.update();
          
        }
        _this.die();
      },
      fiber$main :function* _trc_Inv_f_main(_thread) {
        var _this=this;
        
        _this.p=Tonyu.globals.$pat_neko+60;
        _this.zOrder=- 100;
        _this.scaleX=1;
        while (! _this.screenOut()) {
          yield null;
          if (_this.crashTo(Tonyu.globals.$runner)) {
            (yield* _this.fiber$activate(_thread));
            break;
            
            
          }
          (yield* _this.fiber$update(_thread));
          
        }
        _this.die();
        
      },
      activate :function _trc_Inv_activate() {
        var _this=this;
        
        Tonyu.globals.$player.inv=_this;
        Tonyu.globals.$sound.playBGM(Tonyu.globals.$se_inv);
        for (let i = 0;
         i<600 ; i++) {
          Tonyu.checkLoop();
          {
            _this.position.addX(Tonyu.globals.$player.position.sub(_this.position).add(- 16,- 16).mul(0.5));
            _this.p=Tonyu.globals.$pat_neko+60+_this.floor(i%4/2);
            _this.update();
          }
        }
        if (! Tonyu.globals.$goaled) {
          Tonyu.globals.$sound.playBGM(Tonyu.globals.$se_Fanfare);
        }
        while (true) {
          Tonyu.checkLoop();
          if (_this.screenOut()) {
            break;
            
          }
          _this.x+=12;
          _this.y-=4;
          _this.update();
          
        }
        Tonyu.globals.$player.inv=null;
      },
      fiber$activate :function* _trc_Inv_f_activate(_thread) {
        var _this=this;
        
        Tonyu.globals.$player.inv=_this;
        Tonyu.globals.$sound.playBGM(Tonyu.globals.$se_inv);
        for (let i = 0;
         i<600 ; i++) {
          yield null;
          {
            _this.position.addX(Tonyu.globals.$player.position.sub(_this.position).add(- 16,- 16).mul(0.5));
            _this.p=Tonyu.globals.$pat_neko+60+_this.floor(i%4/2);
            (yield* _this.fiber$update(_thread));
          }
        }
        if (! Tonyu.globals.$goaled) {
          Tonyu.globals.$sound.playBGM(Tonyu.globals.$se_Fanfare);
        }
        while (true) {
          yield null;
          if (_this.screenOut()) {
            break;
            
          }
          _this.x+=12;
          _this.y-=4;
          (yield* _this.fiber$update(_thread));
          
        }
        Tonyu.globals.$player.inv=null;
        
      },
      __dummy: false
    };
  },
  decls: {"methods":{"main":{"nowait":false,"isMain":true,"vtype":{"params":[],"returnValue":null}},"activate":{"nowait":false,"isMain":false,"vtype":{"params":[],"returnValue":null}}},"fields":{}}
});
Tonyu.klass.define({
  fullName: 'user.Patterns',
  shortName: 'Patterns',
  namespace: 'user',
  superclass: Tonyu.classes.kernel.Actor,
  includes: [],
  methods: function (__superClass) {
    return {
      main :function _trc_Patterns_main() {
        var _this=this;
        
        _this.pa=new Tonyu.classes.kernel.Panel;
        Tonyu.globals.$norm=_this.drawFloor("silver",0);
        Tonyu.globals.$slow=_this.drawFloor("#484",32);
        Tonyu.globals.$jump=_this.drawFloor("#f80",64);
        Tonyu.globals.$goal=_this.drawFloor("white",96,1);
        Tonyu.globals.$can=0;
        for (let i = 0;
         i<8 ; i++) {
          Tonyu.checkLoop();
          {
            let c = _this.drawCan(i*48,i*(6.28/8));
            
            Tonyu.globals.$can=Tonyu.globals.$can||c;
          }
        }
        _this.p=Tonyu.globals.$goal;
        _this.x=_this.y=200;
        _this.loadPage(Tonyu.classes.user.Title);
      },
      fiber$main :function* _trc_Patterns_f_main(_thread) {
        var _this=this;
        
        _this.pa=new Tonyu.classes.kernel.Panel;
        Tonyu.globals.$norm=(yield* _this.fiber$drawFloor(_thread, "silver", 0));
        Tonyu.globals.$slow=(yield* _this.fiber$drawFloor(_thread, "#484", 32));
        Tonyu.globals.$jump=(yield* _this.fiber$drawFloor(_thread, "#f80", 64));
        Tonyu.globals.$goal=(yield* _this.fiber$drawFloor(_thread, "white", 96, 1));
        Tonyu.globals.$can=0;
        for (let i = 0;
         i<8 ; i++) {
          yield null;
          {
            let c=yield* _this.fiber$drawCan(_thread, i*48, i*(6.28/8));
            
            Tonyu.globals.$can=Tonyu.globals.$can||c;
          }
        }
        _this.p=Tonyu.globals.$goal;
        _this.x=_this.y=200;
        (yield* _this.fiber$loadPage(_thread, Tonyu.classes.user.Title));
        
      },
      drawFloor :function _trc_Patterns_drawFloor(cl,y,goal) {
        var _this=this;
        
        _this.pa.fillStyle="black";
        for (let i = 0;
         i<32 ; i++) {
          Tonyu.checkLoop();
          {
            _this.pa.fillRect(i,i+y,64,1);
          }
        }
        _this.pa.fillStyle=cl;
        for (let i = 1;
         i<31 ; i++) {
          Tonyu.checkLoop();
          {
            if (goal) {
              if (i>=16) {
                _this.pa.fillRect(i+1,i+y,32,1);
              } else {
                _this.pa.fillRect(i+1+32,i+y,32,1);
              }
              
            } else {
              _this.pa.fillRect(i+1,i+y,62,1);
              
            }
          }
        }
        return _this.pa.addPattern(0,y,96,32);
      },
      fiber$drawFloor :function* _trc_Patterns_f_drawFloor(_thread,cl,y,goal) {
        var _this=this;
        
        _this.pa.fillStyle="black";
        for (let i = 0;
         i<32 ; i++) {
          yield null;
          {
            _this.pa.fillRect(i,i+y,64,1);
          }
        }
        _this.pa.fillStyle=cl;
        for (let i = 1;
         i<31 ; i++) {
          yield null;
          {
            if (goal) {
              if (i>=16) {
                _this.pa.fillRect(i+1,i+y,32,1);
              } else {
                _this.pa.fillRect(i+1+32,i+y,32,1);
              }
              
            } else {
              _this.pa.fillRect(i+1,i+y,62,1);
              
            }
          }
        }
        return _this.pa.addPattern(0,y,96,32);
        
      },
      drawCan :function _trc_Patterns_drawCan(y,r) {
        var _this=this;
        
        let x = 128;
        
        let c = _this.pa.context;
        
        for (let i = 0;
         i<16 ; i++) {
          Tonyu.checkLoop();
          {
            c.fillStyle="silver";
            c.strokeStyle="red";
            c.beginPath();
            c.arc(x+16+i,y+16+i,16,r,r+3.14);
            c.stroke();
            c.fill();
            c.fillStyle="silver";
            c.strokeStyle="white";
            c.beginPath();
            c.arc(x+16+i,y+16+i,16,r+3.14,r+6.28);
            c.stroke();
            c.fill();
          }
        }
        c.fillStyle="black";
        c.strokeStyle="red";
        c.beginPath();
        c.arc(x+16+16+Tonyu.globals.$Math.sin(r)*8,y+16+16+Tonyu.globals.$Math.cos(r)*8,4,0,6.28);
        c.stroke();
        c.fill();
        return _this.pa.addPattern(x,y,48,48);
      },
      fiber$drawCan :function* _trc_Patterns_f_drawCan(_thread,y,r) {
        var _this=this;
        
        let x = 128;
        
        let c = _this.pa.context;
        
        for (let i = 0;
         i<16 ; i++) {
          yield null;
          {
            c.fillStyle="silver";
            c.strokeStyle="red";
            c.beginPath();
            c.arc(x+16+i,y+16+i,16,r,r+3.14);
            c.stroke();
            c.fill();
            c.fillStyle="silver";
            c.strokeStyle="white";
            c.beginPath();
            c.arc(x+16+i,y+16+i,16,r+3.14,r+6.28);
            c.stroke();
            c.fill();
          }
        }
        c.fillStyle="black";
        c.strokeStyle="red";
        c.beginPath();
        c.arc(x+16+16+Tonyu.globals.$Math.sin(r)*8,y+16+16+Tonyu.globals.$Math.cos(r)*8,4,0,6.28);
        c.stroke();
        c.fill();
        return _this.pa.addPattern(x,y,48,48);
        
      },
      __dummy: false
    };
  },
  decls: {"methods":{"main":{"nowait":false,"isMain":true,"vtype":{"params":[],"returnValue":null}},"drawFloor":{"nowait":false,"isMain":false,"vtype":{"params":[null,null,null],"returnValue":null}},"drawCan":{"nowait":false,"isMain":false,"vtype":{"params":[null,null],"returnValue":null}}},"fields":{"pa":{}}}
});
Tonyu.klass.define({
  fullName: 'user.Point',
  shortName: 'Point',
  namespace: 'user',
  superclass: Tonyu.classes.kernel.Actor,
  includes: [],
  methods: function (__superClass) {
    return {
      main :function _trc_Point_main() {
        var _this=this;
        
        Tonyu.globals.$score+=_this.pnt;
        _this.size=_this.floor(20*(1+_this.pnt/5000));
        _this.text=_this.pnt;
        _this.fillStyle="yellow";
        while (true) {
          Tonyu.checkLoop();
          if (_this.screenOut()) {
            _this.die();
          }
          _this.y-=4;
          _this.x+=12;
          _this.update();
          
        }
      },
      fiber$main :function* _trc_Point_f_main(_thread) {
        var _this=this;
        
        Tonyu.globals.$score+=_this.pnt;
        _this.size=_this.floor(20*(1+_this.pnt/5000));
        _this.text=_this.pnt;
        _this.fillStyle="yellow";
        while (true) {
          yield null;
          if (_this.screenOut()) {
            _this.die();
          }
          _this.y-=4;
          _this.x+=12;
          (yield* _this.fiber$update(_thread));
          
        }
        
      },
      __dummy: false
    };
  },
  decls: {"methods":{"main":{"nowait":false,"isMain":true,"vtype":{"params":[],"returnValue":null}}},"fields":{"pnt":{}}}
});
Tonyu.klass.define({
  fullName: 'user.Road',
  shortName: 'Road',
  namespace: 'user',
  superclass: Tonyu.classes.kernel.Actor,
  includes: [],
  methods: function (__superClass) {
    return {
      main :function _trc_Road_main() {
        var _this=this;
        
      },
      fiber$main :function* _trc_Road_f_main(_thread) {
        var _this=this;
        
        
      },
      __dummy: false
    };
  },
  decls: {"methods":{"main":{"nowait":false,"isMain":true,"vtype":{"params":[],"returnValue":null}}},"fields":{}}
});
Tonyu.klass.define({
  fullName: 'user.Runner',
  shortName: 'Runner',
  namespace: 'user',
  superclass: Tonyu.classes.kernel.Actor,
  includes: [],
  methods: function (__superClass) {
    return {
      main :function _trc_Runner_main() {
        var _this=this;
        
        _this.x=_this.y=200;
        _this.p=Tonyu.globals.$pat_neko+3;
        _this.zOrder=- 10;
        _this.a=new Tonyu.classes.kernel.APad;
        _this.jb=new Tonyu.classes.kernel.Button({key: "z",text: "z",left: Tonyu.globals.$screenWidth-50,top: Tonyu.globals.$screenHeight-50,width: 50,height: 50});
        _this.vx=0;
        _this.jp=null;
        _this.kickc=0;
        _this.skeboSpr=new Tonyu.classes.kernel.Actor({x: 0,y: - 1000,p: Tonyu.globals.$pat_skebo,zOrder: - 10});
        _this.ani={ps: [Tonyu.globals.$pat_neko+3,Tonyu.globals.$pat_neko+4],i: 0,c: 0};
        while (true) {
          Tonyu.checkLoop();
          _this.vx+=_this.a.vx*0.1;
          _this.x+=_this.vx;
          _this.vx*=0.99*(_this.slow?0.7:1);
          _this.y+=_this.a.vy*(_this.jp?2:6)*(_this.slow?0.5:1);
          _this.y=_this.clamp(_this.y,Tonyu.globals.$course.ymin,Tonyu.globals.$course.ymax);
          if (_this.x<Tonyu.globals.$course.x) {
            _this.x=Tonyu.globals.$course.x;
          }
          if (! _this.jp) {
            _this.slow=false;
            _this.y+=16;
            for (let [r] of Tonyu.iterator2(_this.allWithin(Tonyu.classes.user.Road,20),1)) {
              if (r.p==Tonyu.globals.$slow) {
                _this.slow=true;
              }
              
            }
            for (let [r] of Tonyu.iterator2(_this.allWithin(Tonyu.classes.user.Road,30),1)) {
              if (r.p==Tonyu.globals.$jump&&! _this.jp) {
                new Tonyu.classes.user.Point({pnt: 500,x: _this.x,y: _this.y});
                _this.jp={vh: 20,h: 0,high: true};
                _this.slow=false;
                _this.parallel(Tonyu.bindFunc(_this,_this.biyon),r);
                Tonyu.globals.$sound.playSE(Tonyu.globals.$se_bigjump);
                
              }
              if (r.p==Tonyu.globals.$goal) {
                Tonyu.globals.$goaled=true;
                
              }
              
            }
            _this.y-=16;
            if (_this.skebo) {
              _this.slow=false;
            }
            if (! _this.slow&&_this.jb.clicked==1) {
              Tonyu.globals.$sound.playSE(Tonyu.globals.$se_jump);
              _this.jp={h: 0,vh: 8};
              
            }
            
          } else {
            for (let [r] of Tonyu.iterator2(_this.allWithin(Tonyu.classes.user.Road,30),1)) {
              if (r.p==Tonyu.globals.$goal) {
                Tonyu.globals.$goaled=true;
                
              }
              
            }
            _this.jp.h+=_this.jp.vh;
            _this.jp.vh-=0.5;
            if (_this.jp.h<0) {
              _this.jp=null;
            }
            
          }
          _this.p=_this.ani.ps[_this.ani.i];
          _this.ani.c-=_this.abs(_this.vx)*0.1;
          if (_this.ani.c<0) {
            _this.ani.i=(_this.ani.i+1)%_this.ani.ps.length;
            _this.ani.c=1;
            
          }
          if (_this.skebo) {
            _this.p=Tonyu.globals.$pat_neko;
          }
          _this.can=_this.crashTo(Tonyu.classes.user.Can);
          if (! _this.jp&&_this.can&&! _this.can.kicked) {
            if (! _this.inv) {
              Tonyu.globals.$sound.playSE(Tonyu.globals.$se_press);
              _this.skebo=0;
              _this.rotation=- 90;
              _this.scaleX=1;
              _this.scaleY=2;
              _this.p=Tonyu.globals.$pat_neko+8;
              _this.updateEx(60);
              _this.rotation=0;
              _this.scaleX=1;
              _this.scaleY=1;
              _this.vx=0;
              
            } else {
              Tonyu.globals.$sound.playSE(Tonyu.globals.$se_kick,{rate: 1+_this.kickc*0.1});
              _this.kickc++;
              new Tonyu.classes.user.Point({x: _this.x,y: _this.y,pnt: 100*_this.kickc});
              _this.can.kick();
              
            }
            
          }
          if (! _this.inv) {
            _this.kickc=0;
          }
          if (_this.getkey("q")==1) {
            Tonyu.globals.$time+=600;
            _this.x+=500;
            
          }
          _this.update();
          
        }
      },
      fiber$main :function* _trc_Runner_f_main(_thread) {
        var _this=this;
        
        _this.x=_this.y=200;
        _this.p=Tonyu.globals.$pat_neko+3;
        _this.zOrder=- 10;
        _this.a=new Tonyu.classes.kernel.APad;
        _this.jb=new Tonyu.classes.kernel.Button({key: "z",text: "z",left: Tonyu.globals.$screenWidth-50,top: Tonyu.globals.$screenHeight-50,width: 50,height: 50});
        _this.vx=0;
        _this.jp=null;
        _this.kickc=0;
        _this.skeboSpr=new Tonyu.classes.kernel.Actor({x: 0,y: - 1000,p: Tonyu.globals.$pat_skebo,zOrder: - 10});
        _this.ani={ps: [Tonyu.globals.$pat_neko+3,Tonyu.globals.$pat_neko+4],i: 0,c: 0};
        while (true) {
          yield null;
          _this.vx+=_this.a.vx*0.1;
          _this.x+=_this.vx;
          _this.vx*=0.99*(_this.slow?0.7:1);
          _this.y+=_this.a.vy*(_this.jp?2:6)*(_this.slow?0.5:1);
          _this.y=_this.clamp(_this.y,Tonyu.globals.$course.ymin,Tonyu.globals.$course.ymax);
          if (_this.x<Tonyu.globals.$course.x) {
            _this.x=Tonyu.globals.$course.x;
          }
          if (! _this.jp) {
            _this.slow=false;
            _this.y+=16;
            for (let [r] of Tonyu.iterator2(_this.allWithin(Tonyu.classes.user.Road,20),1)) {
              if (r.p==Tonyu.globals.$slow) {
                _this.slow=true;
              }
              
            }
            for (let [r] of Tonyu.iterator2(_this.allWithin(Tonyu.classes.user.Road,30),1)) {
              if (r.p==Tonyu.globals.$jump&&! _this.jp) {
                new Tonyu.classes.user.Point({pnt: 500,x: _this.x,y: _this.y});
                _this.jp={vh: 20,h: 0,high: true};
                _this.slow=false;
                _this.parallel(Tonyu.bindFunc(_this,_this.biyon),r);
                Tonyu.globals.$sound.playSE(Tonyu.globals.$se_bigjump);
                
              }
              if (r.p==Tonyu.globals.$goal) {
                Tonyu.globals.$goaled=true;
                
              }
              
            }
            _this.y-=16;
            if (_this.skebo) {
              _this.slow=false;
            }
            if (! _this.slow&&_this.jb.clicked==1) {
              Tonyu.globals.$sound.playSE(Tonyu.globals.$se_jump);
              _this.jp={h: 0,vh: 8};
              
            }
            
          } else {
            for (let [r] of Tonyu.iterator2(_this.allWithin(Tonyu.classes.user.Road,30),1)) {
              if (r.p==Tonyu.globals.$goal) {
                Tonyu.globals.$goaled=true;
                
              }
              
            }
            _this.jp.h+=_this.jp.vh;
            _this.jp.vh-=0.5;
            if (_this.jp.h<0) {
              _this.jp=null;
            }
            
          }
          _this.p=_this.ani.ps[_this.ani.i];
          _this.ani.c-=_this.abs(_this.vx)*0.1;
          if (_this.ani.c<0) {
            _this.ani.i=(_this.ani.i+1)%_this.ani.ps.length;
            _this.ani.c=1;
            
          }
          if (_this.skebo) {
            _this.p=Tonyu.globals.$pat_neko;
          }
          _this.can=_this.crashTo(Tonyu.classes.user.Can);
          if (! _this.jp&&_this.can&&! _this.can.kicked) {
            if (! _this.inv) {
              Tonyu.globals.$sound.playSE(Tonyu.globals.$se_press);
              _this.skebo=0;
              _this.rotation=- 90;
              _this.scaleX=1;
              _this.scaleY=2;
              _this.p=Tonyu.globals.$pat_neko+8;
              (yield* _this.fiber$updateEx(_thread, 60));
              _this.rotation=0;
              _this.scaleX=1;
              _this.scaleY=1;
              _this.vx=0;
              
            } else {
              Tonyu.globals.$sound.playSE(Tonyu.globals.$se_kick,{rate: 1+_this.kickc*0.1});
              _this.kickc++;
              new Tonyu.classes.user.Point({x: _this.x,y: _this.y,pnt: 100*_this.kickc});
              _this.can.kick();
              
            }
            
          }
          if (! _this.inv) {
            _this.kickc=0;
          }
          if (_this.getkey("q")==1) {
            Tonyu.globals.$time+=600;
            _this.x+=500;
            
          }
          (yield* _this.fiber$update(_thread));
          
        }
        
      },
      draw :function _trc_Runner_draw(ctx) {
        var _this=this;
        
        if (_this.jp) {
          ctx.save();
          ctx.globalAlpha=0.5;
          ctx.fillStyle="gray";
          ctx.beginPath();
          ctx.ellipse(_this.x,_this.y+16,_this.jp.h*0.5,_this.jp.h*0.2,0,0,6.28);
          ctx.fill();
          ctx.restore();
          _this.y-=_this.jp.h;
          if (_this.skebo) {
            _this.skeboSpr.x=_this.x;
            _this.skeboSpr.y=_this.y+16;
            _this.skeboSpr.draw(ctx);
            _this.skeboSpr.y=- 1000;
            
          }
          __superClass.prototype.draw.apply( _this, [ctx]);
          _this.y+=_this.jp.h;
          
        } else {
          if (_this.skebo) {
            _this.skeboSpr.x=_this.x;
            _this.skeboSpr.y=_this.y+16;
            _this.skeboSpr.draw(ctx);
            _this.skeboSpr.y=- 1000;
            
          }
          __superClass.prototype.draw.apply( _this, [ctx]);
          
        }
      },
      biyon :function _trc_Runner_biyon(r) {
        var _this=this;
        
        let base = r.rotation;
        
        let amp = 10;
        
        for (let i = 0;
         i<90*60 ; i+=90) {
          Tonyu.checkLoop();
          {
            r.rotation=base+_this.sin(i)*amp;
            amp*=0.95;
            _this.update();
          }
        }
      },
      fiber$biyon :function* _trc_Runner_f_biyon(_thread,r) {
        var _this=this;
        
        let base = r.rotation;
        
        let amp = 10;
        
        for (let i = 0;
         i<90*60 ; i+=90) {
          yield null;
          {
            r.rotation=base+_this.sin(i)*amp;
            amp*=0.95;
            (yield* _this.fiber$update(_thread));
          }
        }
        
      },
      __dummy: false
    };
  },
  decls: {"methods":{"main":{"nowait":false,"isMain":true,"vtype":{"params":[],"returnValue":null}},"draw":{"nowait":true,"isMain":false,"vtype":{"params":[null],"returnValue":null}},"biyon":{"nowait":false,"isMain":false,"vtype":{"params":[null],"returnValue":null}}},"fields":{"a":{},"jb":{},"vx":{},"jp":{},"kickc":{},"skeboSpr":{},"ani":{},"slow":{},"skebo":{},"can":{},"inv":{}}}
});
Tonyu.klass.define({
  fullName: 'user.Skebo',
  shortName: 'Skebo',
  namespace: 'user',
  superclass: Tonyu.classes.kernel.Actor,
  includes: [],
  methods: function (__superClass) {
    return {
      main :function _trc_Skebo_main() {
        var _this=this;
        
        _this.p=Tonyu.globals.$pat_skebo;
        _this.zOrder=- 100;
        while (! _this.screenOut()) {
          Tonyu.checkLoop();
          if (! _this.trans&&_this.crashTo(Tonyu.globals.$runner)) {
            if (Tonyu.globals.$runner.skebo) {
              new Tonyu.classes.user.Point({pnt: 5000,x: _this.x,y: _this.y});
              let pp = Tonyu.globals.$runner.position.clone();
              
              Tonyu.globals.$runner.position.set(_this.position);
              _this.position.set(pp);
              _this.trans=1;
              
            } else {
              new Tonyu.classes.user.Point({pnt: 100,x: _this.x,y: _this.y});
              Tonyu.globals.$runner.skebo=1;
              break;
              
              
            }
            
          }
          _this.update();
          
        }
        _this.die();
      },
      fiber$main :function* _trc_Skebo_f_main(_thread) {
        var _this=this;
        
        _this.p=Tonyu.globals.$pat_skebo;
        _this.zOrder=- 100;
        while (! _this.screenOut()) {
          yield null;
          if (! _this.trans&&_this.crashTo(Tonyu.globals.$runner)) {
            if (Tonyu.globals.$runner.skebo) {
              new Tonyu.classes.user.Point({pnt: 5000,x: _this.x,y: _this.y});
              let pp = Tonyu.globals.$runner.position.clone();
              
              Tonyu.globals.$runner.position.set(_this.position);
              _this.position.set(pp);
              _this.trans=1;
              
            } else {
              new Tonyu.classes.user.Point({pnt: 100,x: _this.x,y: _this.y});
              Tonyu.globals.$runner.skebo=1;
              break;
              
              
            }
            
          }
          (yield* _this.fiber$update(_thread));
          
        }
        _this.die();
        
      },
      __dummy: false
    };
  },
  decls: {"methods":{"main":{"nowait":false,"isMain":true,"vtype":{"params":[],"returnValue":null}}},"fields":{"trans":{}}}
});
Tonyu.klass.define({
  fullName: 'user.Tg',
  shortName: 'Tg',
  namespace: 'user',
  superclass: Tonyu.classes.kernel.Actor,
  includes: [],
  methods: function (__superClass) {
    return {
      main :function _trc_Tg_main() {
        var _this=this;
        
        _this.i = 0;
        
        _this.main2();
        while (1) {
          Tonyu.checkLoop();
          _this.gen();
          _this.update();
          
        }
      },
      fiber$main :function* _trc_Tg_f_main(_thread) {
        var _this=this;
        
        _this.i = 0;
        
        (yield* _this.fiber$main2(_thread));
        while (1) {
          yield null;
          (yield* _this.fiber$gen(_thread));
          (yield* _this.fiber$update(_thread));
          
        }
        
      },
      gen :function _trc_Tg_gen() {
        var _this=this;
        
        let pitch = Tonyu.globals.$distMax/Tonyu.globals.$themes.length;
        
        if (Tonyu.globals.$course.x>_this.i*pitch) {
          new Tonyu.classes.user.Theme({x: Tonyu.globals.$screenWidth+Tonyu.globals.$course.x,y: Tonyu.globals.$course.ymin-30,text: Tonyu.globals.$themes[_this.i]||"",size: 30});
          if (Tonyu.globals.$themes[_this.i]=="自動販売機") {
            new Tonyu.classes.user.Egg({x: Tonyu.globals.$screenWidth+Tonyu.globals.$course.x,y: Tonyu.globals.$course.ymin+50,vend: 1});
            
          }
          if (Tonyu.globals.$themes[_this.i]=="水晶") {
            Tonyu.globals.$rush=1;
            
          }
          _this.i++;
          for (let [e] of Tonyu.iterator2(_this.all(Tonyu.classes.user.Theme),1)) {
            if (e.x<Tonyu.globals.$course.x) {
              e.die();
              
            }
            
          }
          
        }
      },
      fiber$gen :function* _trc_Tg_f_gen(_thread) {
        var _this=this;
        
        let pitch = Tonyu.globals.$distMax/Tonyu.globals.$themes.length;
        
        if (Tonyu.globals.$course.x>_this.i*pitch) {
          new Tonyu.classes.user.Theme({x: Tonyu.globals.$screenWidth+Tonyu.globals.$course.x,y: Tonyu.globals.$course.ymin-30,text: Tonyu.globals.$themes[_this.i]||"",size: 30});
          if (Tonyu.globals.$themes[_this.i]=="自動販売機") {
            new Tonyu.classes.user.Egg({x: Tonyu.globals.$screenWidth+Tonyu.globals.$course.x,y: Tonyu.globals.$course.ymin+50,vend: 1});
            
          }
          if (Tonyu.globals.$themes[_this.i]=="水晶") {
            Tonyu.globals.$rush=1;
            
          }
          _this.i++;
          for (let [e] of Tonyu.iterator2(_this.all(Tonyu.classes.user.Theme),1)) {
            if (e.x<Tonyu.globals.$course.x) {
              e.die();
              
            }
            
          }
          
        }
        
      },
      main2 :function _trc_Tg_main2() {
        var _this=this;
        
        Tonyu.globals.$themes=['水晶\n自動販売機\n長靴\nにんにく\nぬいぐるみ\n白黒\n船\nスナック\nホテル\nひまわり\n樽\n探偵\n体操\n56\nキラキラ\nデカ\n桜\nTWIN\n耳\nゴールデン\n新聞\nキャンセル\nドーナツ\nにわとり\nピース\nサラダ\nファッション\nX\n半分\nグリーン\nエレベーター\nいか\nダイエット\n箱\nコロッケ\n和菓子\nトミー\n寝る\n動物園\nはたらくくるま\n魚肉ソーセージ\nNe\n月\n〒\nケーキ\n石碑\n吉田\n旅行\n285\nオレンジ\nアルバトロス'].join('').split("\n").reverse();
        return Tonyu.globals.$themes;
      },
      fiber$main2 :function* _trc_Tg_f_main2(_thread) {
        var _this=this;
        
        Tonyu.globals.$themes=['水晶\n自動販売機\n長靴\nにんにく\nぬいぐるみ\n白黒\n船\nスナック\nホテル\nひまわり\n樽\n探偵\n体操\n56\nキラキラ\nデカ\n桜\nTWIN\n耳\nゴールデン\n新聞\nキャンセル\nドーナツ\nにわとり\nピース\nサラダ\nファッション\nX\n半分\nグリーン\nエレベーター\nいか\nダイエット\n箱\nコロッケ\n和菓子\nトミー\n寝る\n動物園\nはたらくくるま\n魚肉ソーセージ\nNe\n月\n〒\nケーキ\n石碑\n吉田\n旅行\n285\nオレンジ\nアルバトロス'].join('').split("\n").reverse();
        return Tonyu.globals.$themes;
        
      },
      __dummy: false
    };
  },
  decls: {"methods":{"main":{"nowait":false,"isMain":true,"vtype":{"params":[],"returnValue":null}},"gen":{"nowait":false,"isMain":false,"vtype":{"params":[],"returnValue":null}},"main2":{"nowait":false,"isMain":false,"vtype":{"params":[],"returnValue":null}}},"fields":{"i":{}}}
});
Tonyu.klass.define({
  fullName: 'user.Theme',
  shortName: 'Theme',
  namespace: 'user',
  superclass: Tonyu.classes.kernel.Actor,
  includes: [],
  methods: function (__superClass) {
    return {
      main :function _trc_Theme_main() {
        var _this=this;
        
      },
      fiber$main :function* _trc_Theme_f_main(_thread) {
        var _this=this;
        
        
      },
      __dummy: false
    };
  },
  decls: {"methods":{"main":{"nowait":false,"isMain":true,"vtype":{"params":[],"returnValue":null}}},"fields":{}}
});
Tonyu.klass.define({
  fullName: 'user.Title',
  shortName: 'Title',
  namespace: 'user',
  superclass: Tonyu.classes.kernel.Actor,
  includes: [],
  methods: function (__superClass) {
    return {
      main :function _trc_Title_main() {
        var _this=this;
        
        Tonyu.globals.$Screen.setBGColor("#004");
        Tonyu.globals.$title="Crystal Cross";
        Tonyu.globals.$url="https://www.tonyu.jp/project/viewProject.cgi?mainkey=991&";
        Tonyu.globals.$problem="にほんでいちばんは〇である";
        Tonyu.globals.$ans="〇";
        _this.base=350;
        new Tonyu.classes.kernel.Label({x: 256,y: 100,text: Tonyu.globals.$title,size: 25});
        new Tonyu.classes.kernel.Label({x: 256,y: 50,text: "第５０回あほげー"});
        _this.b=new Tonyu.classes.kernel.Button({top: 200,text: "start",key: "space"});
        _this.update();
        _this.i=0;
        while (_this.b.clicked!=1) {
          Tonyu.checkLoop();
          _this.update();
          
        }
        _this.loadPage(Tonyu.classes.user.Course);
      },
      fiber$main :function* _trc_Title_f_main(_thread) {
        var _this=this;
        
        Tonyu.globals.$Screen.setBGColor("#004");
        Tonyu.globals.$title="Crystal Cross";
        Tonyu.globals.$url="https://www.tonyu.jp/project/viewProject.cgi?mainkey=991&";
        Tonyu.globals.$problem="にほんでいちばんは〇である";
        Tonyu.globals.$ans="〇";
        _this.base=350;
        new Tonyu.classes.kernel.Label({x: 256,y: 100,text: Tonyu.globals.$title,size: 25});
        new Tonyu.classes.kernel.Label({x: 256,y: 50,text: "第５０回あほげー"});
        _this.b=new Tonyu.classes.kernel.Button({top: 200,text: "start",key: "space"});
        (yield* _this.fiber$update(_thread));
        _this.i=0;
        while (_this.b.clicked!=1) {
          yield null;
          (yield* _this.fiber$update(_thread));
          
        }
        (yield* _this.fiber$loadPage(_thread, Tonyu.classes.user.Course));
        
      },
      __dummy: false
    };
  },
  decls: {"methods":{"main":{"nowait":false,"isMain":true,"vtype":{"params":[],"returnValue":null}}},"fields":{"base":{},"b":{},"i":{}}}
});

});

//# sourceMappingURL=concat.js.map