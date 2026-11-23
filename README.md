# ARKCOIN (ARK)

Official website for **ARKCOIN (ARK)**, an early-stage community ERC-20 token on [Base](https://base.org/) mainnet (chainId 8453).

Live site: [https://aru124.github.io/arkcoin/](https://aru124.github.io/arkcoin/)

This repository is the source of the GitHub Pages site (published from the `main` branch, site root). It is not the smart-contract development repository.

## Token

| Field | Value |
| --- | --- |
| Name | ARKCOIN |
| Symbol | ARK |
| Standard | ERC-20 |
| Network | Base mainnet (chainId 8453) |
| Contract | [`0x0d3bFFc7231ea2AeA29bf72b8fbb85370E9f51f5`](https://basescan.org/token/0x0d3bFFc7231ea2AeA29bf72b8fbb85370E9f51f5) |
| Decimals | 18 |
| Total supply | 1,000,000,000 ARK |
| Source | [Verified on Basescan](https://basescan.org/address/0x0d3bFFc7231ea2AeA29bf72b8fbb85370E9f51f5#code) |
| Uniswap V2 pair (ARK/WETH) | [`0x03B39Ed5f1870C02ba5A0A1A47c318e9d91135e5`](https://basescan.org/address/0x03B39Ed5f1870C02ba5A0A1A47c318e9d91135e5) |

The contract is built with OpenZeppelin (`ERC20`, `ERC20Burnable`, `Ownable`). The full supply was minted once in the constructor. There is no public or owner mint function. Token holders may burn tokens. The contract is Ownable; the current owner is the creator wallet. Ownership does not allow minting new tokens.

## Tokenomics (current)

- **50%** (500,000,000 ARK) plus **0.01 ETH** in the Uniswap V2 ARK/WETH pool, created 16 November 2026.
- **50%** (500,000,000 ARK) held by the creator wallet [`0x069D5be9805F9F71eb7AfA5fac3E3eD0386D2FC1`](https://basescan.org/address/0x069D5be9805F9F71eb7AfA5fac3E3eD0386D2FC1), which also holds the LP tokens.
- Liquidity is **not locked** at this time.

## Official links

- Website: https://aru124.github.io/arkcoin/
- Whitepaper (HTML): https://aru124.github.io/arkcoin/whitepaper.html
- Whitepaper (PDF): https://aru124.github.io/arkcoin/whitepaper.pdf
- Logo (32×32 SVG): https://aru124.github.io/arkcoin/logo.svg
- Basescan token: https://basescan.org/token/0x0d3bFFc7231ea2AeA29bf72b8fbb85370E9f51f5
- Uniswap: https://app.uniswap.org/swap?chain=base&outputCurrency=0x0d3bFFc7231ea2AeA29bf72b8fbb85370E9f51f5
- GeckoTerminal: https://www.geckoterminal.com/base/pools/0x03b39ed5f1870c02ba5a0a1a47c318e9d91135e5

**Official contact email:** arkadiuszwww@gmail.com

Creator: Arkadiusz Wójcik, Poland.

X (Twitter) and Telegram channels are coming soon. This repository does not publish unofficial social links.

## Site contents

- `index.html` — project website (English by default, Polish language toggle)
- `whitepaper.html` / `whitepaper.pdf` — project whitepaper
- `logo.svg` — official 32×32 token icon
- `styles.css`, `lang.js` — shared styles and language switch
- `.nojekyll` — GitHub Pages flag

## Disclaimer

Cryptocurrency is risky. You may lose all of the money you put in. This site and the whitepaper are for information only and are not investment, legal, or tax advice. ARKCOIN does not promise profits or price appreciation. In the European Union, crypto-asset rules including MiCA may apply. Do your own research.
