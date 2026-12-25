# destiny-matrix-mcp

Open-source **Model Context Protocol (MCP)** server for deterministic **22 Major Arcana Destiny Matrix**, **2027 Yearly Arcana**, **Karmic Tail**, and **Couple Compatibility** calculations.

LLMs frequently hallucinate arithmetic when reducing birth dates into the 22 Major Arcana. `destiny-matrix-mcp` separates **deterministic calculation** from **AI interpretation** so Claude, Cursor, and AI agents always receive exact, verifiable octagram nodes.

- Interactive Web Calculators & HD Visual Charts: **[humandestinymatrix.com](https://www.humandestinymatrix.com/)**
- Full 8-Point Octagram Tool: **[Destiny Matrix Calculator](https://www.humandestinymatrix.com/destiny-matrix-calculator)**
- Couple Synastry Tool: **[Destiny Matrix Compatibility](https://www.humandestinymatrix.com/destiny-matrix-compatibility)**
- All 26 Classic Codes: **[Karmic Tail Directory](https://www.humandestinymatrix.com/karmic-tail-calculator)**

## Included MCP Tools

| Tool | Description |
| :--- | :--- |
| `calculate_yearly_arcana` | Computes exact 2027 (or any year) Tarot Year Card (1–22) with step-by-step formula |
| `calculate_destiny_matrix` | Computes Portrait, Talent, Material, Karmic Anchor, Comfort Zone, Money Line, Love Line, and Karmic Tail |
| `calculate_compatibility` | Overlays two birth dates into a Couple Compatibility Matrix + joint 2027 theme |

## Quick Start (Claude Desktop / Cursor)

```json
{
  "mcpServers": {
    "destiny-matrix": {
      "command": "npx",
      "args": ["-y", "destiny-matrix-mcp"]
    }
  }
}
```

## Local Run

```bash
node index.mjs
```

## License

MIT — Built and maintained by [humandestinymatrix.com](https://www.humandestinymatrix.com/).
