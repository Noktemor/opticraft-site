#!/usr/bin/env python3
"""Export the public catalog from an OptiCraft checkout. Python standard library only."""
import argparse,json,re,shutil
from hashlib import sha256
from pathlib import Path
parser=argparse.ArgumentParser()
parser.add_argument('game',type=Path,help='OptiCraft root containing VERSION, assets and src')
parser.add_argument('--site',type=Path,default=Path(__file__).resolve().parents[1])
a=parser.parse_args(); game=a.game.resolve(); site=a.site.resolve()
def read(p): return (game/p).read_text(encoding='utf-8')
def load(p): return json.loads(read(p))
def clean(s):return re.sub(r'/\*.*?\*/|//[^\n]*','',s,flags=re.S)
def slug(s):return re.sub(r'[^a-z0-9]+','_',s.lower()).strip('_')
def split(s):return [v.strip() for v in s.split(',') if v.strip()]
def rows(path,pattern):return re.findall(pattern,clean(read(path)),re.S)
lang=load('assets/lang/ru.json')
atlas=load('assets/atlases/blocks_main.atlas.json')['sprites']
config={}
for path,ns in [('src/utils/configs/Config_Mobs.h','Config'),('src/mobs/Celestial_Boss_Rules.h','Celestial_Boss_Rules'),('src/mobs/Rift_Watch.h','Rift_Watch'),('src/mobs/Honey_Badger_Rules.h','Honey_Badger'),('src/mobs/Bat_Rules.h','Bat_Rules'),('src/entities/hostile/Heathwatch_Wisp.h','Heathwatch_Wisp'),('src/entities/hostile/Heathwatch_Weaver.h','Heathwatch_Weaver'),('src/mobs/Cold_Family_Rules.h','Cold_Family')]:
 for k,v in re.findall(r'\b(\w+)\s*=\s*(-?(?:\d+(?:\.\d*)?|\.\d+))f?\s*(?=[,;])',clean(read(path))):
  config[ns+'::'+k]=float(v) if '.' in v else int(v)
def val(v):
 v=v.strip()
 if v in config:return config[v]
 if v=='true':return True
 if v=='false':return False
 try:return float(v.rstrip('f')) if '.' in v else int(v)
 except ValueError:return None
def name(raw,prefix='mob',key=None):return lang.get(prefix+'.'+(key or slug(raw)),raw)
def model(v):return v.strip('"').split('/')[-1].removesuffix('.glb')
def sprite(tex):
 if not tex:return None
 v=atlas.get(tex.get('side')) or atlas.get(tex.get('top'))
 return [v[k] for k in ('x','y','w','h')] if v else None
def write_js(path,var,data):
 path.write_text('// Generated catalog; change via tools/export_catalog.py or edit values here.\nwindow.'+var+' = '+json.dumps(data,ensure_ascii=False,indent=2)+';\n',encoding='utf-8')
(site/'data').mkdir(parents=True,exist_ok=True);(site/'assets').mkdir(exist_ok=True)
raw=load('assets/blocks.json')['blocks']; all_names={b['name']:b for b in raw}
basics={'Grass':'Дёрн','Dirt':'Земля','Stone':'Камень','Cobblestone':'Булыжник','Air':'Воздух','Water':'Вода','Lava':'Лава','Sand':'Песок','Red Sand':'Красный песок','Gravel':'Гравий','Oak Log':'Дубовое бревно','Oak Planks':'Дубовые доски','Chest':'Сундук','Crafting Table':'Верстак','Furnace':'Печь','Iron Ore':'Железная руда','Gold Ore':'Золотая руда','Dynamite':'Динамит','Shears':'Ножницы','Fishing Rod':'Удочка','Recurve Bow':'Рекурсивный лук','Banded Shield':'Окованный щит','Ice':'Лёд'}
utility={'Shears','Flint And Steel','Fishing Rod','Recurve Bow','Wayfarer Compass','Solar Clock','Compass','Clock','Bucket','Water Bucket','Lava Bucket','Milk Bucket','Empty Bucket','Trail Saddle','Saddle','Lead','Name Tag','Root Guide','Beacon Arrow','Survey Map','Blank Survey Map','Filled Survey Map'}
blocks=[]; tools=[]
for b in raw:
 item=b.get('item',False); rawname=b['name']; k=slug(rawname)
 label=lang.get(('item.' if item else 'block.')+k,basics.get(rawname,rawname))
 r={**b,'label':label,'sprite':sprite(b.get('texture'))}
 if not item:
  r['category']='Жидкости' if b['state']=='Liquid' else 'Газ' if b['state']=='Gas' else {'Solid':'Полные блоки','Flora':'Растения и декор','Shaped':'Фигурные блоки'}.get(b['mesh_type'],b['mesh_type'])
  blocks.append(r)
 elif b.get('tool') or b.get('durability') or rawname in utility or 'Bucket' in rawname or 'Map' in rawname or 'Compass' in rawname:
  kind=b.get('tool')
  r['category']={'pickaxe':'Кирки','axe':'Топоры','shovel':'Лопаты','sword':'Мечи','hoe':'Мотыги','weapon':'Оружие'}.get(kind,'Броня' if b.get('armor_slot') else 'Щиты' if 'Shield' in rawname else 'Снаряжение')
  tools.append(r)
