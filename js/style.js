"use strict";

// Create Css classes for custom rules.
const styleSheet = document.head.appendChild(document.createElement("style"));
const styles = styleSheet.sheet;

// Locate all custom rules.
for(const element of document.querySelectorAll("[class]")) {
    for (const className of element.classList) {
        // Custom Grid columns.
        if (className.startsWith("cols[") && className.endsWith("]")) {
            const start = className.indexOf("[");
            const end = className.indexOf("]");
            
            const rule = className.slice(start + 1, end);
            const cols = rule.replace("-", " ");

            styles.insertRule(`.grid.cols\\[${rule}\\] { grid-template-columns: ${cols}; }`);
        }
    }
}