import {
  type CircuitContext,
  sampleContractAddress,
  createConstructorContext,
  createCircuitContext
} from "@midnight-ntwrk/compact-runtime";
import {
  Contract,
  type Ledger,
  ledger
} from "../managed/esports_wager/contract/index.js";
import { type EsportsWagerPrivateState, witnesses } from "../witnesses.js";

export class CounterSimulator {
  readonly contract: Contract<EsportsWagerPrivateState>;
  circuitContext: CircuitContext<EsportsWagerPrivateState>;

  constructor() {
    this.contract = new Contract<EsportsWagerPrivateState>(witnesses);
    const {
      currentPrivateState,
      currentContractState,
      currentZswapLocalState
    } = this.contract.initialState(
      createConstructorContext({}, "0".repeat(64))
    );
    this.circuitContext = createCircuitContext(
      sampleContractAddress(),
      currentZswapLocalState,
      currentContractState,
      currentPrivateState
    );
  }

  public getLedger(): Ledger {
    return ledger(this.circuitContext.currentQueryContext.state);
  }

  public bet_team_a(): Ledger {
    this.circuitContext = this.contract.impureCircuits.bet_team_a(
      this.circuitContext
    ).context;
    return ledger(this.circuitContext.currentQueryContext.state);
  }

  public bet_team_b(): Ledger {
    this.circuitContext = this.contract.impureCircuits.bet_team_b(
      this.circuitContext
    ).context;
    return ledger(this.circuitContext.currentQueryContext.state);
  }
}
