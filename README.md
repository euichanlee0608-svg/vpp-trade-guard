# VPP Trade-Guard

Gold prize, 1st of 23 teams, at the Korea University × Upstage Energy AI Hackathon (team of three; I was team lead and designed the architecture).

A bidding assistant for a virtual power plant that weighs equipment failure against revenue. Pushing worn equipment to full output can cost more than it earns, so the bid should hold back.

**[Open the case study](https://euichanlee0608-svg.github.io/vpp-trade-guard/)** · Korean and English

![VPP Trade-Guard](https://euichanlee0608-svg.github.io/assets/workshop/vpp_trade_guard.jpg)

- Objective: net profit = sales revenue minus failure probability times risk cost
- The LLM only proposes output ratios, deterministic code computes every number, two LLM reviewers and a rule-based recalculation must agree, and an operator approves
- The bars on the first screen are drawn from the project's own formula; repair and penalty costs are assumed values from the hackathon model

This repository holds the case-study page (static, no libraries needed to draw it, no build step). Teammates built the n8n nodes, the Slack UI code and the data pipeline. The previous page is kept under [`archive/2026-12/`](https://euichanlee0608-svg.github.io/vpp-trade-guard/archive/2026-12/).

More in the [Workshop](https://euichanlee0608-svg.github.io/workshop/).
