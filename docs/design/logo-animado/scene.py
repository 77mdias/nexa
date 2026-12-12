"""Símbolo da Nexa em 3D. Visto de frente, é o logo oficial; o movimento vem de girar, revelar e acender.

Uso: blender -b --factory-startup -P scene.py -- <texturas> <saida> [--fps 30] [--size 960x640] [--times 0,0.5,...]
Linha do tempo: 0 a INTRO monta o símbolo; INTRO a INTRO+LOOP gira e volta ao mesmo quadro (emenda perfeita).
"""
import argparse
import math
import pathlib
import sys

import json

import bpy
from bpy_extras.object_utils import world_to_camera_view
from mathutils import Vector

ap = argparse.ArgumentParser()
ap.add_argument("tex")
ap.add_argument("out")
ap.add_argument("--fps", type=int, default=30)
ap.add_argument("--size", default="960x640")
ap.add_argument("--samples", type=int, default=64)
ap.add_argument("--times", default="")
args = ap.parse_args(sys.argv[sys.argv.index("--") + 1:])
TEX = pathlib.Path(args.tex).resolve()
OUT = pathlib.Path(args.out).resolve()
OUT.mkdir(parents=True, exist_ok=True)

INTRO, LOOP = 2.4, 6.0
CX, CY, S = 980.0, 600.0, 100.0  # centro da textura; 100 unidades do SVG = 1 no Blender
CAM = 45.0

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene


