"""Film strip scene for the portfolio's editing section.

A 35mm strip of 16 frames (work and posters) runs along a 3D curve; the strip
advances over the animation, so scrubbing the frames scrubs the film.

Run headless:
  blender -b -P blender/film_strip.py -- --out blender/render --frames 1-72 [--res 1600x900]
"""
import math
import sys
from pathlib import Path

import bpy

ROOT = Path(__file__).resolve().parent
TEXTURES = sorted((ROOT / "textures").glob("frame-*.png"))

argv = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
opts = dict(zip(argv[::2], argv[1::2]))
OUT = Path(opts.get("--out", ROOT / "render")).resolve()  # Blender resolves bare relative paths against the drive root
F0, F1 = (int(x) for x in opts.get("--frames", "1-72").split("-"))
RES_X, RES_Y = (int(x) for x in opts.get("--res", "1600x900").split("x"))
SAMPLES = int(opts.get("--samples", "48"))

FRAME_W, FRAME_H = 1.2, 1.0  # texture is 1200 x 1000
REPEAT = 2  # the 16 pictures twice, so the strip always fills the shot
# The strip is centred mid-shot on the path point nearest this spot (in front of the camera).
CENTRE_AT = (0.6, -1.9, 0.0)
TRAVEL = 7 * FRAME_W  # film advances seven frames over the shot
BG = (0x0E / 255, 0x10 / 255, 0x13 / 255)  # --bg
TAPE = (0xF2 / 255, 0xB3 / 255, 0x3D / 255)  # --tape


def srgb_to_linear(c: float) -> float:
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def reset() -> bpy.types.Scene:
    bpy.ops.wm.read_factory_settings(use_empty=True)
    return bpy.context.scene


def make_path() -> bpy.types.Object:
    """A long S-curve: from deep back-left, sweeping across in front of the camera, out to the right."""
    data = bpy.data.curves.new("FilmPath", "CURVE")
    data.dimensions = "3D"
    data.twist_mode = "Z_UP"
    spline = data.splines.new("BEZIER")
    # Close to the lens on the left, across the frame, then curling away into depth on the right.
    pts = [(-14, -1.5, -2.8), (-6, -3.2, -1.3), (-1.0, -2.6, -0.35), (2.6, -0.6, 0.25), (4.4, 3.6, 1.0), (3.4, 9.5, 2.0), (-1.0, 15.5, 2.9), (-7, 20, 3.6)]
    spline.bezier_points.add(len(pts) - 1)
    for bp, co in zip(spline.bezier_points, pts):
        bp.co = co
        bp.handle_left_type = bp.handle_right_type = "AUTO"
    data.resolution_u = 64
    obj = bpy.data.objects.new("FilmPath", data)
    bpy.context.collection.objects.link(obj)
    return obj


def frame_material(tex: Path) -> bpy.types.Material:
    mat = bpy.data.materials.new(tex.stem)
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    img = nt.nodes.new("ShaderNodeTexImage")
    img.image = bpy.data.images.load(str(tex))
    img.interpolation = "Cubic"
    nt.links.new(img.outputs["Color"], bsdf.inputs["Base Color"])
    nt.links.new(img.outputs["Alpha"], bsdf.inputs["Alpha"])
    # Backlit film: the picture glows a little, the black base stays black.
    nt.links.new(img.outputs["Color"], bsdf.inputs["Emission Color"])
    bsdf.inputs["Emission Strength"].default_value = 0.55
    bsdf.inputs["Roughness"].default_value = 0.28
    bsdf.inputs["Specular IOR Level"].default_value = 0.6
    if hasattr(mat, "surface_render_method"):
        mat.surface_render_method = "DITHERED"
    else:
        mat.blend_method = "HASHED"
    return mat


def make_strip(path: bpy.types.Object) -> bpy.types.Object:
    rig = bpy.data.objects.new("StripRig", None)
    bpy.context.collection.objects.link(rig)
    materials = {tex: frame_material(tex) for tex in TEXTURES}
    for i, tex in enumerate(TEXTURES * REPEAT):
        bpy.ops.mesh.primitive_plane_add(size=1)
        plane = bpy.context.active_object
        plane.name = f"Frame{i + 1:02d}"
        # Stand the frame up (XZ plane, facing -Y) and size it; subdivide along X so it bends smoothly.
        plane.rotation_euler = (math.radians(90), 0, 0)
        plane.scale = (FRAME_W, FRAME_H, 1)
        bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
        bpy.ops.object.mode_set(mode="EDIT")
        bpy.ops.mesh.subdivide(number_cuts=20)
        bpy.ops.object.mode_set(mode="OBJECT")
        plane.location = (i * FRAME_W, 0, 0)
        plane.data.materials.append(materials[tex])
        plane.parent = rig
        mod = plane.modifiers.new("Follow", "CURVE")
        mod.object = path
        mod.deform_axis = "POS_X"
    return rig


