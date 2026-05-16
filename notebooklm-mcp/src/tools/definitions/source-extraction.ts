import { Tool } from "@modelcontextprotocol/sdk/types.js"; /** * Source Extraction Tool * Extract source documents from a NotebookLM notebook */
export const extractSourcesTool: Tool = { name: "extract_sources", description: `# Extract Sources from NotebookLM Notebook **Purpose:** Extract source documents, links, and metadata from a NotebookLM notebook using live observation. **Approach:** Uses a foundation/layers approach to stream and observe content as it loads, rather than parsing static HTML. ## What This Tool Does
- Opens the notebook in a browser
- Clicks the "Sources" tab
- Observes DOM changes in real-time as content loads
- Captures links, documents, and metadata as they appear
- Exports to CSV and JSON formats ## Output Formats
- **CSV:** Tabular data with columns for title, URL, type, domain, etc.
- **JSON:** Full structured data with timestamps and metadata
- **Markdown:** Human-readable report ## When To Use
- Extract source documents from a notebook for review
- Get URLs of all sources used in a notebook
- Audit what sources are included
- Export source list for documentation
- Analyze source types (PDFs, YouTube, Google Docs, etc.) ## Live Observation Approach
Unlike traditional scraping, this uses:
- **Layer 1:** Console listener (captures JS logs)
- **Layer 2:** Network listener (sees what loads)
- **Layer 3:** DOM MutationObserver (watches changes in real-time) This captures content **as it appears**, like live transcription. ## Example Usage
\`\`\`
extract_sources({ notebook_url: "https://notebooklm.google.com/notebook/...", output_format: "csv"
})
\`\`\` ## Authentication
Requires authenticated browser session. If not authenticated, use \`setup_auth\` first.`, inputSchema: { type: "object", properties: { notebook_url: { type: "string", description: "Full NotebookLM notebook URL to extract sources from", }, notebook_id: { type: "string", description: "Optional: Use a notebook from your library instead of URL. If provided, overrides notebook_url.", }, output_format: { type: "string", enum: ["csv", "json", "both"], description: "Output format (default: both). CSV for spreadsheets, JSON for programmatic use.", }, output_path: { type: "string", description: "Optional: Custom output directory path. Defaults to ~/.notebooklm-data/extracted_sources/", }, show_browser: { type: "boolean", description: "Show browser window during extraction (useful for debugging)", }, observation_time_seconds: { type: "number", description: "How long to observe the Sources tab for content (default: 15 seconds). Increase if sources load slowly.", }, }, required: ["notebook_url"], },
}; export const sourceExtractionTools: Tool[] = [extractSourcesTool];
