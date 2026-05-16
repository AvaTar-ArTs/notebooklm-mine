# NotebookLM MCP Server - Complete Overview

## Executive Summary

The NotebookLM MCP Server is a sophisticated Model Context Protocol (MCP) server that enables AI agents like Claude Code, Cursor, and Codex to directly interact with Google's NotebookLM for zero-hallucination answers based on user's own notebooks. This system bridges the gap between local AI agents and Google's powerful NotebookLM service, allowing for accurate, source-grounded responses without the need for traditional RAG (Retrieval-Augmented Generation) systems.

## Core Purpose

The NotebookLM MCP Server addresses several key problems in AI-assisted development:

1. **Token Consumption**: Traditional approaches consume massive tokens by repeatedly reading documentation files
2. **Inaccurate Retrieval**: Keyword-based searches miss context and connections between documents
3. **Hallucinations**: AI models invent plausible-sounding but incorrect information when they can't find answers
4. **Manual Copy-Paste**: Constant switching between NotebookLM browser and code editor

The solution enables AI agents to chat directly with NotebookLM, receiving expertly synthesized answers from user's uploaded documents and returning them directly in the CLI environment.

## Technical Architecture

### Technology Stack
- **Language**: TypeScript 5.x
- **Protocol**: Model Context Protocol (MCP) 2025
- **Browser Automation**: Patchright (Playwright-based with anti-detection features)
- **Package Manager**: npm
- **Node.js**: Minimum version 18.0.0

### Core Components

#### 1. MCP Server Framework
- Implements the Model Context Protocol for integration with Claude Code, Cursor, Codex, and other MCP-enabled tools
- Provides standardized tool definitions and resource handling
- Manages stdio communication with AI agents

#### 2. Authentication Manager
- Handles Google login and browser state persistence
- Implements hybrid auth approach with persistent browser profiles for fingerprint consistency
- Uses manual cookie injection for session cookies (workaround for Playwright bug #36139)

#### 3. Session Manager
- Maintains contextual conversations with NotebookLM
- Supports persistent sessions for follow-up questions
- Implements automatic re-login on session expiry
- Manages session timeouts and cleanup

#### 4. Notebook Library
- Manages a collection of NotebookLM notebooks with metadata
- Supports tagging, categorization, and search functionality
- Maintains active notebook selection for quick access

#### 5. Tool Handlers
- Implements all MCP tool definitions for interacting with NotebookLM
- Provides functions for asking questions, managing notebooks, and system operations
- Handles progress reporting and error management

## Available Tools

The server exposes a comprehensive set of tools through the MCP interface:

### Core Research Tools
- **ask_question**: Main interface for querying NotebookLM with session support
- **get_health**: Check system health and authentication status

### Notebook Management
- **list_notebooks**: List all notebooks in the library
- **get_notebook**: Retrieve specific notebook details
- **add_notebook**: Add a new notebook to the library with metadata
- **update_notebook**: Modify notebook metadata
- **remove_notebook**: Remove notebook from library
- **select_notebook**: Set active notebook for queries
- **search_notebooks**: Search notebooks by content
- **get_library_stats**: Get statistics about the notebook library

### Session Management
- **list_sessions**: List active sessions
- **close_session**: Close a specific session
- **reset_session**: Reset a session to start fresh
- **extract_sources**: Extract source documents from notebooks

### System Tools
- **setup_auth**: Initialize authentication with Google
- **re_auth**: Re-authenticate with Google
- **cleanup_data**: Remove all NotebookLM data (with options to preserve library)

## Key Features

### Zero Hallucinations
NotebookLM is specifically designed to only answer from uploaded sources. If information isn't in the user's documents, it refuses to answer rather than inventing responses.

### Autonomous Research
AI agents can ask follow-up questions automatically, building complete understanding before coding. Each answer triggers deeper questions until the agent has all necessary details.

### Smart Library Management
Users can save NotebookLM links with tags and descriptions, and AI agents can automatically select the right notebook for specific tasks.

### Persistent Sessions
Supports contextual conversations where follow-up questions build on previous answers, enabling deeper, more precise responses.

### Cross-Tool Compatibility
Once set up, the server works with multiple MCP-enabled tools including Claude Code, Codex, and Cursor.

### Stealth Browser Automation
Uses advanced techniques to avoid detection by Google services, including human-like typing speeds, mouse movements, and realistic delays.

## Installation and Usage

### Installation
The server can be installed via multiple MCP-enabled tools:
- Claude Code: `claude mcp add notebooklm npx notebooklm-mcp@latest`
- Codex: `codex mcp add notebooklm -- npx notebooklm-mcp@latest`
- Cursor: Add to `~/.cursor/mcp.json`

### Quick Start
1. Install the MCP server
2. Authenticate by prompting the AI agent: "Log me in to NotebookLM"
3. Create knowledge base at notebooklm.google.com
4. Add notebooks to the library by sharing links with the AI agent

### Configuration Options
The server supports multiple configuration profiles:
- **minimal**: 5 tools (query-only functionality)
- **standard**: 10 tools (includes library management)
- **full**: 16 tools (all functionality including cleanup tools)

## Comparison to Alternatives

### vs. Local RAG Systems
- No need to set up embeddings, vector databases, or chunking strategies
- Google handles all indexing and retrieval
- Pre-processed by Gemini for semantic understanding

### vs. Web Search
- Only uses user's trusted documents
- Always current with user's latest information
- Provides citations for all answers

### vs. Feeding Docs Directly to AI
- Minimal token usage (documents indexed once)
- No repeated reading of multiple files
- Semantic understanding across all documents

## Advanced Capabilities

### Multi-Pass Strategy
The system supports automatic follow-up questioning for complex tasks:
1. Implementation plan (APIs, dependencies, configuration)
2. Pitfalls, gaps, validation steps
3. Missing prerequisites and edge cases

### Browser Visibility Options
Users can choose to see the browser for debugging or trust the automation completely.

### Human-like Behavior
Advanced stealth features include:
- Realistic typing speeds (configurable WPM)
- Natural delays between actions
- Mouse movement simulation
- Browser fingerprint consistency

## Use Cases

### Software Development
- Accurate API documentation lookup
- Understanding complex library implementations
- Researching best practices from internal documentation

### Content Creation
- Fact-checking against verified sources
- Research compilation from multiple documents
- Citation-backed content generation

### Business Intelligence
- Analysis of internal documents and reports
- Cross-referencing information from multiple sources
- Automated report generation with source verification

## Security Considerations

- Chrome runs locally on the user's machine
- Credentials never leave the local system
- Recommended to use dedicated Google accounts for automation
- All data stored locally with configurable paths

## Relationship to Claude Code Skill

The MCP server complements the NotebookLM Claude Code Skill:
- **MCP Server**: Persistent sessions, works with multiple MCP clients (Claude Code, Codex, Cursor)
- **Claude Code Skill**: Simpler setup, Python-based, stateless queries, works only with local Claude Code

Both provide the same core functionality but with different architectural approaches to suit different use cases.

## Commercial and Educational Value

The system represents significant value for:
- Development teams needing accurate documentation access
- Researchers requiring source-grounded answers
- Organizations wanting to leverage internal knowledge bases
- Educators creating fact-checked content
- Businesses automating information retrieval tasks

This MCP server represents a sophisticated integration between AI agents and Google's NotebookLM service, enabling accurate, efficient, and source-grounded information retrieval without the complexity of traditional RAG systems.