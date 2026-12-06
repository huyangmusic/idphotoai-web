// @imgly/background-removal stub 声明（真实包接入后此文件自动被真包 .d.ts 取代）。
// 隐私模式端侧抠图引擎占位：M2 阶段未装真包，build 需要模块可解析。
declare module "@imgly/background-removal" {
  export function removeBackground(input: Blob | string, options?: Record<string, unknown>): Promise<string>;
}
