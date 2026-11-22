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
        _this.p=0;
        new Tonyu.classes.user.Player({x: Tonyu.globals.$screenWidth/2,y: 0});
        Tonyu.globals.$Screen.setBGColor("skyblue");
        _this.c=- 100;
        _this.ord=0;
        for (let i = 16;
         i<Tonyu.globals.$screenWidth ; i+=32) {
          Tonyu.checkLoop();
          {
            new Tonyu.classes.user.Cac({x: i,y: Tonyu.globals.$screenHeight-16});
          }
        }
        while (_this.x<2000) {
          Tonyu.checkLoop();
          _this.c+=40;
          if (Tonyu.globals.$frameCount%80==0) {
            _this.ord++;
            new Tonyu.classes.user.Enemy({x: Tonyu.globals.$screenWidth,y: _this.rnd(Tonyu.globals.$screenHeight/3*2,Tonyu.globals.$screenHeight-160),ord: _this.ord});
            
          }
          _this.update();
          
        }
        _this.cnt;
      },
      fiber$main :function* _trc_Main_f_main(_thread) {
        var _this=this;
        
        _this.x=_this.y=16;
        _this.p=0;
        new Tonyu.classes.user.Player({x: Tonyu.globals.$screenWidth/2,y: 0});
        Tonyu.globals.$Screen.setBGColor("skyblue");
        _this.c=- 100;
        _this.ord=0;
        for (let i = 16;
         i<Tonyu.globals.$screenWidth ; i+=32) {
          yield null;
          {
            new Tonyu.classes.user.Cac({x: i,y: Tonyu.globals.$screenHeight-16});
          }
        }
        while (_this.x<2000) {
          yield null;
          _this.c+=40;
          if (Tonyu.globals.$frameCount%80==0) {
            _this.ord++;
            new Tonyu.classes.user.Enemy({x: Tonyu.globals.$screenWidth,y: _this.rnd(Tonyu.globals.$screenHeight/3*2,Tonyu.globals.$screenHeight-160),ord: _this.ord});
            
          }
          (yield* _this.fiber$update(_thread));
          
        }
        _this.cnt;
        
      },
      __dummy: false
    };
  },
  decls: {"methods":{"main":{"nowait":false,"isMain":true,"vtype":{"params":[],"returnValue":null}}},"fields":{"c":{},"ord":{},"cnt":{}}}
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
        _this.fl=_this.rnd()*0.2;
        _this.tx=_this.rnd(16,Tonyu.globals.$screenHeight-16);
        _this.x=(_this.tx<Tonyu.globals.$screenHeight/2?0:Tonyu.globals.$screenHeight);
        while (true) {
          Tonyu.checkLoop();
          _this.drawText(_this.x,_this.y,_this+"","black");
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
            _this.clu.die();
            
          }
          if (_this.clu.isDead()) {
            _this.die();
            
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
        _this.fl=_this.rnd()*0.2;
        _this.tx=_this.rnd(16,Tonyu.globals.$screenHeight-16);
        _this.x=(_this.tx<Tonyu.globals.$screenHeight/2?0:Tonyu.globals.$screenHeight);
        while (true) {
          yield null;
          _this.drawText(_this.x,_this.y,_this+"","black");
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
            _this.clu.die();
            
          }
          if (_this.clu.isDead()) {
            _this.die();
            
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
        _this.alpha=128;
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
        _this.alpha=128;
        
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
  decls: {"methods":{"main":{"nowait":false,"isMain":true,"vtype":{"params":[],"returnValue":null}},"__getter__mv":{"nowait":true,"isMain":false,"vtype":{"params":[],"returnValue":null}},"acc":{"nowait":false,"isMain":false,"vtype":{"params":[null,null],"returnValue":null}},"stick":{"nowait":false,"isMain":false,"vtype":{"params":[null],"returnValue":null}},"reloc":{"nowait":false,"isMain":false,"vtype":{"params":[],"returnValue":null}},"cr":{"nowait":false,"isMain":false,"vtype":{"params":[],"returnValue":null}},"crs":{"nowait":false,"isMain":false,"vtype":{"params":[],"returnValue":null}},"toString":{"nowait":false,"isMain":false,"vtype":{"params":[],"returnValue":null}}},"fields":{"clu":{},"vy":{},"vx":{},"fl":{},"tx":{},"pa":{},"ox":{},"oy":{},"e":{},"b":{},"ord":{}}}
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
          _this.y+=_this.vy;
          _this.vy+=0.1;
          _this.vy*=0.95;
          _this.e=_this.crashTo(Tonyu.classes.user.Enemy);
          if (_this.e) {
            _this.e.acc(_this.e.x-_this.x,_this.e.y-_this.y);
            _this.vy=- 8;
            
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
          _this.y+=_this.vy;
          _this.vy+=0.1;
          _this.vy*=0.95;
          _this.e=_this.crashTo(Tonyu.classes.user.Enemy);
          if (_this.e) {
            _this.e.acc(_this.e.x-_this.x,_this.e.y-_this.y);
            _this.vy=- 8;
            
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

});
export default Tonyu.classes.user;

//# sourceMappingURL=concat.js.map