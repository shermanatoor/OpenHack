# Security

OpenHack is a local scanner and pentest harness. The dashboard listens on loopback only. Report vulnerabilities privately; do not open a public issue with exploit details.

## Reporting

Email the maintainers through the contact on [openhack.com](https://openhack.com) or the GitHub security advisory form for this repository. Include the affected version, the impact, and the smallest reproduction that shows the bug.

## Scope notes

- Pentests run only against targets you are authorized to test. Cloud metadata and link-local addresses are refused.
- The pentest runner still mounts the Docker socket so it can start the agent and proxy. Treat a machine that runs pentests as trusting that local engine.
- Custom model endpoints may point at localhost or a private network so a local model such as Ollama keeps working. Those URLs receive the API key and prompts.
- Release archives are checked with SHA-256 and an Ed25519 signature. In-app updates use the same keys.
