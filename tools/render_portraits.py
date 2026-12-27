import argparse
import json
import sys
from pathlib import Path
from tempfile import TemporaryDirectory

import bpy
from mathutils import Vector


def select_base_color_textures():
    for material in bpy.data.materials:
        if material.node_tree is None:
            continue

        # Workbench uses the active image node. Imported materials may also
        # contain a mostly black emission mask for eyes and other details.
        nodes = material.node_tree.nodes
        shader = next((node for node in nodes if node.type == 'BSDF_PRINCIPLED'), None)
        if shader is None:
            continue

        links = shader.inputs['Base Color'].links
        if not links:
            continue

        texture = links[0].from_node
        if texture.type == 'TEX_IMAGE' and texture.image is not None:
            nodes.active = texture


def render_portrait(model_path, image_path):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=str(model_path))
    select_base_color_textures()

    scene = bpy.context.scene
    meshes = [obj for obj in scene.objects if obj.type == 'MESH' and not obj.hide_render]
    corners = [obj.matrix_world @ Vector(corner) for obj in meshes for corner in obj.bound_box]
    low = Vector([min(point[axis] for point in corners) for axis in range(3)])
    high = Vector([max(point[axis] for point in corners) for axis in range(3)])
    center = (low + high) * .5
    size = max(high - low)

    bpy.ops.object.camera_add(location=center + Vector((1.25, -2.0, 1.0)) * size)
    camera = bpy.context.object
    camera.rotation_euler = (center - camera.location).to_track_quat('-Z', 'Y').to_euler()
    camera.data.type = 'ORTHO'
    camera.data.ortho_scale = size * 1.55
    scene.camera = camera

    scene.render.engine = 'BLENDER_WORKBENCH'
    shading = scene.display.shading
    shading.light = 'STUDIO'
    shading.color_type = 'TEXTURE'
    shading.show_shadows = False
    shading.show_cavity = True
    shading.cavity_type = 'SCREEN'

    scene.render.film_transparent = True
    scene.render.resolution_x = 320
    scene.render.resolution_y = 270
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = 'PNG'
    scene.render.image_settings.color_mode = 'RGBA'
    scene.render.filepath = str(image_path)
    bpy.ops.render.render(write_still=True)


def main():
    parser = argparse.ArgumentParser(description='Render OptiCraft mob portraits.')
    parser.add_argument('models', type=Path)
    parser.add_argument('output', type=Path)
    parser.add_argument('--force', action='store_true', help='Re-render existing portraits.')
    args = parser.parse_args(sys.argv[sys.argv.index('--') + 1:])
    if not args.models.is_dir():
        parser.error(f'Model directory does not exist: {args.models}')

    source = args.models.resolve()
    output = args.output.resolve()
    data_dir = output.parents[1] / 'data'
    catalog = (data_dir / 'catalog.js').read_text(encoding='utf-8')
    data = json.loads(catalog.split(' = ', 1)[1].strip().removesuffix(';'))
    models = sorted({mob['model'] for mob in data['mobs']})
    output.mkdir(exist_ok=True, parents=True)

    failed = []
    with TemporaryDirectory(dir=output) as temp:
        for name in models:
            image_path = output / f'{name}.png'
            if image_path.exists() and not args.force:
                continue

            model_path = source / f'{name}.glb'
            if not model_path.is_file():
                print(f'SKIP {name}: model file missing', flush=True)
                continue

            rendered_path = Path(temp) / image_path.name
            try:
                render_portrait(model_path, rendered_path)
                rendered_path.replace(image_path)
            except Exception as error:
                print(f'FAILED {name}: {error}', flush=True)
                failed.append(name)

    portraits = sorted(path.stem for path in output.glob('*.png'))
    (data_dir / 'portraits.js').write_text(
        f'window.OPTICRAFT_RENDERED_MODELS = {json.dumps(portraits)};\n',
        encoding='utf-8',
    )
    if failed:
        raise RuntimeError(f'Could not render: {", ".join(failed)}')


if __name__ == '__main__':
    main()
