"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildRoute = void 0;
const ts_path_params_1 = require("ts-path-params");
const NEXT_DYNAMIC_ROUTE_PATTERN = (0, ts_path_params_1.createParamsPattern)('[', ']');
exports.buildRoute = (0, ts_path_params_1.createPathGenerator)(NEXT_DYNAMIC_ROUTE_PATTERN);
//# sourceMappingURL=index.js.map