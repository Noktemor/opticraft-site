import bpy, math, sys, json
from mathutils import Vector
from pathlib import Path
args=sys.argv[sys.argv.index('--')+1:]; root=Path(args[0]); output=Path(args[1]); output.mkdir(exist_ok=True,parents=True)
catalog=output.parents[1]/'data'/'catalog.js'
data=json.loads(catalog.read_text(encoding='utf-8').split(' = ',1)[1].strip().removesuffix(';'))
models=sorted({m['model'] for m in data['mobs']})
for name in models:
 p=root/(name+'.glb')
 if not p.exists() or (output/(name+'.png')).exists():continue
 bpy.ops.wm.read_factory_settings(use_empty=True)
 try:
  bpy.ops.import_scene.gltf(filepath=str(p))
  sc=bpy.context.scene
  meshes=[x for x in sc.objects if x.type=='MESH' and not x.hide_render]
  corners=[o.matrix_world@Vector(c) for o in meshes for c in o.bound_box]
  lo=Vector([min(p[i] for p in corners) for i in range(3)]); hi=Vector([max(p[i] for p in corners) for i in range(3)])
  center=(lo+hi)*.5; size=max(hi-lo)
  bpy.ops.object.camera_add(location=center+Vector((1.25,-2.0,1.0))*size)
  cam=bpy.context.object;cam.rotation_euler=(center-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.type='ORTHO';cam.data.ortho_scale=size*1.55;sc.camera=cam
  sc.render.engine='BLENDER_WORKBENCH';sc.display.shading.light='STUDIO';sc.display.shading.color_type='TEXTURE';sc.display.shading.show_shadows=True;sc.display.shading.show_cavity=True;sc.display.shading.cavity_type='BOTH';sc.render.film_transparent=True
  sc.render.resolution_x=320;sc.render.resolution_y=270;sc.render.resolution_percentage=100;sc.render.image_settings.file_format='PNG';sc.render.image_settings.color_mode='RGBA';sc.render.filepath=str(output/(name+'.png'));bpy.ops.render.render(write_still=True)
 except Exception as e: print('SKIP',name,e)

manifest=output.parents[1]/'data'/'portraits.js'
manifest.write_text('window.OPTICRAFT_RENDERED_MODELS = '+json.dumps(sorted(p.stem for p in output.glob('*.png'))) + ';\n',encoding='utf-8')