def set_linear(obj: bpy.types.Object) -> None:
    action = obj.animation_data.action
    curves = []
    if hasattr(action, "fcurves"):
        curves = list(action.fcurves)
    else:  # Blender 5 layered actions
        for layer in action.layers:
            for strip in layer.strips:
                for bag in strip.channelbags:
                    curves.extend(bag.fcurves)
    for fc in curves:
        for kp in fc.keyframe_points:
            kp.interpolation = "LINEAR"


def make_camera() -> bpy.types.Object:
    cam_data = bpy.data.cameras.new("Cam")
    cam_data.lens = 28
    cam = bpy.data.objects.new("Cam", cam_data)
    bpy.context.collection.objects.link(cam)
    focus = bpy.data.objects.new("Focus", None)
    bpy.context.collection.objects.link(focus)
    focus.location = (0.9, -0.8, 0.1)
    cam_data.dof.use_dof = True
    cam_data.dof.focus_object = focus
    cam_data.dof.aperture_fstop = 2.2
    track = cam.constraints.new("TRACK_TO")
    track.target = focus
    track.track_axis = "TRACK_NEGATIVE_Z"
    track.up_axis = "UP_Y"
    # A slow lateral drift for parallax.
    cam.location = (-1.2, -7.6, 0.9)
    cam.keyframe_insert("location", frame=F_START)
    cam.location = (0.6, -7.9, 0.6)
    cam.keyframe_insert("location", frame=F_END)
    set_linear(cam)
    bpy.context.scene.camera = cam
    return cam


def area_light(name: str, loc, rot, size: float, power: float, color) -> None:
    data = bpy.data.lights.new(name, "AREA")
    data.shape = "RECTANGLE"
    data.size, data.size_y = size, size * 0.5
    data.energy = power
    data.color = color
    obj = bpy.data.objects.new(name, data)
    obj.location = loc
    obj.rotation_euler = [math.radians(r) for r in rot]
    bpy.context.collection.objects.link(obj)


def lights_and_world(scene: bpy.types.Scene) -> None:
    area_light("Key", (-3, -5, 5), (50, 0, -25), 6, 900, (0.92, 0.95, 1.0))
    area_light("Rim", (5, 6, 2.5), (-70, 0, 140), 4, 1400, TAPE)
    area_light("Fill", (6, -4, -1), (100, 0, 45), 5, 160, (0.85, 0.9, 1.0))
    world = bpy.data.worlds.new("World")
    world.use_nodes = True
    bg = world.node_tree.nodes["Background"]
    bg.inputs["Color"].default_value = (*[srgb_to_linear(c) for c in BG], 1)
    bg.inputs["Strength"].default_value = 1.0
    scene.world = world


def render_settings(scene: bpy.types.Scene) -> None:
    engines = {e.identifier for e in bpy.types.RenderSettings.bl_rna.properties["engine"].enum_items}
    scene.render.engine = "BLENDER_EEVEE_NEXT" if "BLENDER_EEVEE_NEXT" in engines else "BLENDER_EEVEE"
    scene.eevee.taa_render_samples = SAMPLES
    if hasattr(scene.eevee, "use_raytracing"):
        scene.eevee.use_raytracing = True
    scene.render.resolution_x, scene.render.resolution_y = RES_X, RES_Y
    scene.render.resolution_percentage = 100
    # Standard view transform keeps the background exactly the page's --bg.
    scene.view_settings.view_transform = "Standard"
    scene.view_settings.look = "None"
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_mode = "RGB"
    scene.render.filepath = str(OUT / "f_")
    scene.frame_start, scene.frame_end = F0, F1


F_START, F_END = 1, 72
scene = reset()
path = make_path()
rig = make_strip(path)
def arc_length_at(path_obj: bpy.types.Object, target) -> float:
    """Arc length from the path start to the sampled point nearest target."""
    from mathutils import Vector

    dg = bpy.context.evaluated_depsgraph_get()
    mesh = path_obj.evaluated_get(dg).to_mesh()
    pts = [v.co.copy() for v in mesh.vertices]
    path_obj.evaluated_get(dg).to_mesh_clear()
    best, best_d, acc = 0.0, float("inf"), 0.0
    for i, co in enumerate(pts):
        if i:
            acc += (co - pts[i - 1]).length
        d = (co - Vector(target)).length
        if d < best_d:
            best, best_d = acc, d
    return best


strip_len = len(TEXTURES) * REPEAT * FRAME_W
mid = arc_length_at(path, CENTRE_AT) - strip_len / 2
rig.location = (mid - TRAVEL / 2, 0, 0)
rig.keyframe_insert("location", index=0, frame=F_START)
rig.location = (mid + TRAVEL / 2, 0, 0)
rig.keyframe_insert("location", index=0, frame=F_END)
set_linear(rig)
make_camera()
lights_and_world(scene)
render_settings(scene)
OUT.mkdir(parents=True, exist_ok=True)
if "--save" in opts:
    bpy.ops.wm.save_as_mainfile(filepath=opts["--save"])
if "--norender" not in opts:
    bpy.ops.render.render(animation=True)
