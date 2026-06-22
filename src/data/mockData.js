/* ============================================================
   Mock Data Generator for all 8 Dashboard Layers
   Imports stable, static data from mockData.json at the root.
   ============================================================ */

import mockData from '../../mockData.json';

export function mockExecutiveOverview() {
  return [mockData.executiveOverview];
}

export function mockSalesTradeMarketing() {
  return [mockData.salesTradeMarketing];
}

export function mockMarketing() {
  return [mockData.marketing];
}

export function mockFinance() {
  return [mockData.finance];
}

export function mockSupplyChain() {
  return [mockData.supplyChain];
}

export function mockProcurement() {
  return [mockData.procurement];
}

export function mockHumanResources() {
  return [mockData.humanResources];
}

export function mockLegalAffairs() {
  return [mockData.legalAffairs];
}

export function mockProductionOperation() {
  return [mockData.productionOperation];
}