mobs=[]
manual_names={'Zombie':'Зомби','Skeleton':'Скелет','Spider':'Паук','Cow':'Корова','Sheep':'Овца','Chicken':'Курица','Pig':'Свинья','Horse':'Лошадь','Mule':'Мул','Storm Horse':'Грозовая лошадь','Fish':'Рыба','Jellyfish':'Медуза','Dolphin':'Дельфин','Squid':'Спрут','Turtle':'Черепаха','Axolotl':'Аксолотль','Cat':'Кошка','Dog':'Собака','Rabbit':'Кролик','Giant Jellyfish':'Гигантская медуза','Slime Jellyfish':'Слизневая медуза','Ashen Wolf':'Пепельный волк','Dappled Ocelot':'Пятнистый оцелот','Crested Whistler':'Хохлатый свистун','Witch':'Ведьма','Slime':'Слизень','Knight':'Рыцарь','Stone Colossus':'Каменный колосс','Shadow Stalker':'Теневой преследователь','Rift Watch':'Страж Разлома','Storm Omen':'Предвестник грозы','Villager':'Житель','Goblin Villager':'Гоблин','Fishfolk Villager':'Рыболюд','Duskbound Villager':'Проклятый житель','Iron Golem':'Железный голем','Snow Guardian':'Снежный страж'}
def add(id,rawname,category,hp,damage,modelname,source,**kw):
 key=kw.pop('langkey',None)
 label=lang.get('mob.'+(key or slug(rawname)),manual_names.get(rawname,rawname))
 m={'id':id,'name':rawname,'label':label,'category':category,'health':hp,'damage':damage,'model':modelname,'source':source,'resistances':[], 'features':[],**kw}
 mobs.append(m);return m
host='src/entities/hostile/Hostile_Mob.cpp'
for key,body in rows(host,r'static const Hostile_Stats (\w+)\s*\{([^{}]+)\};'):
 t=split(body)
 if len(t)!=17:raise ValueError((key,len(t),t))
 rawname=t[0].strip('"'); category='Нейтральные' if key=='spider' else 'Враждебные'
 id={'scrapper':'ember_scrapper','borer':'stone_borer'}.get(key,key)
 m=add(id,rawname,category,val(t[10]),val(t[11]),model(t[1]),host,walk=val(t[5]),run=val(t[6]),detect=val(t[7]),width=val(t[8]),height=val(t[9]),reach=val(t[12]),cooldown=val(t[13]),swim=val(t[16]),langkey=id)
 if key in ('zombie','skeleton'):
  m['resistances']=['Иммунитет к яду','Иммунитет к регенерации'];m['features']=['Нежить: мгновенное лечение и урон инвертируются']
 if key=='spider':m['resistances']=['Иммунитет к яду'];m['features']=['Днём нейтральный, ночью агрессивный','Лазает по стенам']
 if key=='witch':m['resistances']=['Магический урон ×0,15 (снижение на 85%)'];m['features']=['Бросает и пьёт зелья']
 if key in ('emberback','basalt_hopper'):m['resistances']=['Врождённый иммунитет к огню']
 if key in ('emberback','basalt_hopper','bloodroot_fang','azure_phantom','echo_wailer'):m['features'].append('Обитает в Нижнем мире')
 if key=='slime':m['features']=['Малый: 3 HP, 0 урона; средний: 6 HP, 2 урона; большой: 12 HP, 3 урона']
 if key=='storm_omen':m['features']=['Событие грозового всадника']
