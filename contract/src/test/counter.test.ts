import { CounterSimulator } from "./counter-simulator.js";
import { setNetworkId } from "@midnight-ntwrk/midnight-js-network-id";
import { describe, it, expect } from "vitest";

setNetworkId("undeployed");

describe("Esports wager contract", () => {
  it("generates initial ledger state deterministically", () => {
    const simulator0 = new CounterSimulator();
    const simulator1 = new CounterSimulator();
    expect(simulator0.getLedger()).toEqual(simulator1.getLedger());
  });

  it("properly initializes ledger state", () => {
    const simulator = new CounterSimulator();
    const ledger = simulator.getLedger();

    expect(ledger.total_a).toEqual(0n);
    expect(ledger.total_b).toEqual(0n);
  });

  it("bets on team A correctly", () => {
    const simulator = new CounterSimulator();
    const nextLedgerState = simulator.bet_team_a();

    expect(nextLedgerState.total_a).toEqual(1n);
    expect(nextLedgerState.total_b).toEqual(0n);
  });

  it("bets on team B correctly", () => {
    const simulator = new CounterSimulator();
    const nextLedgerState = simulator.bet_team_b();

    expect(nextLedgerState.total_a).toEqual(0n);
    expect(nextLedgerState.total_b).toEqual(1n);
  });
});
