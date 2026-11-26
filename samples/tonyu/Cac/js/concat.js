import {Tonyu} from "tonyu2-runtime";
import * as __npm___hoge1e3_counter from '@hoge1e3/counter';
import "tonyu2-kernel";
if(!Tonyu.load)Tonyu.load=(_,f)=>f();
Tonyu.load({"compiler":{"namespace":"user","esm":true,"npmDependencies":{"@hoge1e3/counter":"^1.0.0"},"defaultSuperClass":"kernel.Actor","dependingProjects":[{"npm":"tonyu2-kernel"}]},"run":{"mainClass":"user.Main","bootClass":"kernel.Boot","globals":{"$defaultFPS":60,"$imageSmoothingDisabled":true,"$soundLoadAndDecode":false}},"plugins":{},"kernelEditable":false,"language":"tonyu","version":1740040693405}, ()=>{
Tonyu.klass.define({
  fullName: 'user.Main',
  shortName: 'Main',
  namespace: 'user',
  superclass: Tonyu.classes.kernel.Actor,
  includes: [],
  methods: function (__superClass) {
    return {
      main :function _trc_Main_main() {
        var _this=this;
        
        _this.x=_this.y=16;
        _this.p=- 1;
        Tonyu.globals.$p=new Tonyu.classes.user.Player({x: Tonyu.globals.$screenWidth/2,y: 0});
        Tonyu.globals.$Screen.setBGColor("#08f");
        _this.c=- 100;
        _this.ord=0;
        Tonyu.globals.$score=0;
        Tonyu.globals.$time=60;
        new Tonyu.classes.kernel.Label({template: "Score $score Time=$time",size: 30,x: 300,y: 50,fillStyle: "black"});
        for (let i = 16;
         i<Tonyu.globals.$screenWidth ; i+=32) {
          Tonyu.checkLoop();
          {
            new Tonyu.classes.user.Cac({x: i,y: Tonyu.globals.$screenHeight-16});
          }
        }
        Tonyu.globals.$ren=0;
        while (Tonyu.globals.$time>=0&&! Tonyu.globals.$p.isDead()) {
          Tonyu.checkLoop();
          _this.c+=40;
          Tonyu.globals.$ren*=0.9;
          if (Tonyu.globals.$frameCount%60==59) {
            Tonyu.globals.$time--;
            
          }
          if (Tonyu.globals.$frameCount%60==0) {
            _this.ord++;
            if (Tonyu.globals.$p.x<Tonyu.globals.$screenWidth/2) {
              new Tonyu.classes.user.Enemy({tx: _this.rnd(Tonyu.globals.$screenWidth/2,Tonyu.globals.$screenWidth-16),x: Tonyu.globals.$screenWidth,y: _this.rnd(Tonyu.globals.$screenHeight/3*2,Tonyu.globals.$screenHeight-160),ord: _this.ord});
              
            } else {
              new Tonyu.classes.user.Enemy({x: 0,tx: _this.rnd(16,Tonyu.globals.$screenWidth/2),y: _this.rnd(Tonyu.globals.$screenHeight/3*2,Tonyu.globals.$screenHeight-160),ord: _this.ord});
              
            }
            
          }
          _this.update();
          
        }
        _this.mesg=['Score ',Tonyu.globals.$score].join('');
        new Tonyu.classes.kernel.Button({top: Tonyu.globals.$screenHeight-100,text: "Replay",onClick: (function anonymous_1315() {
          
          Tonyu.globals.$hard=0;
          _this.loadPage(Tonyu.classes.user.Title);
        }),key: "space"});
        _this.btn=new Tonyu.classes.kernel.Button({top: Tonyu.globals.$screenHeight-200,text: "Share",onClick: (function anonymous_1433() {
          
          _this.tweet();
        }),key: "s"});
      },
      fiber$main :function* _trc_Main_f_main(_thread) {
        var _this=this;
        
        _this.x=_this.y=16;
        _this.p=- 1;
        Tonyu.globals.$p=new Tonyu.classes.user.Player({x: Tonyu.globals.$screenWidth/2,y: 0});
        Tonyu.globals.$Screen.setBGColor("#08f");
        _this.c=- 100;
        _this.ord=0;
        Tonyu.globals.$score=0;
        Tonyu.globals.$time=60;
        new Tonyu.classes.kernel.Label({template: "Score $score Time=$time",size: 30,x: 300,y: 50,fillStyle: "black"});
        for (let i = 16;
         i<Tonyu.globals.$screenWidth ; i+=32) {
          yield null;
          {
            new Tonyu.classes.user.Cac({x: i,y: Tonyu.globals.$screenHeight-16});
          }
        }
        Tonyu.globals.$ren=0;
        while (Tonyu.globals.$time>=0&&! Tonyu.globals.$p.isDead()) {
          yield null;
          _this.c+=40;
          Tonyu.globals.$ren*=0.9;
          if (Tonyu.globals.$frameCount%60==59) {
            Tonyu.globals.$time--;
            
          }
          if (Tonyu.globals.$frameCount%60==0) {
            _this.ord++;
            if (Tonyu.globals.$p.x<Tonyu.globals.$screenWidth/2) {
              new Tonyu.classes.user.Enemy({tx: _this.rnd(Tonyu.globals.$screenWidth/2,Tonyu.globals.$screenWidth-16),x: Tonyu.globals.$screenWidth,y: _this.rnd(Tonyu.globals.$screenHeight/3*2,Tonyu.globals.$screenHeight-160),ord: _this.ord});
              
            } else {
              new Tonyu.classes.user.Enemy({x: 0,tx: _this.rnd(16,Tonyu.globals.$screenWidth/2),y: _this.rnd(Tonyu.globals.$screenHeight/3*2,Tonyu.globals.$screenHeight-160),ord: _this.ord});
              
            }
            
          }
          (yield* _this.fiber$update(_thread));
          
        }
        _this.mesg=['Score ',Tonyu.globals.$score].join('');
        new Tonyu.classes.kernel.Button({top: Tonyu.globals.$screenHeight-100,text: "Replay",onClick: (function anonymous_1315() {
          
          Tonyu.globals.$hard=0;
          _this.loadPage(Tonyu.classes.user.Title);
        }),key: "space"});
        _this.btn=new Tonyu.classes.kernel.Button({top: Tonyu.globals.$screenHeight-200,text: "Share",onClick: (function anonymous_1433() {
          
          _this.tweet();
        }),key: "s"});
        
      },
      dying :function _trc_Main_dying(d) {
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
      fiber$dying :function* _trc_Main_f_dying(_thread,d) {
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
      tweet :function _trc_Main_tweet() {
        var _this=this;
        
        _this.btn.die();
        Tonyu.globals.$WebPage.openSharePost(['【',Tonyu.globals.$title,'】 ',_this.mesg].join(''),Tonyu.globals.$url,"ahoge,tonyu2");
      },
      fiber$tweet :function* _trc_Main_f_tweet(_thread) {
        var _this=this;
        
        _this.btn.die();
        Tonyu.globals.$WebPage.openSharePost(['【',Tonyu.globals.$title,'】 ',_this.mesg].join(''),Tonyu.globals.$url,"ahoge,tonyu2");
        
      },
      __dummy: false
    };
  },
  decls: {"methods":{"main":{"nowait":false,"isMain":true,"vtype":{"params":[],"returnValue":null}},"dying":{"nowait":false,"isMain":false,"vtype":{"params":[null],"returnValue":null}},"tweet":{"nowait":false,"isMain":false,"vtype":{"params":[],"returnValue":null}}},"fields":{"c":{},"ord":{},"mesg":{},"btn":{}}}
});
Tonyu.klass.define({
  fullName: 'user.Bullet',
  shortName: 'Bullet',
  namespace: 'user',
  superclass: Tonyu.classes.kernel.Actor,
  includes: [],
  methods: function (__superClass) {
    return {
      main :function _trc_Bullet_main() {
        var _this=this;
        
        _this.width=_this.height=10;
        _this.fillStyle="red";
        while (true) {
          Tonyu.checkLoop();
          _this.x+=10;
          if (_this.screenOut()) {
            _this.die();
          }
          _this.update();
          
        }
      },
      fiber$main :function* _trc_Bullet_f_main(_thread) {
        var _this=this;
        
        _this.width=_this.height=10;
        _this.fillStyle="red";
        while (true) {
          yield null;
          _this.x+=10;
          if (_this.screenOut()) {
            _this.die();
          }
          (yield* _this.fiber$update(_thread));
          
        }
        
      },
      __dummy: false
    };
  },
  decls: {"methods":{"main":{"nowait":false,"isMain":true,"vtype":{"params":[],"returnValue":null}}},"fields":{}}
});
Tonyu.klass.define({
  fullName: 'user.Enemy',
  shortName: 'Enemy',
  namespace: 'user',
  superclass: Tonyu.classes.kernel.Actor,
  includes: [],
  methods: function (__superClass) {
    return {
      main :function _trc_Enemy_main() {
        var _this=this;
        
        _this.clu=_this;
        _this.vy=0;
        _this.rndFloat(- 10,10);
        _this.vx=0;
        _this.p=1;
        ;
        
        new Tonyu.classes.user.Fri({pa: _this});
        _this.fl=_this.rnd()*0.2;
        while (true) {
          Tonyu.checkLoop();
          if (_this.tx) {
            _this.x+=_this.sgn(_this.tx-_this.x)*5;
            if (_this.abs(_this.x-_this.tx)<10) {
              _this.tx=null;
            }
            
          }
          _this.y-=_this.fl;
          if (_this.pa) {
            _this.x=_this.pa.x+_this.ox;
            _this.y=_this.pa.y+_this.oy;
            if (_this.rnd(60)==0) {
              _this.e=_this.crs();
              if (_this.e) {
                _this.x+=(_this.x-_this.e.x)/5;
                _this.y+=(_this.y-_this.e.y)/5;
                _this.reloc();
                
              }
              
            }
            if (_this.pa.clu!=_this.clu) {
              _this.clu=_this.pa.clu;
              
            }
            
          } else {
            if (_this.mv) {
              _this.x+=_this.vx;
              _this.y+=_this.vy;
              _this.vx*=0.9;
              _this.vy*=0.9;
              
            }
          }
          if (_this.mv||_this.rnd(30)==0) {
            _this.e=_this.cr();
            if (_this.e) {
              _this.stick(_this.e);
              
            }
            
          }
          if (_this.crashTo(Tonyu.classes.user.Cac)) {
            _this.clu.diep();
            
          }
          if (_this.clu.isDead()) {
            _this.diep();
            
          }
          if (_this.x<0) {
            _this.clu.x++;
            
          }
          if (_this.x>Tonyu.globals.$screenWidth) {
            _this.clu.x--;
            
          }
          _this.b=_this.crashTo(Tonyu.classes.user.Bullet);
          if (_this.b) {
            _this.b.die();
            _this.die();
            
          }
          _this.update();
          
        }
      },
      fiber$main :function* _trc_Enemy_f_main(_thread) {
        var _this=this;
        
        _this.clu=_this;
        _this.vy=0;
        _this.rndFloat(- 10,10);
        _this.vx=0;
        _this.p=1;
        ;
        
        new Tonyu.classes.user.Fri({pa: _this});
        _this.fl=_this.rnd()*0.2;
        while (true) {
          yield null;
          if (_this.tx) {
            _this.x+=_this.sgn(_this.tx-_this.x)*5;
            if (_this.abs(_this.x-_this.tx)<10) {
              _this.tx=null;
            }
            
          }
          _this.y-=_this.fl;
          if (_this.pa) {
            _this.x=_this.pa.x+_this.ox;
            _this.y=_this.pa.y+_this.oy;
            if (_this.rnd(60)==0) {
              _this.e=(yield* _this.fiber$crs(_thread));
              if (_this.e) {
                _this.x+=(_this.x-_this.e.x)/5;
                _this.y+=(_this.y-_this.e.y)/5;
                (yield* _this.fiber$reloc(_thread));
                
              }
              
            }
            if (_this.pa.clu!=_this.clu) {
              _this.clu=_this.pa.clu;
              
            }
            
          } else {
            if (_this.mv) {
              _this.x+=_this.vx;
              _this.y+=_this.vy;
              _this.vx*=0.9;
              _this.vy*=0.9;
              
            }
          }
          if (_this.mv||_this.rnd(30)==0) {
            _this.e=(yield* _this.fiber$cr(_thread));
            if (_this.e) {
              (yield* _this.fiber$stick(_thread, _this.e));
              
            }
            
          }
          if (_this.crashTo(Tonyu.classes.user.Cac)) {
            _this.clu.diep();
            
          }
          if (_this.clu.isDead()) {
            (yield* _this.fiber$diep(_thread));
            
          }
          if (_this.x<0) {
            _this.clu.x++;
            
          }
          if (_this.x>Tonyu.globals.$screenWidth) {
            _this.clu.x--;
            
          }
          _this.b=_this.crashTo(Tonyu.classes.user.Bullet);
          if (_this.b) {
            _this.b.die();
            _this.die();
            
          }
          (yield* _this.fiber$update(_thread));
          
        }
        
      },
      diep :function _trc_Enemy_diep() {
        var _this=this;
        
        if (_this.isDead()) {
          return _this;
        }
        Tonyu.globals.$ren++;
        _this.ren=_this.floor(Tonyu.globals.$ren);
        new Tonyu.classes.user.Po({x: _this.x,y: _this.y});
        _this.die();
      },
      fiber$diep :function* _trc_Enemy_f_diep(_thread) {
        var _this=this;
        
        if (_this.isDead()) {
          return _this;
        }
        Tonyu.globals.$ren++;
        _this.ren=_this.floor(Tonyu.globals.$ren);
        new Tonyu.classes.user.Po({x: _this.x,y: _this.y});
        _this.die();
        
      },
      __getter__mv :function _trc_Enemy___getter__mv() {
        var _this=this;
        
        return _this.dist(_this.clu.vx,_this.clu.vy)>1;
      },
      acc :function _trc_Enemy_acc(x,y) {
        var _this=this;
        
        if (_this.clu.ord<_this.ord) {
          return _this.clu.acc(x,y);
        }
        _this.vx=x*0.3;
        _this.vy=y*0.3;
      },
      fiber$acc :function* _trc_Enemy_f_acc(_thread,x,y) {
        var _this=this;
        
        if (_this.clu.ord<_this.ord) {
          return _this.clu.acc(x,y);
        }
        _this.vx=x*0.3;
        _this.vy=y*0.3;
        
      },
      stick :function _trc_Enemy_stick(to) {
        var _this=this;
        
        if (_this.ord<to.ord) {
          to.vx=_this.vx;
          to.vy=_this.vy;
          return to.stick(_this);
          
        }
        _this.pa=to;
        _this.clu=(to);
        _this.reloc();
        _this.clu.vx=_this.vx;
        _this.clu.vy=_this.vy;
        _this.vx=_this.vy=0;
      },
      fiber$stick :function* _trc_Enemy_f_stick(_thread,to) {
        var _this=this;
        
        if (_this.ord<to.ord) {
          to.vx=_this.vx;
          to.vy=_this.vy;
          return to.stick(_this);
          
        }
        _this.pa=to;
        _this.clu=(to);
        (yield* _this.fiber$reloc(_thread));
        _this.clu.vx=_this.vx;
        _this.clu.vy=_this.vy;
        _this.vx=_this.vy=0;
        
      },
      reloc :function _trc_Enemy_reloc() {
        var _this=this;
        
        _this.ox=_this.x-_this.pa.x;
        _this.oy=_this.y-_this.pa.y;
      },
      fiber$reloc :function* _trc_Enemy_f_reloc(_thread) {
        var _this=this;
        
        _this.ox=_this.x-_this.pa.x;
        _this.oy=_this.y-_this.pa.y;
        
      },
      cr :function _trc_Enemy_cr() {
        var _this=this;
        
        return _this.allCrash(Tonyu.classes.user.Enemy).filter(((e)=>(e.clu!=_this.clu)))[0];
      },
      fiber$cr :function* _trc_Enemy_f_cr(_thread) {
        var _this=this;
        
        return _this.allCrash(Tonyu.classes.user.Enemy).filter(((e)=>(e.clu!=_this.clu)))[0];
        
      },
      crs :function _trc_Enemy_crs() {
        var _this=this;
        
        return _this.allCrash(Tonyu.classes.user.Enemy).filter(((e)=>(e.clu==_this.clu)))[0];
      },
      fiber$crs :function* _trc_Enemy_f_crs(_thread) {
        var _this=this;
        
        return _this.allCrash(Tonyu.classes.user.Enemy).filter(((e)=>(e.clu==_this.clu)))[0];
        
      },
      toString :function _trc_Enemy_toString() {
        var _this=this;
        
        return [_this.ord,'(',_this.clu.ord,')'].join('');
      },
      fiber$toString :function* _trc_Enemy_f_toString(_thread) {
        var _this=this;
        
        return [_this.ord,'(',_this.clu.ord,')'].join('');
        
      },
      __dummy: false
    };
  },
  decls: {"methods":{"main":{"nowait":false,"isMain":true,"vtype":{"params":[],"returnValue":null}},"diep":{"nowait":false,"isMain":false,"vtype":{"params":[],"returnValue":null}},"__getter__mv":{"nowait":true,"isMain":false,"vtype":{"params":[],"returnValue":null}},"acc":{"nowait":false,"isMain":false,"vtype":{"params":[null,null],"returnValue":null}},"stick":{"nowait":false,"isMain":false,"vtype":{"params":[null],"returnValue":null}},"reloc":{"nowait":false,"isMain":false,"vtype":{"params":[],"returnValue":null}},"cr":{"nowait":false,"isMain":false,"vtype":{"params":[],"returnValue":null}},"crs":{"nowait":false,"isMain":false,"vtype":{"params":[],"returnValue":null}},"toString":{"nowait":false,"isMain":false,"vtype":{"params":[],"returnValue":null}}},"fields":{"clu":{},"vy":{},"vx":{},"fl":{},"tx":{},"pa":{},"ox":{},"oy":{},"e":{},"b":{},"ren":{},"ord":{}}}
});
Tonyu.klass.define({
  fullName: 'user.Player',
  shortName: 'Player',
  namespace: 'user',
  superclass: Tonyu.classes.kernel.Actor,
  includes: [],
  methods: function (__superClass) {
    return {
      main :function _trc_Player_main() {
        var _this=this;
        
        _this.a=new Tonyu.classes.kernel.APad;
        _this.p=Tonyu.globals.$pat_h;
        _this.vy=0;
        while (true) {
          Tonyu.checkLoop();
          _this.x+=_this.a.vx*5;
          _this.x=_this.clamp(_this.x,0,Tonyu.globals.$screenWidth);
          _this.y+=_this.vy;
          if (_this.a.vy>0) {
            _this.vy+=_this.a.vy*0.3;
            
          }
          _this.vy+=0.1;
          _this.vy*=0.95;
          _this.e=_this.crashTo(Tonyu.classes.user.Enemy);
          if (_this.e) {
            _this.e.acc(_this.e.x-_this.x,_this.e.y-_this.y);
            _this.vy=- 8;
            
          }
          if (_this.crashTo(Tonyu.classes.user.Cac)) {
            _this.die();
            new Tonyu.classes.user.Yar({x: _this.x,y: _this.y});
            
          }
          _this.update();
          
        }
      },
      fiber$main :function* _trc_Player_f_main(_thread) {
        var _this=this;
        
        _this.a=new Tonyu.classes.kernel.APad;
        _this.p=Tonyu.globals.$pat_h;
        _this.vy=0;
        while (true) {
          yield null;
          _this.x+=_this.a.vx*5;
          _this.x=_this.clamp(_this.x,0,Tonyu.globals.$screenWidth);
          _this.y+=_this.vy;
          if (_this.a.vy>0) {
            _this.vy+=_this.a.vy*0.3;
            
          }
          _this.vy+=0.1;
          _this.vy*=0.95;
          _this.e=_this.crashTo(Tonyu.classes.user.Enemy);
          if (_this.e) {
            _this.e.acc(_this.e.x-_this.x,_this.e.y-_this.y);
            _this.vy=- 8;
            
          }
          if (_this.crashTo(Tonyu.classes.user.Cac)) {
            _this.die();
            new Tonyu.classes.user.Yar({x: _this.x,y: _this.y});
            
          }
          (yield* _this.fiber$update(_thread));
          
        }
        
      },
      __dummy: false
    };
  },
  decls: {"methods":{"main":{"nowait":false,"isMain":true,"vtype":{"params":[],"returnValue":null}}},"fields":{"a":{},"vy":{},"e":{}}}
});
Tonyu.klass.define({
  fullName: 'user.Cac',
  shortName: 'Cac',
  namespace: 'user',
  superclass: Tonyu.classes.kernel.Actor,
  includes: [],
  methods: function (__superClass) {
    return {
      main :function _trc_Cac_main() {
        var _this=this;
        
        _this.p=Tonyu.globals.$pat_c;
      },
      fiber$main :function* _trc_Cac_f_main(_thread) {
        var _this=this;
        
        _this.p=Tonyu.globals.$pat_c;
        
      },
      __dummy: false
    };
  },
  decls: {"methods":{"main":{"nowait":false,"isMain":true,"vtype":{"params":[],"returnValue":null}}},"fields":{}}
});
Tonyu.klass.define({
  fullName: 'user.Fri',
  shortName: 'Fri',
  namespace: 'user',
  superclass: Tonyu.classes.kernel.Actor,
  includes: [],
  methods: function (__superClass) {
    return {
      main :function _trc_Fri_main() {
        var _this=this;
        
        _this.p=Tonyu.globals.$pat_h;
        _this.scaleX=0.5;
        while (! _this.pa.isDead()) {
          Tonyu.checkLoop();
          if (Tonyu.globals.$frameCount%60==0) {
            _this.rotation+=_this.rnd(90)+30;
            
          }
          _this.position.set(_this.pa.position);
          _this.update();
          
        }
        _this.scaleX=1;
        _this.vx=_this.rndFloat(- 3,3);
        _this.vy=- 10;
        _this.ren=_this.pa.ren;
        new Tonyu.classes.user.Pnt({x: _this.x,y: _this.y,pn: _this.ren*100});
        while (true) {
          Tonyu.checkLoop();
          if (Tonyu.globals.$frameCount%4==0) {
            _this.rotation+=90;
            
          }
          _this.x+=_this.vx;
          _this.y+=_this.vy;
          _this.vy+=0.05;
          _this.vy*=0.99;
          _this.vy=_this.clamp(_this.vy,- 10,2/_this.ren);
          if (_this.x<0) {
            _this.vx=_this.abs(_this.vx);
            
          }
          if (_this.x>Tonyu.globals.$screenWidth) {
            _this.vx=- _this.abs(_this.vx);
            ;
            
            
          }
          if (_this.crashTo(Tonyu.classes.user.Cac)) {
            _this.die();
            new Tonyu.classes.user.Yar({x: _this.x,y: _this.y});
            new Tonyu.classes.user.Pnt({x: _this.x,y: _this.y,pn: - 500});
            _this.die();
            
          }
          if (_this.vy>0&&_this.crashTo(Tonyu.classes.user.Player)) {
            new Tonyu.classes.user.Pnt({x: _this.x,y: _this.y,pn: _this.ren*100});
            _this.die();
            
          }
          _this.update();
          
        }
      },
      fiber$main :function* _trc_Fri_f_main(_thread) {
        var _this=this;
        
        _this.p=Tonyu.globals.$pat_h;
        _this.scaleX=0.5;
        while (! _this.pa.isDead()) {
          yield null;
          if (Tonyu.globals.$frameCount%60==0) {
            _this.rotation+=_this.rnd(90)+30;
            
          }
          _this.position.set(_this.pa.position);
          (yield* _this.fiber$update(_thread));
          
        }
        _this.scaleX=1;
        _this.vx=_this.rndFloat(- 3,3);
        _this.vy=- 10;
        _this.ren=_this.pa.ren;
        new Tonyu.classes.user.Pnt({x: _this.x,y: _this.y,pn: _this.ren*100});
        while (true) {
          yield null;
          if (Tonyu.globals.$frameCount%4==0) {
            _this.rotation+=90;
            
          }
          _this.x+=_this.vx;
          _this.y+=_this.vy;
          _this.vy+=0.05;
          _this.vy*=0.99;
          _this.vy=_this.clamp(_this.vy,- 10,2/_this.ren);
          if (_this.x<0) {
            _this.vx=_this.abs(_this.vx);
            
          }
          if (_this.x>Tonyu.globals.$screenWidth) {
            _this.vx=- _this.abs(_this.vx);
            ;
            
            
          }
          if (_this.crashTo(Tonyu.classes.user.Cac)) {
            _this.die();
            new Tonyu.classes.user.Yar({x: _this.x,y: _this.y});
            new Tonyu.classes.user.Pnt({x: _this.x,y: _this.y,pn: - 500});
            _this.die();
            
          }
          if (_this.vy>0&&_this.crashTo(Tonyu.classes.user.Player)) {
            new Tonyu.classes.user.Pnt({x: _this.x,y: _this.y,pn: _this.ren*100});
            _this.die();
            
          }
          (yield* _this.fiber$update(_thread));
          
        }
        
      },
      __dummy: false
    };
  },
  decls: {"methods":{"main":{"nowait":false,"isMain":true,"vtype":{"params":[],"returnValue":null}}},"fields":{"pa":{},"vx":{},"vy":{},"ren":{}}}
});
Tonyu.klass.define({
  fullName: 'user.Po',
  shortName: 'Po',
  namespace: 'user',
  superclass: Tonyu.classes.kernel.Actor,
  includes: [],
  methods: function (__superClass) {
    return {
      main :function _trc_Po_main() {
        var _this=this;
        
        _this.p=Tonyu.globals.$pat_po;
        _this.updateEx(10);
        _this.die();
      },
      fiber$main :function* _trc_Po_f_main(_thread) {
        var _this=this;
        
        _this.p=Tonyu.globals.$pat_po;
        (yield* _this.fiber$updateEx(_thread, 10));
        _this.die();
        
      },
      __dummy: false
    };
  },
  decls: {"methods":{"main":{"nowait":false,"isMain":true,"vtype":{"params":[],"returnValue":null}}},"fields":{}}
});
Tonyu.klass.define({
  fullName: 'user.Pnt',
  shortName: 'Pnt',
  namespace: 'user',
  superclass: Tonyu.classes.kernel.Actor,
  includes: [],
  methods: function (__superClass) {
    return {
      main :function _trc_Pnt_main() {
        var _this=this;
        
        Tonyu.globals.$score+=_this.pn;
        _this.size=(_this.abs(_this.pn)/100)+20;
        _this.text=_this.pn;
        if (_this.pn<0) {
          _this.fillStyle="red";
        }
        for (let i = 0;
         i<60 ; i++) {
          Tonyu.checkLoop();
          {
            _this.y--;
            _this.update();
          }
        }
        _this.updateEx(60);
        _this.die();
      },
      fiber$main :function* _trc_Pnt_f_main(_thread) {
        var _this=this;
        
        Tonyu.globals.$score+=_this.pn;
        _this.size=(_this.abs(_this.pn)/100)+20;
        _this.text=_this.pn;
        if (_this.pn<0) {
          _this.fillStyle="red";
        }
        for (let i = 0;
         i<60 ; i++) {
          yield null;
          {
            _this.y--;
            (yield* _this.fiber$update(_thread));
          }
        }
        (yield* _this.fiber$updateEx(_thread, 60));
        _this.die();
        
      },
      __dummy: false
    };
  },
  decls: {"methods":{"main":{"nowait":false,"isMain":true,"vtype":{"params":[],"returnValue":null}}},"fields":{"pn":{}}}
});
Tonyu.klass.define({
  fullName: 'user.Yar',
  shortName: 'Yar',
  namespace: 'user',
  superclass: Tonyu.classes.kernel.Actor,
  includes: [],
  methods: function (__superClass) {
    return {
      main :function _trc_Yar_main() {
        var _this=this;
        
        _this.p=Tonyu.globals.$pat_h;
        _this.rotation=90;
        _this.updateEx(60);
        for (let i = 0;
         i<60 ; i++) {
          Tonyu.checkLoop();
          {
            _this.y++;
            _this.rotation+=90;
            _this.update();
          }
        }
        _this.updateEx(60);
        _this.die();
      },
      fiber$main :function* _trc_Yar_f_main(_thread) {
        var _this=this;
        
        _this.p=Tonyu.globals.$pat_h;
        _this.rotation=90;
        (yield* _this.fiber$updateEx(_thread, 60));
        for (let i = 0;
         i<60 ; i++) {
          yield null;
          {
            _this.y++;
            _this.rotation+=90;
            (yield* _this.fiber$update(_thread));
          }
        }
        (yield* _this.fiber$updateEx(_thread, 60));
        _this.die();
        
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
        
        Tonyu.globals.$title="Haniwa Saboten";
        Tonyu.globals.$url="https://www.tonyu.jp/project/viewProject.cgi?mainkey=991&";
        Tonyu.globals.$problem="にほんでいちばんは〇である";
        Tonyu.globals.$ans="〇";
        _this.base=350;
        new Tonyu.classes.kernel.Label({x: 256,y: 100,text: Tonyu.globals.$title,size: 25});
        new Tonyu.classes.kernel.Label({x: 256,y: 50,text: "第51回あほげー"});
        _this.b=new Tonyu.classes.kernel.Button({top: 200,text: "start",key: "space"});
        _this.update();
        _this.i=0;
        while (_this.b.clicked!=1) {
          Tonyu.checkLoop();
          _this.update();
          
        }
        _this.loadPage(Tonyu.classes.user.Main);
      },
      fiber$main :function* _trc_Title_f_main(_thread) {
        var _this=this;
        
        Tonyu.globals.$title="Haniwa Saboten";
        Tonyu.globals.$url="https://www.tonyu.jp/project/viewProject.cgi?mainkey=991&";
        Tonyu.globals.$problem="にほんでいちばんは〇である";
        Tonyu.globals.$ans="〇";
        _this.base=350;
        new Tonyu.classes.kernel.Label({x: 256,y: 100,text: Tonyu.globals.$title,size: 25});
        new Tonyu.classes.kernel.Label({x: 256,y: 50,text: "第51回あほげー"});
        _this.b=new Tonyu.classes.kernel.Button({top: 200,text: "start",key: "space"});
        (yield* _this.fiber$update(_thread));
        _this.i=0;
        while (_this.b.clicked!=1) {
          yield null;
          (yield* _this.fiber$update(_thread));
          
        }
        (yield* _this.fiber$loadPage(_thread, Tonyu.classes.user.Main));
        
      },
      __dummy: false
    };
  },
  decls: {"methods":{"main":{"nowait":false,"isMain":true,"vtype":{"params":[],"returnValue":null}}},"fields":{"base":{},"b":{},"i":{}}}
});

});
export default Tonyu.classes.user;

//# sourceMappingURL=concat.js.map