def variant(base,id,rawname,modelname,**kw):
 old=next(x for x in mobs if x['id']==base)
 m={**old,'id':id,'name':rawname,'label':name(rawname,key=id),'model':modelname,**kw};mobs.append(m)
variant('zombie','young_zombie','Young Zombie','zombie_voxel',features=['Уменьшенный и более быстрый вариант зомби'])
variant('zombie','dune_worn','Dune Worn','dune_worn')
variant('skeleton','rime_archer','Rime Archer','rime_archer')
variant('spider','mine_spinner','Mine Spinner','mine_spinner',health=8,damage=2,walk=1,run=2.65,detect=12,reach=1.15,cooldown=1.08,width=None,height=None,features=['Вариант шахтных пауков'])
variant('skeleton','silkwatch_archer','Silkwatch Archer','skeleton_archer',features=['Верхом на пауке'])
variant('spider','web_courser','Web Courser','spider',features=['Ездовой паук шёлкового дозора'])
sc='src/entities/hostile/Scorpion_Rules.h'
for body in rows(sc,r'\{(K::\w+,"[^"]+","[^"]+"[^{}]+)\}'):
 t=split(body);rawname=t[1].strip('"');id='scorpion_boss' if 'King' in rawname else slug(rawname); size=val(t[3])
 add(id,rawname,'Боссы' if id=='scorpion_boss' else 'Враждебные',val(t[4]),val(t[8]),model(t[2]),sc,walk=val(t[5]),run=val(t[6]),detect=val(t[7]),width=round(2.48*size,3),height=size,reach=val(t[9]),cooldown=val(t[10]),swim=False,resistances=['Иммунитет к яду'],features=['Чередует удар клешнями и жалом'],langkey=id)
passive='src/entities/animals/Passive_Animal.cpp'
for key,body in rows(passive,r'static const Passive_Stats (\w+)\s*\{([^{}]+)\};'):
 t=split(body)
 add(key,t[0].strip('"'),'Мирные',val(t[8]),0,model(t[1]),passive,walk=val(t[5]),width=val(t[6]),height=val(t[7]),swim=val(t[18]),features=['Размножение; корм: '+t[14].split('::')[-1].replace('_',' '),'Убегает после удара'])
aq='src/mobs/Aquatic_Mob.h'
for body in rows(aq,r'\{("[^"]+",\s*"assets/mobs/[^"]+\.glb"[^{}]+Habitat::\w+)\}'):
 t=split(body);rawname=t[0].strip('"');id=slug(rawname);hab=t[9].split('::')[-1]
 neutral=rawname in ('Jellyfish','Giant Jellyfish','Ashen Wolf','Llama','Dog','Honey Badger')
 hp=val(t[2]);dmg= {'Jellyfish':'2–6','Giant Jellyfish':'4–8','Honey Badger':config.get('Honey_Badger::attack_damage')}.get(rawname)
 feats=[];res=[]
 if rawname in ('Cat','Dog','Ashen Wolf','Crested Whistler','Llama'):feats.append('Можно приручить')
 if rawname in ('Jellyfish','Giant Jellyfish'):feats.append('Урон при контакте растёт от числа железных частей брони')
 if rawname=='Honey Badger':res.append('Иммунитет к яду');feats.append('Нейтральный до провокации; отдельная боевая логика')
 if rawname=='Llama':feats.append('Переносит груз')
 add(id,rawname,'Нейтральные' if neutral else 'Мирные',hp,dmg,model(t[1]),aq,height=val(t[4]),walk=val(t[5]),habitat={'Water':'Вода','Land':'Суша','Air':'Воздух','Bird':'Птица','Cave':'Пещеры'}.get(hab,hab),features=feats,resistances=res)
boss='src/mobs/Boss.cpp'
for key,body in rows(boss,r'static const Boss_Stats (\w+)\s*\{([^{}]+)\};'):
 t=split(body);mn=model(t[1]);rawname=t[0].strip('"')
 feats=['Урон зависит от конкретного приёма']
 res=[]
 if key=='moon':res=['Ядро неуязвимо при живых спутниках'];feats.append('Дневные щиты имеют отдельную прочность')
 add('boss_'+key,rawname,'Боссы',val(t[2]),None,mn,boss,features=feats,resistances=res)
