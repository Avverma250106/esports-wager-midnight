EsportsWager DApp




A Midnight smart contract example demonstrating a privacy-preserving esports betting platform.
EsportsWager allows users to place bets on match outcomes while keeping bet amounts and betting patterns private, ensuring fair odds and automated payouts through zero-knowledge smart contracts.

Supports three network targets:

Network	Description	Command
Preprod	Public testnet (recommended)	npm run preprod-ps
Preview	Public preview testnet	npm run preview-ps
Standalone	Fully local stack via Docker	npm run standalone
Project Structure
esports-wager/
├── contract/                          # Smart contract (Compact language)
│   ├── src/esports_wager.compact      # Betting smart contract
│   └── src/test/                      # Contract unit tests
└── esports-cli/                       # Command-line interface
    ├── src/                           # CLI implementation
    ├── proof-server.yml               # Proof server config
    ├── standalone.yml                 # Local stack config
    └── standalone.env.example         # Standalone environment variables

Core Features

Private betting amounts using Midnight’s confidential ledger

Hidden betting patterns to prevent strategy leakage

Fair odds enforcement through on-chain logic

Automated payouts after match results

Trustless smart contract execution

Zero-knowledge proofs for transaction validation

Prerequisites

Node.js v22.15+
 — check with:

node --version


Docker
 with docker compose

Compact Compiler (v0.28.0)

Install the Compact version manager and compiler:

# Install Compact version manager
curl --proto '=https' --tlsv1.2 -LsSf https://github.com/midnightntwrk/compact/releases/download/compact-v0.4.0/compact-installer.sh | sh

# Add to PATH
source $HOME/.local/bin/env

# Install required compiler version
compact update 0.28.0

# Verify installation
compact --version
compact list

Quick Start (Preprod)
1. Install dependencies
npm install

2. Build the smart contract
cd contract
npm run compact
npm run build
npm run test


Expected output:

Compiling betting circuits:
  circuit "place_bet"
  circuit "settle_bets"


First run may download zero-knowledge parameters (~500MB).

3. Run the DApp
Option A — Auto-start proof server (recommended)
cd esports-cli
npm run preprod-ps

Option B — Manual proof server

Start proof server:

cd esports-cli
docker compose -f proof-server.yml up


Then run CLI:

cd esports-cli
npm run preprod

Using the EsportsWager DApp
Step 1: Create a wallet

Choose [1] Create new wallet

Save the displayed seed

Wallet Overview
Seed: <64-character hex string>

Unshielded Address:
mn_addr_preprod1...

Step 2: Fund your wallet

Copy your unshielded address

Visit the Preprod Faucet

Request tNight tokens

Wait for balance sync

Step 3: Wait for DUST

After receiving tNight:

✓ Registering NIGHT UTXOs
✓ Waiting for dust generation
✓ Providers configured

Step 4: Deploy betting contract

From the contract menu:

[1] Deploy new betting contract
[2] Join existing contract
[3] Monitor DUST balance
[4] Exit


Select [1] Deploy

Wait for transaction confirmation

Save the contract address

Step 5: Place bets

Once deployed:

Betting Menu
[1] Place bet on Team A
[2] Place bet on Team B
[3] View betting pool
[4] Settle match (admin/oracle)
[5] Exit


Place bet: Submit private bet amount

View pool: See total pool without revealing individual bets

Settle match: Trigger automated payouts

Returning to an Existing Wallet

Start the DApp

Choose [2] Restore wallet

Enter saved seed

Join contract using saved address

Monitoring DUST Balance

Use menu option [3]:

[10:20:03 PM] DUST: 472,000,000,000,000
NIGHT: 1 UTXO
✓ ready to transact

Troubleshooting
Issue	Solution
compact: command not found	Run source $HOME/.local/bin/env
ECONNREFUSED 127.0.0.1:6300	Start proof server
Docker runtime error	Ensure Docker is running
Wallet shows 0 balance	Wait for sync or check faucet address
Tests fail	Build contract first
Use Cases

Privacy-preserving esports wagering

Tournament betting pools

Confidential prediction markets

Trustless prize distribution

Future Improvements

Real-time odds engine

Oracle-based match result feeds

Multi-match betting pools

Web-based UI

Leaderboards and analytics

Useful Links

Preprod Faucet:
https://faucet.preprod.midnight.network

Midnight Documentation:
https://docs.midnight.network/

Compact Language Guide:
https://docs.midnight.network/compact
