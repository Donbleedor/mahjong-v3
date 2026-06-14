/**
 * effects.js - 轻量 Spine 3.8 播放器（仅服务于 box_broken 消除特效）
 * 解析 Spine JSON / atlas，使用 Canvas 2D 绘制骨骼附件。
 * JSON 与 atlas 内联，避免 file:// 直接打开时 fetch 被 CORS 阻断；PNG 仍走 <img>。
 */

const BOX_BROKEN_JSON = {"skeleton":{"hash":"HTgb5puvSF4GkPehepyDxx/Wchw","spine":"3.8.99","x":-164.95,"y":-154.98,"width":304.44,"height":343.64,"images":"./images/"},"bones":[{"name":"root"},{"name":"break","parent":"root"},{"name":"break_1","parent":"break","x":-94.91,"y":86.1,"scaleX":1.1,"scaleY":1.1},{"name":"break_2","parent":"break","x":50.37,"y":-80.24,"scaleX":1.1,"scaleY":1.1},{"name":"break_3","parent":"break","x":-63.15,"y":-1.81,"scaleX":1.1,"scaleY":1.1},{"name":"break_4","parent":"break","x":57.98,"y":68.16,"scaleX":1.1,"scaleY":1.1},{"name":"break_5","parent":"break","x":17.76,"y":-14,"scaleX":1.1,"scaleY":1.1},{"name":"break_6","parent":"break","x":0.5,"y":16.84,"scaleX":1.1,"scaleY":1.1},{"name":"break_7","parent":"break","rotation":90,"x":-24.7,"y":-15.5,"scaleX":1.1,"scaleY":1.1},{"name":"break_8","parent":"break","x":30.03,"y":-18,"scaleX":1.1,"scaleY":1.1},{"name":"break_9","parent":"break","x":-22.36,"y":30.34,"scaleX":1.1,"scaleY":1.1},{"name":"break_10","parent":"break","x":-12.78,"scaleX":1.1,"scaleY":1.1},{"name":"break_11","parent":"break","rotation":180,"x":0.5,"y":16.84,"scaleX":1.1,"scaleY":1.1}],"slots":[{"name":"break_10","bone":"break_10","attachment":"break_10"},{"name":"break_9","bone":"break_9","attachment":"break_9"},{"name":"break_8","bone":"break_8","attachment":"break_8"},{"name":"break_7","bone":"break_7","attachment":"break_7"},{"name":"break_6","bone":"break_6","attachment":"break_6"},{"name":"break_11","bone":"break_11","attachment":"break_6"},{"name":"break_5","bone":"break_5","attachment":"break_5"},{"name":"break_4","bone":"break_4","attachment":"break_4"},{"name":"break_3","bone":"break_3","attachment":"break_3"},{"name":"break_2","bone":"break_2","attachment":"break_2"},{"name":"break_1","bone":"break_1","attachment":"break_1"}],"skins":[{"name":"default","attachments":{"break_1":{"break_1":{"width":27,"height":29}},"break_2":{"break_2":{"width":25,"height":24}},"break_3":{"break_3":{"width":18,"height":23}},"break_4":{"break_4":{"width":28,"height":28}},"break_5":{"break_5":{"width":24,"height":26}},"break_6":{"break_6":{"y":7.2,"width":201,"height":298}},"break_7":{"break_7":{"width":232,"height":255}},"break_8":{"break_8":{"width":199,"height":245}},"break_9":{"break_9":{"width":253,"height":197}},"break_10":{"break_10":{"width":36,"height":27}},"break_11":{"break_6":{"y":7.2,"width":201,"height":298}}}}],"animations":{"box_broken":{"slots":{"break_1":{"attachment":[{"name":null},{"time":0.2667,"name":"break_1"}]},"break_2":{"attachment":[{"name":null},{"time":0.2667,"name":"break_2"}]},"break_3":{"attachment":[{"name":null},{"time":0.2667,"name":"break_3"}]},"break_4":{"attachment":[{"name":null},{"time":0.3,"name":"break_4"}]},"break_5":{"attachment":[{"name":null},{"time":0.2333,"name":"break_5"}]},"break_6":{"attachment":[{"name":null},{"time":0.2333,"name":"break_6"}]},"break_7":{"attachment":[{"name":null},{"time":0.2667,"name":"break_7"}]},"break_8":{"attachment":[{"name":null},{"time":0.2,"name":"break_8"}]},"break_9":{"attachment":[{"name":null},{"time":0.3,"name":"break_9"}]},"break_10":{"attachment":[{"name":null},{"time":0.3333,"name":"break_10"}]},"break_11":{"attachment":[{"name":null},{"time":0.3667,"name":"break_6"}]}},"bones":{"break_8":{"rotate":[{},{"time":1.0333,"angle":30}],"translate":[{"x":-27.59,"y":-34.89,"curve":"stepped"},{"time":0.2,"x":-27.59,"y":-34.89,"curve":0,"c2":0.11,"c3":0.531},{"time":0.3667,"x":-60.03,"y":62.62,"curve":0.25,"c4":0.87},{"time":1.0333,"x":-110.03,"y":-1336.12}],"scale":[{"x":0.3,"y":0.3,"curve":"stepped"},{"time":0.2,"x":0.3,"y":0.3,"curve":0,"c2":0.11,"c3":0.531},{"time":0.3667,"curve":0.25,"c4":0.87},{"time":1.0333,"x":1.3,"y":1.3}]},"break_7":{"rotate":[{"angle":-90},{"time":1.1,"angle":-130}],"translate":[{"x":62.55,"y":-21.52,"curve":"stepped"},{"time":0.2667,"x":62.55,"y":-21.52,"curve":0,"c2":0.11,"c3":0.531},{"time":0.4,"x":24.7,"y":81.17,"curve":0.25,"c4":0.87},{"time":1.1,"x":54.7,"y":-1375.11}],"scale":[{"x":0.3,"y":0.3,"curve":"stepped"},{"time":0.2667,"x":0.3,"y":0.3,"curve":0,"c2":0.11,"c3":0.531},{"time":0.4}]},"break_6":{"rotate":[{},{"time":1.0667,"angle":-20}],"translate":[{"x":2.17,"y":-69.72,"curve":"stepped"},{"time":0.2333,"x":2.17,"y":-69.72,"curve":0,"c2":0.11,"c3":0.531},{"time":0.3667,"x":-51.05,"y":70.45,"curve":0.25,"c4":0.87},{"time":1.0667,"x":-45.98,"y":-1358.69}],"scale":[{"x":0.3,"y":0.3,"curve":"stepped"},{"time":0.2333,"x":0.3,"y":0.3,"curve":0,"c2":0.11,"c3":0.531},{"time":0.3667,"curve":0.25,"c4":0.87},{"time":1.0667,"x":1.5,"y":1.5}]},"break_5":{"rotate":[{},{"time":1.0667,"angle":120}],"translate":[{"x":-12.42,"y":-38.68,"curve":"stepped"},{"time":0.2333,"x":-12.42,"y":-38.68,"curve":0,"c2":0.11,"c3":0.531},{"time":0.5,"x":-104.54,"y":215.54,"curve":0.25,"c4":0.87},{"time":1.0667,"x":-293.31,"y":-1425.71}],"scale":[{"x":0.3,"y":0.3,"curve":"stepped"},{"time":0.2333,"x":0.3,"y":0.3,"curve":0,"c2":0.11,"c3":0.531},{"time":0.5,"curve":0.25,"c4":0.87},{"time":1.0667,"x":1.3,"y":1.3}]},"break_4":{"rotate":[{"angle":80,"curve":"stepped"},{"time":0.3,"angle":80,"curve":0,"c2":0.11,"c3":0.531},{"time":0.6,"angle":-40,"curve":0.25,"c4":0.87},{"time":1.1333,"angle":-120}],"translate":[{"x":-15.98,"y":-100.4,"curve":"stepped"},{"time":0.3,"x":-15.98,"y":-100.4,"curve":0,"c2":0.11,"c3":0.531},{"time":0.5667,"x":-24.56,"y":112.66,"curve":0.25,"c4":0.87},{"time":1.1333,"x":156.87,"y":-1264.9}],"scale":[{"x":0.3,"y":0.3,"curve":"stepped"},{"time":0.3,"x":0.3,"y":0.3,"curve":0,"c2":0.11,"c3":0.531},{"time":0.5667,"x":0.8,"y":0.8,"curve":0.25,"c4":0.87},{"time":1.1333}]},"break_3":{"rotate":[{},{"time":0.5667,"angle":-120,"curve":0.25,"c4":0.87},{"time":1.1,"angle":120}],"translate":[{"x":44.61,"y":-47.79,"curve":"stepped"},{"time":0.2667,"x":44.61,"y":-47.79,"curve":0,"c2":0.11,"c3":0.531},{"time":0.4,"x":148.77,"y":103.96,"curve":0.25,"c4":0.87},{"time":1.1,"x":353.94,"y":-1377.69}],"scale":[{"x":0.3,"y":0.3,"curve":"stepped"},{"time":0.2667,"x":0.3,"y":0.3,"curve":0,"c2":0.11,"c3":0.531},{"time":0.4,"curve":0.25,"c4":0.87},{"time":1.1,"x":1.3,"y":1.3}]},"break_2":{"rotate":[{},{"time":1.1,"angle":180}],"translate":[{"x":-63.09,"y":28.84,"curve":"stepped"},{"time":0.2667,"x":-63.09,"y":28.84,"curve":0,"c2":0.11,"c3":0.531},{"time":0.5,"x":-186.4,"y":185.68,"curve":0.25,"c4":0.87},{"time":1.1,"x":-344.27,"y":-1343.47}],"scale":[{"x":0.3,"y":0.3,"curve":"stepped"},{"time":0.2667,"x":0.3,"y":0.3,"curve":0,"c2":0.11,"c3":0.531},{"time":0.5,"curve":0.25,"c4":0.87},{"time":1.1,"x":1.3,"y":1.3}]},"break_1":{"rotate":[{},{"time":0.5667,"angle":150,"curve":0.25,"c4":0.87},{"time":1.1,"angle":-60}],"translate":[{"x":138.43,"y":-116.26,"curve":"stepped"},{"time":0.2667,"x":138.43,"y":-116.26,"curve":0,"c2":0.11,"c3":0.531},{"time":0.4333,"x":63.66,"y":0.11,"curve":0.25,"c4":0.87},{"time":1.1,"x":137.79,"y":-1267.28}],"scale":[{"x":0.3,"y":0.3,"curve":"stepped"},{"time":0.2667,"x":0.3,"y":0.3,"curve":0,"c2":0.11,"c3":0.531},{"time":0.4333,"x":0.8,"y":0.8,"curve":0.25,"c4":0.87},{"time":1.1}]},"break_9":{"rotate":[{},{"time":1.1333,"angle":10}],"translate":[{"x":25.03,"y":-83.22,"curve":"stepped"},{"time":0.3,"x":25.03,"y":-83.22,"curve":0,"c2":0.11,"c3":0.531},{"time":0.4333,"x":31.37,"y":27.33,"curve":0.25,"c4":0.87},{"time":1.1333,"x":-13.13,"y":-1495.97}],"scale":[{"x":0.3,"y":0.3,"curve":"stepped"},{"time":0.3,"x":0.3,"y":0.3,"curve":0,"c2":0.11,"c3":0.531},{"time":0.4333,"curve":0.25,"c4":0.87},{"time":1.1333,"x":1.3,"y":1.3}]},"break_10":{"rotate":[{},{"time":1.1667,"angle":30}],"translate":[{"x":15.01,"y":-52.9,"curve":"stepped"},{"time":0.3333,"x":15.01,"y":-52.9,"curve":0,"c2":0.11,"c3":0.531},{"time":0.4667,"x":-4.18,"y":75.14,"curve":0.25,"c4":0.87},{"time":1.1667,"x":11.77,"y":-1513.55}],"scale":[{"x":0.3,"y":0.3,"curve":"stepped"},{"time":0.3333,"x":0.3,"y":0.3,"curve":0,"c2":0.11,"c3":0.531},{"time":0.4667,"curve":0.25,"c4":0.87},{"time":1.1667,"x":1.3,"y":1.3}]},"break_11":{"translate":[{"x":2.17,"y":-69.72,"curve":"stepped"},{"time":0.3667,"x":2.17,"y":-69.72,"curve":0,"c2":0.11,"c3":0.531},{"time":0.5,"x":-7.38,"y":55.04,"curve":0.25,"c4":0.87},{"time":1.2,"x":13.11,"y":-1366.4}],"scale":[{"x":0.3,"y":0.3,"curve":"stepped"},{"time":0.3667,"x":0.3,"y":0.3,"curve":0,"c2":0.11,"c3":0.531},{"time":0.5,"curve":0.25,"c4":0.87},{"time":1.2,"x":1.5,"y":1.5}]}}}}};