# ---------- geometria ----------
def bezier(p0, p1, p2, p3, n=24):
    return [
        tuple((1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * c + t ** 3 * d
              for a, b, c, d in zip(p0, p1, p2, p3))
        for t in (i / n for i in range(1, n + 1))
    ]


def path(start, *segs):
    """Cada segmento: 2 números = reta, 6 = cúbica, 4 = quadrática."""
    pts = [start]
    for s in segs:
        p = pts[-1]
        if len(s) == 2:
            pts.append(s)
        elif len(s) == 4:
            q, e = s[:2], s[2:]
            c1 = tuple(a + 2 / 3 * (b - a) for a, b in zip(p, q))
            c2 = tuple(a + 2 / 3 * (b - a) for a, b in zip(e, q))
            pts += bezier(p, c1, c2, e, 8)
        else:
            pts += bezier(p, s[:2], s[2:4], s[4:])
    return pts


def resample(pts, n):
    acc = [0.0]
    for a, b in zip(pts, pts[1:]):
        acc.append(acc[-1] + math.dist(a, b))
    res, j = [], 0
    for i in range(n + 1):
        d = acc[-1] * i / n
        while j < len(acc) - 2 and acc[j + 1] < d:
            j += 1
        k = (d - acc[j]) / ((acc[j + 1] - acc[j]) or 1)
        res.append(tuple(a + (b - a) * k for a, b in zip(pts[j], pts[j + 1])))
    return res


def world(p, z):
    """SVG -> Blender, compensando a perspectiva: de frente, qualquer profundidade cai no lugar certo do logo."""
    k = (CAM - z) / CAM
    return ((p[0] - CX) / S * k, (CY - p[1]) / S * k, z)


root = bpy.data.objects.new("Nexa", None)
scene.collection.objects.link(root)

PLATES = {  # contorno, profundidade, direção em que a peça se revela (de -> até)
    "leg": (path((455, 352), (256, 1010), (252, 1024, 267, 1021), (545, 968), (592, 957, 615, 925, 627, 882),
                 (732, 520), (640, 365), (585, 280, 490, 285, 455, 352)), -0.75, ((400, 1030), (600, 285))),
    "front": (path((455, 352), (478, 272, 505, 177, 600, 177), (790, 177), (842, 178, 874, 212, 900, 252),
                   (1291, 858), (1040, 995), (638, 362), (610, 318, 580, 302, 540, 302),
                   (500, 302, 474, 320, 455, 352)), 0.0, ((470, 230), (1170, 985))),
    "fold": (path((1303, 876), (1338, 924, 1396, 922, 1430, 872), (1402, 975, 1372, 1045, 1300, 1045), (1130, 1045),
                  (1096, 1045, 1074, 1030, 1050, 1001), (1278, 838)), -0.55, ((1050, 1010), (1430, 900))),
    "back": (path((1268, 285), (1286, 222, 1320, 205, 1368, 202), (1612, 180), (1625, 179, 1621, 192), (1430, 872),
                  (1396, 922, 1338, 924, 1303, 876), (1270, 880), (1120, 650), (1156, 652)), -0.95,
             ((1330, 925), (1500, 175))),
}
DEPTH, BEVEL = 0.17, 0.035


def plate(name, pts, z):
    cu = bpy.data.curves.new(name, "CURVE")
    cu.dimensions, cu.fill_mode = "2D", "BOTH"
    cu.extrude, cu.bevel_depth, cu.bevel_resolution, cu.offset = DEPTH, BEVEL, 3, -BEVEL
    clean = [p for i, p in enumerate(pts) if math.dist(p, pts[i - 1]) > 0.5]
    sp = cu.splines.new("POLY")
    sp.points.add(len(clean) - 1)
    for q, p in zip(sp.points, clean):
        x, y, _ = world(p, z)
        q.co = (x, y, 0, 1)
    sp.use_cyclic_u = True
    tmp = bpy.data.objects.new(name, cu)
    scene.collection.objects.link(tmp)
    me = bpy.data.meshes.new_from_object(tmp.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    bpy.data.objects.remove(tmp)
    ob = bpy.data.objects.new(name, me)
    ob.location.z = z - DEPTH - BEVEL  # a face da frente fica em z
    ob.parent = root
    scene.collection.objects.link(ob)
    return ob


# Órbita: um traço contínuo em três fitas (borda de fora, borda de dentro, profundidade ao longo do caminho).
ORBIT = {
    "ot": (path((1065, 238), (1300, 130, 1500, 54, 1692, 54), (1842, 56, 1926, 130, 1926, 238)),
           path((1065, 238), (1250, 162, 1432, 95, 1588, 92), (1702, 92, 1807, 142, 1807, 246)),
           lambda u: -1.9 + 2.0 * u),
    "ob": (path((1926, 234), (1926, 420, 1704, 640, 1424, 805), (1200, 935, 950, 1060, 668, 1156)),
           path((1807, 242), (1807, 402, 1652, 602, 1400, 771), (1152, 932, 930, 1042, 668, 1156)),
           lambda u: 0.1 + 1.5 * math.sin(min(1, u * 1.15) * math.pi * 0.62)),
    "sm": (path((628, 1029), (500, 1080, 350, 1113, 210, 1114), (110, 1114, 38, 1090, 33, 1015),
                (30, 930, 130, 812, 262, 712)),
           path((628, 1029), (500, 1068, 400, 1083, 300, 1083), (180, 1080, 105, 1042, 105, 965),
                (105, 880, 170, 800, 262, 712)),
           lambda u: 0.5 - 2.2 * u),
}


def strip(name, outer, inner, depth, n=120):
    a, b = resample(outer, n), resample(inner, n)
    thick = 0.09
    verts, faces, us = [], [], []
    for i in range(n + 1):
        z = depth(i / n)
        verts += [world(a[i], z), world(b[i], z), world(b[i], z - thick), world(a[i], z - thick)]
        us += [i / n] * 4
    for i in range(n):
        k = i * 4
        for c in range(4):
            d = (c + 1) % 4
            faces.append((k + c, k + d, k + 4 + d, k + 4 + c))
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    me.validate()
    import bmesh
    bm = bmesh.new()
    bm.from_mesh(me)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(me)
    bm.free()
    at = me.attributes.new("u", "FLOAT", "POINT")
    at.data.foreach_set("value", us)
    ob = bpy.data.objects.new(name, me)
    ob.parent = root
    scene.collection.objects.link(ob)
    return ob


# ---------- material ----------
def material(name, depth_fn=None, direction=None):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    m.surface_render_method = "DITHERED"
    nt = m.node_tree
    nt.nodes.clear()
    L = nt.links.new

    def node(kind, **kw):
        n = nt.nodes.new("ShaderNode" + kind)
        for k, v in kw.items():
            setattr(n, k, v)
        return n

    def op(kind, a, b=None, c=None):
        n = node("Math", operation=kind)
        for i, v in enumerate((a, b, c)):
            if v is None:
                continue
            if isinstance(v, (int, float)):
                n.inputs[i].default_value = v
            else:
                L(v, n.inputs[i])
        return n.outputs[0]

    def value(label):
        n = node("Value", label=label)
        n.name = label
        return n.outputs[0]

    # Posição no SVG recuperada da posição no objeto, desfazendo a compensação da perspectiva.
    co = node("SeparateXYZ")
    L(node("TexCoord").outputs["Object"], co.inputs[0])
    if direction:
        k = (CAM - PLATES[name][1]) / CAM
        sx, sy = op("DIVIDE", co.outputs[0], k), op("DIVIDE", co.outputs[1], k)
    else:
        k = op("DIVIDE", op("SUBTRACT", CAM, co.outputs[2]), CAM)
        sx, sy = op("DIVIDE", co.outputs[0], k), op("DIVIDE", co.outputs[1], k)
    uv = node("CombineXYZ")
    L(op("ADD", op("DIVIDE", sx, 2 * CX / S), 0.5), uv.inputs[0])
    L(op("ADD", op("DIVIDE", sy, 2 * CY / S), 0.5), uv.inputs[1])

    def image(file):
        n = node("TexImage", extension="EXTEND", interpolation="Cubic")
        n.image = bpy.data.images.load(str(TEX / f"{file}.png"), check_existing=True)
        L(uv.outputs[0], n.inputs[0])
        return n

    def mix(fac, a, b):
        n = node("Mix", data_type="RGBA")
        L(fac, n.inputs["Factor"])
        for sock, v in ((n.inputs[6], a), (n.inputs[7], b)):
            if isinstance(v, tuple):
                sock.default_value = v
            else:
                L(v, sock)
        return n.outputs[2]

    base = image(name)
    color, alpha = base.outputs[0], base.outputs[1]
    if (TEX / f"{name}_s.png").exists():
        color = mix(value("shadow"), color, image(f"{name}_s").outputs[0])

    # Coordenada do desenho: 0 no começo da peça, 1 no fim.
    if direction:
        (x0, y0), (x1, y1) = direction
        dx, dy = (x1 - x0) / S, -(y1 - y0) / S
        ln = dx * dx + dy * dy
        ox, oy = (x0 - CX) / S, (CY - y0) / S
        u = op("DIVIDE", op("ADD", op("MULTIPLY", op("SUBTRACT", sx, ox), dx),
                            op("MULTIPLY", op("SUBTRACT", sy, oy), dy)), ln)
        unit = math.sqrt(ln)
    else:
        u = node("Attribute", attribute_name="u").outputs["Fac"]
        unit = {"ot": 10.5, "ob": 16.5, "sm": 10.5}[name]

    reveal = value("reveal")
    gap = op("MULTIPLY", op("SUBTRACT", reveal, u), unit)  # distância até a ponta do desenho, em unidades
    visible = op("GREATER_THAN", gap, 0.0)
    hot = op("MULTIPLY", op("EXPONENT", op("MULTIPLY", op("ABSOLUTE", gap), -3.2)), value("edge"))
    # Cometa: luz que percorre a órbita durante o loop.
    cd = op("MULTIPLY", op("SUBTRACT", value("comet"), u), unit)
    tail = op("EXPONENT", op("MULTIPLY", op("MAXIMUM", cd, 0.0), -0.75))
    head = op("EXPONENT", op("MULTIPLY", op("MAXIMUM", op("MULTIPLY", cd, -1.0), 0.0), -7.0))
    comet = op("MULTIPLY", op("MULTIPLY", tail, head), value("comet_power"))

    # Laterais mais escuras que a face, para a espessura aparecer ao girar.
    nz = node("SeparateXYZ")
    L(node("TexCoord").outputs["Normal"], nz.inputs[0])
    face = op("ADD", op("MULTIPLY", op("POWER", op("ABSOLUTE", nz.outputs[2]), 2.0), 0.62), 0.38)
    shade = node("VectorMath", operation="SCALE")
    L(color, shade.inputs[0])
    L(face, shade.inputs["Scale"])

    glow = node("VectorMath", operation="SCALE")
    glow.inputs[0].default_value = (0.10, 0.62, 1.0)
    L(op("ADD", op("MULTIPLY", hot, 3.0), op("MULTIPLY", comet, 2.4)), glow.inputs["Scale"])
    total = node("VectorMath", operation="ADD")
    L(shade.outputs[0], total.inputs[0])
    L(glow.outputs[0], total.inputs[1])

    em = node("Emission")
    L(total.outputs[0], em.inputs[0])
    gl = node("BsdfGlossy")
    gloss = node("CombineColor")
    g = value("gloss")
    for i, tint in enumerate((0.36, 0.56, 0.85)):
        L(op("MULTIPLY", g, tint), gloss.inputs[i])
    L(gloss.outputs[0], gl.inputs["Color"])
    gl.inputs["Roughness"].default_value = 0.2
    # Face plana refletiria a luz toda de uma vez; uma curvatura falsa faz o brilho varrer em diagonal.
    bow = node("CombineXYZ")
    L(op("MULTIPLY", op("ADD", co.outputs[0], op("MULTIPLY", co.outputs[1], 0.45)), 0.03), bow.inputs[0])
    bent = node("VectorMath", operation="ADD")
    L(node("NewGeometry").outputs["Normal"], bent.inputs[0])
    L(bow.outputs[0], bent.inputs[1])
    unit_n = node("VectorMath", operation="NORMALIZE")
    L(bent.outputs[0], unit_n.inputs[0])
    L(unit_n.outputs[0], gl.inputs["Normal"])
    add = node("AddShader")
    L(em.outputs[0], add.inputs[0])
    L(gl.outputs[0], add.inputs[1])
    cut = node("MixShader")
    L(op("MULTIPLY", visible, alpha), cut.inputs[0])
    L(node("BsdfTransparent").outputs[0], cut.inputs[1])
    L(add.outputs[0], cut.inputs[2])
    L(cut.outputs[0], node("OutputMaterial").inputs[0])
    return m


for n, (pts, z, direction) in PLATES.items():
    plate(n, pts, z).data.materials.append(material(n, direction=direction))
for n, (a, b, d) in ORBIT.items():
    strip(n, a, b, d).data.materials.append(material(n))

# ---------- ambiente: escuro de frente, com duas faixas de luz que só aparecem quando o símbolo gira ----------
w = bpy.data.worlds.new("W")
scene.world = w
w.use_nodes = True
nt = w.node_tree
sep = nt.nodes.new("ShaderNodeSeparateXYZ")
nt.links.new(nt.nodes.new("ShaderNodeTexCoord").outputs["Generated"], sep.inputs[0])
ramp = nt.nodes.new("ShaderNodeValToRGB")
cr = ramp.color_ramp
cr.elements[0].position, cr.elements[0].color = 0.0, (0, 0, 0, 1)
cr.elements[1].position, cr.elements[1].color = 1.0, (0, 0, 0, 1)
for pos, col in ((0.22, (0, 0, 0)), (0.31, (0.15, 0.6, 1.0)), (0.40, (0, 0, 0)),
                 (0.60, (0, 0, 0)), (0.69, (1.0, 1.0, 1.0)), (0.78, (0, 0, 0))):
    cr.elements.new(pos).color = (*col, 1)
half = nt.nodes.new("ShaderNodeMath")
half.operation = "MULTIPLY_ADD"
half.inputs[1].default_value = half.inputs[2].default_value = 0.5
nt.links.new(sep.outputs[0], half.inputs[0])
nt.links.new(half.outputs[0], ramp.inputs[0])
bg = nt.nodes["Background"]
nt.links.new(ramp.outputs[0], bg.inputs[0])
bg.inputs[1].default_value = 0.6

# ---------- câmera e render ----------
cam = bpy.data.cameras.new("Cam")
co_cam = bpy.data.objects.new("Cam", cam)
co_cam.location = (0, 0, CAM)
scene.collection.objects.link(co_cam)
scene.camera = co_cam
VIEW = 24.0  # largura visível em unidades: o símbolo (19) com respiro para girar
cam.angle = 2 * math.atan(VIEW / 2 / CAM)
r = scene.render
r.engine = "BLENDER_EEVEE"
r.resolution_x, r.resolution_y = map(int, args.size.split("x"))
r.film_transparent = True
r.image_settings.file_format = "PNG"
r.image_settings.color_mode = "RGBA"
scene.view_settings.view_transform = "Standard"
scene.eevee.taa_render_samples = args.samples


# ---------- animação: tudo é função de t ----------
def bez(x, x1, y1, x2, y2):
    lo, hi = 0.0, 1.0
    for _ in range(30):
        m = (lo + hi) / 2
        if 3 * (1 - m) ** 2 * m * x1 + 3 * (1 - m) * m * m * x2 + m ** 3 < x:
            lo = m
        else:
            hi = m
    return 3 * (1 - m) ** 2 * m * y1 + 3 * (1 - m) * m * m * y2 + m ** 3


def span(t, a, b, curve):
    return bez(min(1, max(0, (t - a) / (b - a))), *curve)


EXPO, INOUT = (0.22, 1, 0.36, 1), (0.65, 0, 0.35, 1)  # as curvas do design system da Nexa
WINDOWS = {"leg": (0.0, 0.55), "front": (0.35, 1.0), "fold": (0.88, 1.12), "back": (1.0, 1.5)}
LENGTHS = {"ot": 10.5, "ob": 16.5, "sm": 10.5}
TOTAL = sum(LENGTHS.values())


def head(dist):
    """Onde a ponta do traço (ou o cometa) aparece na imagem, de 0 a 1 a partir do canto superior esquerdo."""
    for n, ln in LENGTHS.items():
        if dist <= ln or n == "sm":
            outer, inner, depth = ORBIT[n]
            u = min(1, max(0, dist / ln))
            i = round(u * 120)
            a, b = resample(outer, 120)[i], resample(inner, 120)[i]
            bpy.context.view_layer.update()
            v = world_to_camera_view(scene, co_cam, root.matrix_world @ Vector(world(((a[0] + b[0]) / 2, (a[1] + b[1]) / 2), depth(u))))
            return round(v.x, 4), round(1 - v.y, 4)
        dist -= ln


def pose(t):
    s = min(1, max(0, (t - INTRO) / LOOP))
    sway = math.sin(2 * math.pi * s) * (1 - math.cos(2 * math.pi * s)) / 1.3  # sai e chega parado
    root.rotation_euler = (
        0.42 * (1 - span(t, 0, 2.2, EXPO)) + 0.07 * (1 - math.cos(4 * math.pi * s)) / 2,
        -1.05 * (1 - span(t, 0, 2.2, EXPO)) + 0.42 * sway,
        0,
    )
    root.scale = [0.9 + 0.1 * span(t, 0, 1.6, EXPO)] * 3
    orbit = span(t, 1.0, 2.1, INOUT) * TOTAL
    comet = span(s, 0.12, 0.62, INOUT) * (TOTAL + 8) - 2
    start = 0.0
    for n in (*PLATES, *ORBIT):
        nodes = bpy.data.materials[n].node_tree.nodes
        if n in PLATES:
            a, b = WINDOWS[n]
            p = span(t, a, b, INOUT)
            rv, ed, cm = p * 1.12 - 0.02, math.sin(math.pi * p) ** 0.5 if 0 < p < 1 else 0, -9
        else:
            p = (orbit - start) / LENGTHS[n]
            rv, ed, cm = (p if p < 1 else 2), 1.0 if 0 < p < 1 else 0, (comet - start) / LENGTHS[n]
            start += LENGTHS[n]
        nodes["reveal"].outputs[0].default_value = rv if p > 0 else -1
        nodes["edge"].outputs[0].default_value = ed
        nodes["gloss"].outputs[0].default_value = min(1, abs(root.rotation_euler[1]) / 0.12)  # em repouso, zero: é o logo
        nodes["comet"].outputs[0].default_value = cm
        nodes["comet_power"].outputs[0].default_value = math.sin(math.pi * span(s, 0.12, 0.62, INOUT)) ** 0.5 if 0 < s < 1 else 0
        if "shadow" in nodes:
            nodes["shadow"].outputs[0].default_value = span(t, 1.35, 1.85, INOUT)
    if 0 < orbit < TOTAL:
        return (*head(orbit), round(math.sin(math.pi * orbit / TOTAL) ** 0.4, 3))
    if 0 < s < 1 and 0 < comet < TOTAL:
        return (*head(comet), round(0.8 * math.sin(math.pi * comet / TOTAL) ** 0.6, 3))
    return (0.5, 0.5, 0)


if args.times:
    frames = [(f"t{float(x):05.2f}", float(x)) for x in args.times.split(",")]
else:
    frames = [(f"f{i:04d}", i / args.fps) for i in range(round((INTRO + LOOP) * args.fps))]
track = []
for name, t in frames:
    track.append(pose(t))  # x, y e força do brilho, usados pela composição do HyperFrames
    r.filepath = str(OUT / f"{name}.png")
    bpy.ops.render.render(write_still=True)
(OUT / "track.json").write_text(json.dumps(track))
