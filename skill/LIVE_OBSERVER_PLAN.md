# Live Observer Enhancement Plan

## 🎯 Goal
Create a comprehensive multi-layer live observation system that captures EVERYTHING happening in NotebookLM as it loads and operates.

## 🏗️ Foundation Architecture

### Current Layers (Implemented)
- ✅ **Layer 1:** Console Listener - JS console output
- ✅ **Layer 2:** Network Listener - HTTP traffic
- ✅ **Layer 3:** DOM MutationObserver - Real-time DOM changes

### Enhanced Layers (To Add)

#### **Layer 4: Storage Observer**
Monitor browser storage changes
- LocalStorage changes
- SessionStorage changes
- IndexedDB operations
- Cookies set/modified
- **Why:** NotebookLM likely stores source metadata in browser storage

#### **Layer 5: Event Listener**
Capture user interactions and page events
- Click events (where user clicks)
- Scroll events (what comes into view)
- Focus events (what gets selected)
- Custom events (NotebookLM-specific)
- **Why:** Sources might load on scroll or interaction

#### **Layer 6: API Interceptor**
Hook into JavaScript fetch/XHR requests
- Intercept API calls BEFORE they send
- Capture API responses BEFORE they render
- Log request/response pairs
- Extract source data from API responses
- **Why:** Source data likely comes from Google API calls

#### **Layer 7: Shadow DOM Inspector**
Detect and observe shadow DOM content
- Find all shadow roots
- Observe each shadow tree
- Extract content from web components
- **Why:** Modern Google apps often use web components

#### **Layer 8: Performance Observer**
Track resource loading and timing
- Resource timing (what loads when)
- Long tasks (what takes time)
- Layout shifts (when content appears)
- Paint timing (when visible)
- **Why:** Tells us WHEN sources appear

#### **Layer 9: Accessibility Tree Observer**
Tap into ARIA/accessibility data
- Screen reader text
- ARIA labels
- Role attributes
- **Why:** Often contains clean, semantic data

#### **Layer 10: Screenshot Timeline**
Visual record of changes
- Screenshot every 2 seconds
- Diff between screenshots
- OCR on screenshots (extract visible text)
- **Why:** Sometimes seeing IS believing

## 🔍 Enhanced Capture Strategies

### Strategy A: Multi-Phase Observation
```
Phase 1: Pre-load (0-2s)
  - Setup all observers
  - Clear previous captures

Phase 2: Initial Load (2-12s)
  - Capture page load
  - Observe initial render
  
Phase 3: Tab Switch (12-25s)
  - Click Sources tab
  - Capture tab transition
  - Observe content changes
  
Phase 4: Content Discovery (25-45s)
  - Scroll through sources
  - Trigger lazy loading
  - Capture everything that appears
  
Phase 5: Deep Inspection (45-60s)
  - Click each source
  - Capture detail views
  - Extract metadata
```

### Strategy B: Data Correlation
Cross-reference captured data across layers
```
Example:
  Network Layer: GET /api/sources/123 → Response JSON
  DOM Layer: <div data-source-id="123"> appears
  Storage Layer: localStorage['source-123'] = metadata
  Event Layer: User clicked source 123
  
  → Correlate all 4 to build complete source record
```

### Strategy C: Pattern Recognition
Learn what sources "look like"
```
1. Capture first source completely
2. Identify its pattern/signature
3. Use pattern to find other sources faster
4. Adapt pattern if needed
```

## 📊 Enhanced Output Formats

### Real-Time Stream Log
```
[00:00:00.123] LAYER_1_CONSOLE: App initialized
[00:00:00.456] LAYER_2_NETWORK: 200 GET /api/notebook/abc123
[00:00:00.789] LAYER_6_API: API Response: {"sources": [...]}
[00:00:01.012] LAYER_3_DOM: Added <div class="source-card">
[00:00:01.234] LAYER_4_STORAGE: localStorage.setItem('sources', ...)
[00:00:01.456] LAYER_5_EVENT: Click on Sources tab
[00:00:01.678] LAYER_3_DOM: 5 new source elements appeared
```

