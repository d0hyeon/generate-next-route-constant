
import { createParamsPattern, createPathGenerator, type PathVariable } from 'ts-path-params'

const NEXT_DYNAMIC_ROUTE_PATTERN = createParamsPattern('[', ']');

export const generatePath = createPathGenerator(NEXT_DYNAMIC_ROUTE_PATTERN);
export type PathParams<Path extends string> = PathVariable<Path, typeof NEXT_DYNAMIC_ROUTE_PATTERN>;