const BOX_BROKEN_ATLAS = `
box_broken.webp
size: 462,520
format: RGBA8888
filter: Linear,Linear
repeat: none
break_1
  rotate: true
  xy: 249, 2
  size: 27, 29
  orig: 27, 29
  offset: 0, 0
  index: -1
break_10
  rotate: false
  xy: 205, 227
  size: 36, 27
  orig: 36, 27
  offset: 0, 0
  index: -1
break_2
  rotate: false
  xy: 308, 6
  size: 25, 23
  orig: 25, 24
  offset: 0, 1
  index: -1
break_3
  rotate: true
  xy: 335, 11
  size: 18, 23
  orig: 18, 23
  offset: 0, 0
  index: -1
break_4
  rotate: false
  xy: 205, 256
  size: 28, 28
  orig: 28, 28
  offset: 0, 0
  index: -1
break_5
  rotate: true
  xy: 280, 5
  size: 24, 26
  orig: 24, 26
  offset: 0, 0
  index: -1
break_6
  rotate: false
  xy: 2, 220
  size: 201, 298
  orig: 201, 298
  offset: 0, 0
  index: -1
break_7
  rotate: true
  xy: 205, 286
  size: 232, 255
  orig: 232, 255
  offset: 0, 0
  index: -1
break_8
  rotate: true
  xy: 2, 19
  size: 199, 245
  orig: 199, 245
  offset: 0, 0
  index: -1
break_9
  rotate: true
  xy: 249, 31
  size: 253, 197
  orig: 253, 197
  offset: 0, 0
  index: -1
`;