add('pig','Pig','Мирные',config.get('Config::pig_max_health'),0,'pig','src/utils/configs/Config_Mobs.h',features=['Можно оседлать'])
for id,n,mn in [('horse','Horse','horse'),('pack_donkey','Pack Donkey','pack_donkey'),('mule','Mule','pack_mule'),('storm_horse','Storm Horse','storm_omen')]:
 add(id,n,'Нейтральные',config.get('Config::horse_max_health'),'3–10' if id!='storm_horse' else None,mn,'src/entities/animals/Horse.h + Equine_Attribute_Profile.h',features=['Базовое здоровье; обычные особи имеют индивидуальный профиль 15–28 HP','Урон зависит от скорости']+(['Может переносить груз'] if id in ('mule','pack_donkey') else []))
for id,n,hp,damage,mn,cat,features in [
 ('villager','Villager',20,None,'villager_farmer','Мирные',['Торгует; профессии и возраст']),
 ('goblin','Goblin Villager',20,None,'villager_goblin','Мирные',['Наследие гоблинов']),
 ('fishfolk','Fishfolk Villager',20,None,'villager_fishfolk','Мирные',['Наследие рыболюдей']),
 ('duskbound','Duskbound Villager',14,'2–3','villager_duskbound','Враждебные',['Проклятый житель; возможное лечение']),
 ('iron_golem','Iron Golem',100,12,'iron_golem','Нейтральные',['Защищает деревню']),
 ('snow_guardian','Snow Guardian',4,None,'snow_guardian','Нейтральные',['Вариант голема']),
 ]: add(id,n,cat,hp,damage,mn,'src/mobs/village/Village_System.h/.cpp',features=features)
add('snow_aurochs','Snow Aurochs','Нейтральные',config.get('Cold_Family::adult_hp'),config.get('Cold_Family::guard_damage'),'snow_aurochs','src/mobs/Cold_Family_Rules.h',features=['Защищает телёнка'])
add('snow_aurochs_calf','Snow Aurochs Calf','Мирные',config.get('Cold_Family::calf_hp'),None,'snow_aurochs_calf','src/mobs/Cold_Family_Rules.h')
# Optional hand-edited supplemental facts, keyed by the stable catalog ID.
override=site/'data/mob-notes.json'
if override.exists():
 notes=json.loads(override.read_text(encoding='utf-8'))
 mobs=[m for m in mobs if not notes.get(m['id'],{}).get('hidden')]
 for m in mobs:
  m.update(notes.get(m['id'],{}))
assert len({m['id'] for m in mobs})==len(mobs)
assert all(m['health'] is not None for m in mobs), [(m['id'],m['health']) for m in mobs if m['health'] is None]
assert len(blocks)==sum(not b.get('item') for b in raw)
assert len({b['id'] for b in raw})==len(raw)
write_js(site/'data/version.js','GAME_VERSION',{'version':read('VERSION').strip(),'source':'VERSION · каталог исходников','renderer':'Vulkan','engine':'HARDBDSM'})
catalog_path=site/'data/catalog.js'
write_js(catalog_path,'GAME_CATALOG',{'mobs':mobs,'tools':sorted(tools,key=lambda x:x['id']),'blocks':sorted(blocks,key=lambda x:x['id'])})
index=site/'index.html'
if index.is_file():
 html=index.read_text(encoding='utf-8')
 version=sha256(catalog_path.read_bytes()).hexdigest()[:12]
 updated=re.sub(r'src="data/catalog\.js(?:\?v=[^"]*)?"',f'src="data/catalog.js?v={version}"',html)
 if updated!=html:index.write_text(updated,encoding='utf-8')
shutil.copyfile(game/'assets/texture/texture_atlas.png',site/'assets/texture_atlas.png')
for filename in ['LICENSE','ADDITIONAL_TERMS.md']:
 if (game/filename).exists():shutil.copyfile(game/filename,site/('SOURCE_'+filename))
print(f'{len(mobs)} mobs / {len(tools)} tools and equipment / {len(blocks)} blocks')
