# Intelligent Playwright Automation Framework (MCP + Ollama)

This framework is a next-generation test automation solution that combines the power of **Playwright** with the **Model Context Protocol (MCP)** and locally installed **Ollama** LLMs. It has been **restructured** to follow industry best practices for scalability, maintainability, and Data-Driven Testing (DDT).

## 🚀 Key Problems Solved

Traditional automation frameworks often suffer from:
- **High Maintenance:** Constant UI changes require tedious manual script updates.
- **Slow Development:** Writing complex Page Object Models and tests takes significant time.
- **Steep Learning Curve:** Requires deep knowledge of locator strategies and framework internals.

**This framework solves these by:**
- **Data Driven Testing (DDT):** Easily scale tests by updating a single JSON file without changing code.
- **Agentic Generation:** Using AI Agents (via MCP) to intelligently identify locators and generate scripts.
- **Automated POM:** Automating the creation of Page Object Models (POM).
- **Natural Language Input:** Allowing non-technical stakeholders to describe test cases in plain English.

---

## 🏗️ Architecture

The framework follows a multi-layered intelligent architecture:

1.  **Input Layer:** Natural language test case descriptions (stored in `mcp/inputs/*.testcase.txt`). These files define the test flow in plain English.
2.  **Intelligence Layer (MCP + Ollama):**
    *   **Ollama:** Runs locally (e.g., `qwen2.5-coder`) ensuring data privacy and no subscription costs.
    *   **MCP Agents:** Specialized agents that understand the application state and generate code.
3.  **Automation Layer (Playwright):** Industry-standard engine for fast, reliable web testing.
4.  **Design Pattern Layer:** Strictly follows **Page Object Model (POM)** and **Root-Level Fixtures**.
5.  **Reporting Layer:** **Allure Report** for rich, interactive test results.

---

## 📂 Project Structure (Restructured)

```
project-root/
├── data/               # External JSON sources for DDT (Root level)
│   └── testData.json   # Parameterized test data
├── fixtures/           # Framework-level fixtures (Root level)
│   └── browser.fixture.ts# Browser lifecycle & setup
├── pages/              # Page Object Model (POM) classes
│   └── SearchPage.ts   # Generic Page Objects
├── tests/              # Automated test scripts
│   └── generated/      # AI-generated test suites
├── mcp/                # Intelligence layer (Agents, Tools, Prompts)
│   ├── inputs/         # Source of truth: Natural language test cases (.testcase.txt)
│   ├── agents/         # AI Agents for POM and Test generation
│   └── prompts/        # System prompts and instructions for the LLM
├── docs/               # Technical guides and documentation
├── playwright.config.ts# Playwright configuration
├── package.json        # Dependencies and scripts
└── .env               # Environment variables
```

---

## 📊 Data Driven Testing (DDT)

The framework is designed for massive scalability. To add new test scenarios, simply update `data/testData.json`:

```json
[
  { "product": "iPhones", "minCount": 1 },
  { "product": "Samsung Galaxy", "minCount": 1 }
]
```

The test engine (`tests/generated/search_products.spec.ts`) automatically iterates through this data and runs independent test cases for each entry.

---

## 🛠️ Tech Stack

- **Language:** TypeScript
- **Automation:** Playwright
- **AI Backend:** Ollama (Local LLM)
- **Protocol:** Model Context Protocol (MCP)
- **Reporting:** Allure
- **Runtime:** Node.js

---

## 📦 Installation & Setup

### Prerequisites
- [Node.js](https://nodejs.org/) installed.
- [Ollama](https://ollama.com/) installed and running locally.
- A compatible model pulled in Ollama (e.g., `ollama pull qwen2.5-coder`).

### Setup
1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Install Playwright browsers:
   ```bash
   npx playwright install
   ```
4. Set up your `.env` file (copy from `.env.example` if available).

---

## 🤖 Why MCP and Local Ollama?

### Playwright with MCP vs. Standard Playwright
*   **Standard Playwright:** Requires manual selector finding and script maintenance.
*   **With MCP Agents:** The agent explores the app, finds correct selectors even if they are dynamic, and generates the POM and test scripts automatically.

### Advantage of Local Ollama
- **Privacy:** Company data never leaves your local machine.
- **Zero Cost:** No recurring API fees.
- **Speed:** High-performance local execution.

---

## 📈 Running and Reporting

- **Generate Tests:** `npm run generate`
- **Run Tests:** `npx playwright test --headed`
- **Generate Report:** `npm run report:generate`
- **Open Report:** `npm run report:open`
