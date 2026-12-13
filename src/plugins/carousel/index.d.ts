import type {} from './locale/keys.js'
/**
 * Create an immutable mixed-media Carousel block definition with optional upload and custom source actions.
 * @param {{uploadFile?:UploadFn,actions?:SourceAction[],injectStyles?:boolean,css?:string,
 *   runtimePresets?:import('@shelamkoff/rector-renderer-carousel/types').CarouselRendererConfig['runtimePresets']}} [config]
 * @returns {import('@shelamkoff/rector-model/plugin-kit/types').BlockPluginDefinition<any>}
 */
export function createCarouselPlugin(config?: {
    uploadFile?: UploadFn;
    actions?: SourceAction[];
    injectStyles?: boolean;
    css?: string;
    runtimePresets?: import("@shelamkoff/rector-renderer-carousel/types").CarouselRendererConfig["runtimePresets"];
}): import("@shelamkoff/rector-model/plugin-kit/types.js").BlockPluginDefinition<any>;
export type Slide = import("@shelamkoff/rector-model/shared/blockDataTypes.js").CarouselSlide;
export type UploadFn = (file: File, context: {
    signal: AbortSignal;
}) => Promise<{
    url: string;
    poster?: string;
}>;
export type SourceAction = {
    label: string;
    icon?: string;
    handler: (context: {
        signal: AbortSignal;
    }) => Promise<Slide[] | null>;
};
