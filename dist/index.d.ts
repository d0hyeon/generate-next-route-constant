export interface RouteConstantsConfig {
    outputDir?: string;
    filename?: string;
    inputDir?: string;
}
export declare function withRouteConstants(config?: RouteConstantsConfig): RouteConstantsConfig;
export declare function generateRouteConstants(cliConfig?: RouteConstantsConfig, configPath?: string): Promise<void>;
//# sourceMappingURL=index.d.ts.map