### Structured JSON Output
```json
{
  "observation_session": {
    "start": "2026-01-14T05:45:00Z",
    "end": "2026-01-14T05:46:00Z",
    "duration_seconds": 60,
    "notebook_url": "...",
    "notebook_name": "..."
  },
  "layers": {
    "layer_1_console": { "events": 45, "data": [...] },
    "layer_2_network": { "requests": 23, "data": [...] },
    "layer_3_dom": { "mutations": 156, "data": [...] },
    "layer_4_storage": { "changes": 12, "data": [...] },
    "layer_5_events": { "interactions": 8, "data": [...] },
    "layer_6_api": { "calls": 15, "data": [...] },
    "layer_7_shadow": { "roots": 3, "data": [...] },
    "layer_8_performance": { "metrics": {...}, "data": [...] },
    "layer_9_a11y": { "tree": {...}, "data": [...] },
    "layer_10_screenshots": { "count": 30, "files": [...] }
  },
  "extracted_sources": [
    {
      "id": "source_1",
      "title": "Example Document",
      "url": "https://...",
      "type": "Google Doc",
      "discovered_by": ["layer_3_dom", "layer_6_api", "layer_4_storage"],
      "first_seen": "00:00:12.345",
      "confidence": 0.95,
      "metadata": {...}
    }
  ],
  "correlation": {
    "dom_to_api": 12,
    "api_to_storage": 12,
    "all_three_match": 12
  }
}
```

### Visual Timeline
ASCII art timeline showing when each layer captured data
```
Time (s) 0----5----10---15---20---25---30---35---40---45---50---55---60
Layer 1  ████████████████████████████████████████████████████████████
Layer 2  ██████░░░░░████░░░░░░████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░
Layer 3  ░░░░░░████████████████████████████████░░░░░░░░░░░░░░░░░░░░░
Layer 4  ░░░░░░░░░░░░░██░░░░░░░██░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░
Layer 5  ░░░░░░░░░░░░░░░░░░░█░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░
Layer 6  ░░░░██████░░░░░████████████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░
Sources  ░░░░░░░░░░░░░░░░░░░░███████████████░░░░░░░░░░░░░░░░░░░░░░░
         Found                 ▲ 12 sources appeared here
```

## 🚀 Implementation Priority

### Phase 1: Core Enhancement (Next 30 min)
1. Add Layer 4 (Storage Observer)
2. Add Layer 6 (API Interceptor) ← MOST IMPORTANT
3. Multi-phase observation
4. Enhanced JSON output

### Phase 2: Deep Observation (Next hour)
5. Add Layer 5 (Event Listener)
6. Add Layer 8 (Performance Observer)
7. Data correlation engine
8. Pattern recognition

### Phase 3: Visual & Advanced (Later)
9. Add Layer 10 (Screenshot timeline)
10. Add Layer 7 (Shadow DOM)
11. Add Layer 9 (A11y tree)
12. OCR on screenshots

## 💡 Key Insights

### Why This Approach Works
1. **Foundation First:** Setup infrastructure before content loads
2. **Multi-Layer Capture:** Same data seen from different angles
3. **Real-Time Streaming:** Don't wait, capture immediately
4. **Correlation:** Cross-reference to build confidence
5. **No Parsing:** Let the browser tell us what it's doing

### What We're Really Doing
```
Traditional scraping: "What do I see?"
Live observation: "What is happening?"

Traditional: Inspect dead HTML
Live: Watch living page

Traditional: Parse structure
Live: Stream events

Traditional: Hope we got it right
Live: Capture everything, analyze later
```

## 🎯 Expected Outcome

By end of Phase 1, we should capture:
- ✅ All API calls to Google's NotebookLM backend
- ✅ Source metadata from API responses
- ✅ Source data in localStorage/sessionStorage
- ✅ Correlated DOM + API + Storage = Complete source records
- ✅ Real-time stream log showing WHEN sources appear
- ✅ Structured JSON with all extracted sources

**Confidence Level:** 95%+ that we'll capture all source data

## 📝 Next Steps

1. ✅ Create this plan
2. 🔄 Implement Phase 1 enhancements
3. 🔄 Test on real notebook
4. 📊 Analyze captured data
5. 🎉 Extract sources successfully!
