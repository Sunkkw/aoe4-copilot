import type { BuildOrder, CivId } from '../../types';
import { SLICE_1_BUILD_ORDERS } from './slice1Main';
import { SLICE_2_BUILD_ORDERS } from './slice2ClassicA';
import { SLICE_3_BUILD_ORDERS } from './slice3ClassicB';
import { SLICE_4_BUILD_ORDERS } from './slice4Sultans';
import { SLICE_5_BUILD_ORDERS } from './slice5NewEra';

export const BUILTIN_BUILD_ORDERS: BuildOrder[] = [
  ...SLICE_1_BUILD_ORDERS,
  ...SLICE_2_BUILD_ORDERS,
  ...SLICE_3_BUILD_ORDERS,
  ...SLICE_4_BUILD_ORDERS,
  ...SLICE_5_BUILD_ORDERS,
];

export function getBuildOrdersForCiv(
  civId: CivId,
  customBuildOrders: BuildOrder[]
): BuildOrder[] {
  const custom = customBuildOrders.filter((b) => b.civId === civId);
  const builtin = BUILTIN_BUILD_ORDERS.filter((b) => b.civId === civId);
  return [...custom, ...builtin];
}