const Effects = {
    PNG_PATH: 'assets/effects/box_broken/box_broken.webp',

    skeleton: null,
    regions: {},
    atlasImage: null,
    loaded: false,
    loadPromise: null,

    canvas: null,
    ctx: null,
    parentEl: null,
    instances: [],
    rafId: null,

    // 加载并解析所有资源；JSON/atlas 已内联，仅 PNG 异步加载
    async ensureLoaded() {
        if (this.loaded) return true;
        if (this.loadPromise) return this.loadPromise;
        this.loadPromise = (async () => {
            try {
                this.atlasImage = await this._loadImage(this.PNG_PATH);
                this.regions = this._parseAtlas(BOX_BROKEN_ATLAS);
                this._prerenderRegions();
                this.skeleton = this._buildSkeleton(BOX_BROKEN_JSON);
                this.loaded = true;
                return true;
            } catch (e) {
                console.warn('[Effects] failed to load spine effect', e);
                this.loaded = false;
                return false;
            }
        })();
        return this.loadPromise;
    },

    _loadImage(src) {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = () => resolve(img);
            img.onerror = reject;
            img.src = src;
        });
    },

    // ---- atlas 解析 ----
    _parseAtlas(text) {
        const regions = {};
        const lines = text.split(/\r?\n/);
        let i = 0;
        // 跳过头部（文件名行 + 4 行属性 size/format/filter/repeat）
        // 通用做法：寻找首行无前导空格、无冒号、且不是空行的行作为 region 名。
        // 头部行带冒号。
        while (i < lines.length) {
            const raw = lines[i];
            if (!raw || !raw.trim()) { i++; continue; }
            if (raw.startsWith(' ') || raw.startsWith('\t')) { i++; continue; }
            if (raw.includes(':')) { i++; continue; }
            const name = raw.trim();
            const region = { name, rotate: false, x: 0, y: 0, w: 0, h: 0, origW: 0, origH: 0, offsetX: 0, offsetY: 0 };
            i++;
            while (i < lines.length && (lines[i].startsWith(' ') || lines[i].startsWith('\t'))) {
                const propLine = lines[i].trim();
                const colonIdx = propLine.indexOf(':');
                if (colonIdx < 0) { i++; continue; }
                const key = propLine.slice(0, colonIdx).trim();
                const val = propLine.slice(colonIdx + 1).trim();
                if (key === 'rotate') {
                    region.rotate = (val === 'true');
                } else if (key === 'xy') {
                    const [a, b] = val.split(',').map(s => parseInt(s.trim(), 10));
                    region.x = a; region.y = b;
                } else if (key === 'size') {
                    const [a, b] = val.split(',').map(s => parseInt(s.trim(), 10));
                    region.w = a; region.h = b;
                    if (!region.origW) region.origW = a;
                    if (!region.origH) region.origH = b;
                } else if (key === 'orig') {
                    const [a, b] = val.split(',').map(s => parseInt(s.trim(), 10));
                    region.origW = a; region.origH = b;
                } else if (key === 'offset') {
                    const [a, b] = val.split(',').map(s => parseInt(s.trim(), 10));
                    region.offsetX = a; region.offsetY = b;
                }
                i++;
            }
            regions[name] = region;
        }
        return regions;
    },

    // 把每个 atlas region 预渲染到独立 canvas（已恢复正向朝向），运行时直接 drawImage 即可。
    _prerenderRegions() {
        for (const region of Object.values(this.regions)) {
            const w = region.origW || region.w;
            const h = region.origH || region.h;
            const off = document.createElement('canvas');
            off.width = Math.max(1, w);
            off.height = Math.max(1, h);
            const c = off.getContext('2d');
            if (region.rotate) {
                // libgdx atlas: 内部图像逆时针 90° 存储；恢复需顺时针 90°。
                c.save();
                c.translate(w / 2, h / 2);
                c.rotate(Math.PI / 2);
                c.drawImage(this.atlasImage, region.x, region.y, h, w, -h / 2, -w / 2, h, w);
                c.restore();
            } else {
                c.drawImage(this.atlasImage, region.x, region.y, w, h, 0, 0, w, h);
            }
            region.image = off;
        }
    },

    // ---- skeleton + animation 解析 ----
    _buildSkeleton(json) {
        const bones = (json.bones || []).map(b => ({
            name: b.name,
            parent: b.parent || null,
            x: b.x || 0,
            y: b.y || 0,
            rotation: b.rotation || 0,
            scaleX: b.scaleX !== undefined ? b.scaleX : 1,
            scaleY: b.scaleY !== undefined ? b.scaleY : 1,
        }));
        const slots = (json.slots || []).map(s => ({
            name: s.name,
            bone: s.bone,
            attachment: s.attachment !== undefined ? s.attachment : null,
        }));
        const defaultSkin = (json.skins || []).find(s => s.name === 'default') ||
                            (Array.isArray(json.skins) ? json.skins[0] : null) ||
                            { attachments: json.skins && json.skins.default ? json.skins.default : {} };
        const skinAttachments = defaultSkin.attachments || {};

        const anim = (json.animations && json.animations.box_broken) || {};
        const boneTimelines = {};
        for (const [boneName, ti] of Object.entries(anim.bones || {})) {
            boneTimelines[boneName] = {
                rotate: this._parseValueTimeline(ti.rotate, ['angle']),
                translate: this._parseValueTimeline(ti.translate, ['x', 'y']),
                scale: this._parseValueTimeline(ti.scale, ['x', 'y']),
            };
        }
        const slotTimelines = {};
        for (const [slotName, ti] of Object.entries(anim.slots || {})) {
            const tlObj = {};
            if (ti.attachment) {
                tlObj.attachment = ti.attachment.map(k => ({
                    time: k.time || 0,
                    name: k.name === undefined ? null : k.name,
                }));
            }
            slotTimelines[slotName] = tlObj;
        }
        let duration = 0;
        const trackDur = arr => {
            if (!arr) return;
            for (const k of arr) if (k.time > duration) duration = k.time;
        };
        for (const ti of Object.values(boneTimelines)) {
            trackDur(ti.rotate); trackDur(ti.translate); trackDur(ti.scale);
        }
        for (const ti of Object.values(slotTimelines)) {
            trackDur(ti.attachment);
        }
        if (duration <= 0) duration = 1.2;

        return { bones, slots, skinAttachments, boneTimelines, slotTimelines, duration };
    },

    _parseValueTimeline(arr, valueKeys) {
        if (!arr || !arr.length) return null;
        return arr.map(k => {
            const frame = { time: k.time || 0 };
            for (const vk of valueKeys) {
                if (k[vk] !== undefined) frame[vk] = k[vk];
                else frame[vk + '_missing'] = true;
            }
            if (k.curve === 'stepped') {
                frame.curve = 'stepped';
            } else if (Array.isArray(k.curve)) {
                frame.curve = k.curve;
            } else if (typeof k.curve === 'number') {
                frame.curve = [
                    k.curve,
                    (k.c2 !== undefined) ? k.c2 : 0,
                    (k.c3 !== undefined) ? k.c3 : 1,
                    (k.c4 !== undefined) ? k.c4 : 1,
                ];
            } else {
                frame.curve = 'linear';
            }
            return frame;
        });
    },

    _evalTimeline(timeline, time, keys, defaultValue) {
        const out = {};
        if (!timeline || !timeline.length) {
            for (const k of keys) out[k] = defaultValue;
            return out;
        }
        if (time <= timeline[0].time) {
            const f = timeline[0];
            for (const k of keys) out[k] = f[k + '_missing'] ? defaultValue : f[k];
            return out;
        }
        const last = timeline[timeline.length - 1];
        if (time >= last.time) {
            for (const k of keys) out[k] = last[k + '_missing'] ? defaultValue : last[k];
            return out;
        }
        let i = 0;
        for (; i < timeline.length - 1; i++) {
            if (timeline[i + 1].time > time) break;
        }
        const f0 = timeline[i];
        const f1 = timeline[i + 1];
        const seg = f1.time - f0.time;
        const t = seg > 0 ? (time - f0.time) / seg : 0;
        let alpha;
        if (f0.curve === 'stepped') alpha = 0;
        else if (f0.curve === 'linear') alpha = t;
        else alpha = this._bezierY(f0.curve, t);
        for (const k of keys) {
            const v0 = f0[k + '_missing'] ? defaultValue : f0[k];
            const v1 = f1[k + '_missing'] ? defaultValue : f1[k];
            out[k] = v0 + (v1 - v0) * alpha;
        }
        return out;
    },

    // 给定 1D 三次贝塞尔 (cx1,cy1,cx2,cy2)，对参数 t（沿 x 轴 [0,1]）求 y。
    _bezierY(c, t) {
        const cx1 = c[0], cy1 = c[1], cx2 = c[2], cy2 = c[3];
        const bx = (s) => 3 * (1 - s) * (1 - s) * s * cx1 + 3 * (1 - s) * s * s * cx2 + s * s * s;
        const by = (s) => 3 * (1 - s) * (1 - s) * s * cy1 + 3 * (1 - s) * s * s * cy2 + s * s * s;
        let lo = 0, hi = 1;
        for (let i = 0; i < 20; i++) {
            const mid = (lo + hi) / 2;
            if (bx(mid) < t) lo = mid;
            else hi = mid;
        }
        return by((lo + hi) / 2);
    },

    _applyAnimation(time) {
        const sk = this.skeleton;
        const boneStates = {};
        for (const bone of sk.bones) {
            const tl = sk.boneTimelines[bone.name];
            let lx = bone.x, ly = bone.y, lr = bone.rotation, lsx = bone.scaleX, lsy = bone.scaleY;
            if (tl) {
                if (tl.translate) {
                    const v = this._evalTimeline(tl.translate, time, ['x', 'y'], 0);
                    lx = bone.x + v.x;
                    ly = bone.y + v.y;
                }
                if (tl.rotate) {
                    const v = this._evalTimeline(tl.rotate, time, ['angle'], 0);
                    lr = bone.rotation + v.angle;
                }
                if (tl.scale) {
                    const v = this._evalTimeline(tl.scale, time, ['x', 'y'], 1);
                    lsx = bone.scaleX * v.x;
                    lsy = bone.scaleY * v.y;
                }
            }
            let wx, wy, wr, wsx, wsy;
            if (bone.parent && boneStates[bone.parent]) {
                const p = boneStates[bone.parent];
                const rad = p.wr * Math.PI / 180;
                const cos = Math.cos(rad), sin = Math.sin(rad);
                wx = p.wx + (cos * lx * p.wsx - sin * ly * p.wsy);
                wy = p.wy + (sin * lx * p.wsx + cos * ly * p.wsy);
                wr = p.wr + lr;
                wsx = p.wsx * lsx;
                wsy = p.wsy * lsy;
            } else {
                wx = lx; wy = ly; wr = lr; wsx = lsx; wsy = lsy;
            }
            boneStates[bone.name] = { wx, wy, wr, wsx, wsy };
        }
        const slotStates = {};
        for (const slot of sk.slots) {
            let attachment = slot.attachment;
            const tl = sk.slotTimelines[slot.name];
            if (tl && tl.attachment) {
                for (const f of tl.attachment) {
                    if (f.time <= time) attachment = f.name;
                    else break;
                }
            }
            slotStates[slot.name] = { bone: slot.bone, attachment };
        }
        return { boneStates, slotStates };
    },

    _drawInstance(inst, time) {
        const ctx = this.ctx;
        const sk = this.skeleton;
        const { boneStates, slotStates } = this._applyAnimation(time);

        for (const slot of sk.slots) {
            const ss = slotStates[slot.name];
            if (!ss || !ss.attachment) continue;
            const slotMap = sk.skinAttachments[slot.name];
            if (!slotMap) continue;
            const attachData = slotMap[ss.attachment];
            if (!attachData) continue;
            const regionName = attachData.name || ss.attachment;
            const region = this.regions[regionName];
            if (!region || !region.image) continue;
            const bs = boneStates[ss.bone];
            if (!bs) continue;

            const ax = attachData.x || 0;
            const ay = attachData.y || 0;
            const arot = attachData.rotation || 0;
            const asx = attachData.scaleX !== undefined ? attachData.scaleX : 1;
            const asy = attachData.scaleY !== undefined ? attachData.scaleY : 1;
            const aw = attachData.width || region.origW;
            const ah = attachData.height || region.origH;

            ctx.save();
            // 屏幕原点 + 整体缩放
            ctx.translate(inst.x, inst.y);
            ctx.scale(inst.scale, inst.scale);
            // 进入 Spine Y-up 局部空间：x 不变，y 翻转。后续变换照搬 Spine 数值。
            ctx.scale(1, -1);
            // 骨骼世界 transform
            ctx.translate(bs.wx, bs.wy);
            ctx.rotate(bs.wr * Math.PI / 180);
            ctx.scale(bs.wsx, bs.wsy);
            // 附件相对骨骼的 transform
            ctx.translate(ax, ay);
            ctx.rotate(arot * Math.PI / 180);
            ctx.scale(asx, asy);
            // 绘制图像前再次翻转 Y，使 row 0 朝向 Spine +Y（屏幕“上”）
            ctx.scale(1, -1);
            ctx.globalAlpha = inst.alpha != null ? inst.alpha : 1;
            ctx.drawImage(region.image, -aw / 2, -ah / 2, aw, ah);
            ctx.restore();
        }
    },

    // ---- 画布管理 ----
    attach(parentEl) {
        if (!parentEl) return;
        if (this.canvas && this.canvas.parentNode === parentEl) {
            this._sizeCanvas();
            return;
        }
        if (this.canvas && this.canvas.parentNode) {
            this.canvas.parentNode.removeChild(this.canvas);
        }
        if (!this.canvas) {
            this.canvas = document.createElement('canvas');
            this.canvas.className = 'effects-canvas';
            this.ctx = this.canvas.getContext('2d');
        }
        this.parentEl = parentEl;
        parentEl.appendChild(this.canvas);
        this._sizeCanvas();
    },

    _sizeCanvas() {
        if (!this.canvas || !this.parentEl) return;
        const w = this.parentEl.clientWidth;
        const h = this.parentEl.clientHeight;
        const dpr = window.devicePixelRatio || 1;
        this.canvas.width = Math.max(1, Math.floor(w * dpr));
        this.canvas.height = Math.max(1, Math.floor(h * dpr));
        this.canvas.style.width = w + 'px';
        this.canvas.style.height = h + 'px';
        if (this.ctx) this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    },

    resize() {
        this._sizeCanvas();
    },

    // ---- 触发特效 ----
    async spawn(parentEl, x, y, scale) {
        if (!this.loaded) await this.ensureLoaded();
        if (!this.loaded || !this.skeleton) return;
        if (parentEl && parentEl !== this.parentEl) {
            this.attach(parentEl);
        } else if (this.parentEl) {
            this._sizeCanvas();
        }
        const inst = {
            x, y,
            scale: scale || 0.3,
            startTime: performance.now() / 1000,
            alpha: 1,
        };
        this.instances.push(inst);
        this._startLoop();
    },

    _startLoop() {
        if (this.rafId) return;
        const step = (now) => {
            this._render(now / 1000);
            if (this.instances.length === 0) {
                this.rafId = null;
                if (this.ctx && this.canvas) {
                    const dpr = window.devicePixelRatio || 1;
                    this.ctx.clearRect(0, 0, this.canvas.width / dpr, this.canvas.height / dpr);
                }
                return;
            }
            this.rafId = requestAnimationFrame(step);
        };
        this.rafId = requestAnimationFrame(step);
    },

    _render(now) {
        if (!this.canvas || !this.ctx) return;
        const dpr = window.devicePixelRatio || 1;
        const w = this.canvas.width / dpr;
        const h = this.canvas.height / dpr;
        this.ctx.clearRect(0, 0, w, h);
        const dur = this.skeleton.duration;
        const remaining = [];
        for (const inst of this.instances) {
            const t = now - inst.startTime;
            if (t > dur) continue;
            // 末段淡出，避免最后一帧硬切
            const fadeStart = dur * 0.85;
            inst.alpha = t < fadeStart ? 1 : Math.max(0, 1 - (t - fadeStart) / (dur - fadeStart));
            this._drawInstance(inst, t);
            remaining.push(inst);
        }
        this.instances = remaining;
    },

    clear() {
        this.instances.length = 0;
        if (this.rafId) {
            cancelAnimationFrame(this.rafId);
            this.rafId = null;
        }
        if (this.ctx && this.canvas) {
            const dpr = window.devicePixelRatio || 1;
            this.ctx.clearRect(0, 0, this.canvas.width / dpr, this.canvas.height / dpr);
        }
    },
};

// 启动时尽早开始预加载（不阻塞）。effects.js 在 DOMContentLoaded 前加载也立即触发。
if (typeof window !== 'undefined') {
    if (document.readyState === 'loading') {
        window.addEventListener('DOMContentLoaded', () => { Effects.ensureLoaded(); });
    } else {
        Effects.ensureLoaded();
    }
}
