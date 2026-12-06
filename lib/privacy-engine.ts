// 隐私模式引擎：浏览器端抠图，照片字节不出设备。
// 引擎 = @imgly/background-removal（WASM，AGPL，法务上线前确认）。
// 未装 imgly 时（M2 当前阶段）降级为"服务端抠图 + 本地换底色"，保证功能可用。
// 未来接 imgly 后：removeBackground 在本地出 matte，本地合成底色，全程无网络请求。

export type Engine = "server" | "client";

// 本地换底色合成（matte 必须来自 /api/process bg=white 的抠图结果：
// 白色 = 被擦除的背景，alpha = matte 灰度，前景原色保留，贴到目标底色上。
// 不能拿"已换过底色的成品图"当 src —— 前景里残留的旧底色会跟着显示出来。）
export function compositeBackground(
  srcCanvas: HTMLCanvasElement,
  matteDataUrl: string,
  bg: string,
): Promise<string> {
  const bgc: Record<string, string> = {
    white: "#ffffff",
    blue: "#0066cc",
    red: "#ff0000",
    grey: "#c8c8c8",
  };
  const bgFill = bgc[bg] ?? "#ffffff";
  return new Promise((resolve, reject) => {
    const matteImg = new Image();
    matteImg.onload = () => {
      const w = srcCanvas.width, h = srcCanvas.height;
      const out = document.createElement("canvas");
      out.width = w; out.height = h;
      const ctx = out.getContext("2d")!;
      // 1) 目标底色
      ctx.fillStyle = bgFill;
      ctx.fillRect(0, 0, w, h);
      // 2) 原图 × matte 作 alpha → 前景贴回
      const tmp = document.createElement("canvas");
      tmp.width = w; tmp.height = h;
      const tctx = tmp.getContext("2d")!;
      tctx.drawImage(srcCanvas, 0, 0);
      tctx.globalCompositeOperation = "destination-in";
      tctx.drawImage(matteImg, 0, 0, w, h);
      ctx.drawImage(tmp, 0, 0);
      resolve(out.toDataURL("image/png"));
    };
    matteImg.onerror = reject;
    matteImg.src = matteDataUrl;
  });
}

// imgly 占位：装了 @imgly/background-removal 后启用
export async function clientCutout(blob: Blob): Promise<string> {
  // 动态 import 避免没装就报错
  try {
    const mod: any = await import("@imgly/background-removal");
    const url = await mod.removeBackground(blob);
    // 返回带 alpha 的 PNG dataURL（imgly 直接出前景透明图）
    const buf = await (await fetch(url)).arrayBuffer();
    const img = new Image();
    img.src = await createObjectURL(buf);
    await new Promise((r) => (img.onload = r));
    const c = document.createElement("canvas");
    c.width = img.width; c.height = img.height;
    c.getContext("2d")!.drawImage(img, 0, 0);
    return c.toDataURL("image/png");
  } catch {
    throw new Error("imgly not installed — falling back to server cutout");
  }
}

function createObjectURL(buf: ArrayBuffer) {
  return URL.createObjectURL(new Blob([buf]));
}
