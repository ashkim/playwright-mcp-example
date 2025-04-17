# Playwright MCP Integration

This project demonstrates the integration of Playwright MCP (Model Context Protocol) with Augment Code for enhanced browser automation capabilities.

## Setup

The project is already configured with Playwright MCP integration for Augment Code. The configuration is in `.vscode/settings.json`.

## Running the MCP Server

To start the Playwright MCP server manually:

```bash
npm run start-mcp
```

## Testing the Setup

To verify that Playwright is working correctly:

```bash
npm run test-mcp
```

This will launch a browser, navigate to example.com, take a screenshot, and display the page title.

## Using with Augment Code

When using Augment Code, the agent will automatically use the Playwright MCP server to interact with the browser. This allows the agent to:

1. Navigate to websites
2. Fill out forms
3. Click buttons and links
4. Extract data from web pages
5. Take screenshots
6. And more

## Troubleshooting

If you encounter issues with the MCP integration:

1. Make sure the Playwright browsers are installed: `npx playwright install`
2. Check that the MCP server is running
3. Restart VS Code if needed
4. Check the VS Code output panel for any error messages related to MCP

## Resources

- [Augment Code MCP Documentation](https://docs.augmentcode.com/setup-augment/mcp)
- [Playwright MCP GitHub Repository](https://github.com/microsoft/playwright-mcp)
