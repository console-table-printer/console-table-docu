---
id: doc-install-quick-start
title: Install and Quick start
sidebar_label: Install and Quick start
slug: /
---

import useBaseUrl from '@docusaurus/useBaseUrl';

## Installation

```bash npm2yarn
yarn add console-table-printer
```

## Basic Example

```javascript
import { printTable } from 'console-table-printer';

//Create a table
const testCases = [
  { Type: "Wish", text: "I would like some gelb bananen bitte", value: 100 },
  { Type: "Hope", text: "I hope batch update is working", value: 300 },
];

//print
printTable(testCases);
```

Output:

<img alt="Screenshot" src={useBaseUrl('img/examples/doc-install-quick-start/quick-print-v2.png')}/>


## Feature tour

The same table, changed step by step with table options:

<img alt="Animated tour of console-table-printer features" src={useBaseUrl('img/examples/doc-install-quick-start/features-demo-v1.gif')} width="660"/>

- [Colors](/docs/doc-color): color rows or whole columns
- [Alignment](/docs/doc-alignment) and [column titles](/docs/doc-column-title)
- [Transform functions](/docs/doc-transform): format values, such as prices or star ratings
- [Computed columns](/docs/doc-computed-function): add values calculated from each row
- [Sort and filter](/docs/doc-sort-filter)
- [Border design](/docs/doc-border-design) and [row dividers](/docs/doc-row-divider)
