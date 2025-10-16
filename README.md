# CSS OVERVIEW
A lightweight TypeScript and Puppeteer-based tool that extracts a website’s key visual identity information — including the most common text colors, background colors, and font families — by analyzing its computed CSS styles.

---

## Overview

`chrome-css-overview` uses Puppeteer to launch a headless Chrome instance, render a given webpage, and collect style-related data directly from the DOM.  
It inspects every element’s computed CSS to identify the most frequently used colors and fonts, providing a structured JSON summary suitable for theme generation, design analysis, or brand consistency tools.

---

## Features

- Extracts **text colors**, **background colors**, and **font families** directly from computed styles.
- Works on **dynamic, JavaScript-rendered websites**.
- Sorts results by **frequency of appearance**.
- Outputs results in a clean JSON file (`css.json`).
- Simple, dependency-light implementation using **Puppeteer** and **TypeScript**.

---

## Installation

```bash
git clone https://github.com/ashhugoel/chrome-css-overview.git
cd chrome-css-overview
npm install
```
## Run Cmd 

```bash
tsc -b
node dist/index.js 
```
