interface SidebarLink {
  text: string;
  url: string;
}

describe("Link Tests", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  describe("Navigation Links", () => {
    it("should have working header navigation links", () => {
      // Test GitHub link in header
      cy.get('a[href="https://github.com/console-table-printer/console-table-printer"]')
        .should("have.attr", "target", "_blank")
        .should("have.attr", "rel", "noopener noreferrer");

      // Test NPM link in header
      cy.get('a[href="https://www.npmjs.com/package/console-table-printer"]')
        .should("have.attr", "target", "_blank")
        .should("have.attr", "rel", "noopener noreferrer");
    });

    it("should have working footer links", () => {
      const footerLinks: SidebarLink[] = [
        { text: "Quick Start", url: "/docs" },
        { text: "Getting Started With CLI", url: "/docs/doc-cli-install-quick-start" },
        { text: "Color", url: "/docs/doc-color" },
        { text: "Border", url: "/docs/doc-border-design" },
        { text: "Alignment", url: "/docs/doc-alignment" },
      ];

      footerLinks.forEach((link: SidebarLink) => {
        cy.visit("/");
        cy.get("footer")
          .contains("a", link.text)
          .should("have.attr", "href")
          .and("include", link.url);

        cy.get("footer").contains("a", link.text).click();
        cy.url().should("include", link.url);
      });
    });

    it("should have working external links in footer", () => {
      // Test GitHub link in footer
      cy.get('footer')
        .find('a[href="https://github.com/console-table-printer/console-table-printer"]')
        .should("have.attr", "target", "_blank")
        .should("have.attr", "rel", "noopener noreferrer");

      // Test NPM link in footer
      cy.get('footer')
        .find('a[href="https://www.npmjs.com/package/console-table-printer"]')
        .should("have.attr", "target", "_blank")
        .should("have.attr", "rel", "noopener noreferrer");
    });
  });

  describe("Documentation Page Links", () => {
    beforeEach(() => {
      cy.contains("READ THE DOCS").click();
    });

    it("should have working sidebar navigation links", () => {
      // Test all sidebar links
      const sidebarLinks: SidebarLink[] = [
        { text: "Install and Quick start", url: "/docs" },
        { text: "Create Table Instance", url: "/docs/doc-table-instance-creation" },
        { text: "Adding Rows", url: "/docs/doc-adding-rows" },
        { text: "Row Dividers", url: "/docs/doc-row-divider" },
        { text: "Adding Columns", url: "/docs/doc-add-columns" },
        { text: "Coloring", url: "/docs/doc-color" },
        { text: "Sort and Filter", url: "/docs/doc-sort-filter" },
        { text: "Alignment", url: "/docs/doc-alignment" },
        { text: "Enable and Disable Columns", url: "/docs/doc-enable-disable-col" },
        { text: "Calculated Columns", url: "/docs/doc-computed-function" },
        { text: "Table Title", url: "/docs/doc-title" },
        { text: "Column Title", url: "/docs/doc-column-title" },
        { text: "Limit Column Width", url: "/docs/doc-limit-line-width" },
        { text: "Border Design", url: "/docs/doc-border-design" },
        { text: "Special Chars and emojis", url: "/docs/doc-emojis-special-chars" },
        { text: "Render Console Output", url: "/docs/doc-render-console" },
        { text: "Typescript", url: "/docs/doc-typescript" },
        { text: "CLI Quick Start", url: "/docs/doc-cli-install-quick-start" },
        { text: "Homebrew", url: "/docs/doc-cli-brew" }
      ];

      sidebarLinks.forEach((link: SidebarLink) => {
        cy.get(".theme-doc-sidebar-container").contains("a", link.text).click();
        cy.url().should("include", link.url);
        // Verify page content is loaded
        cy.get("main").should("exist");
        cy.get("main").should("be.visible");
        
        // Additional checks for Special Chars and emojis page
        if (link.text === "Special Chars and emojis") {
          // Verify both sections are present
          cy.contains("Special chars").should("be.visible");
          cy.contains("Newlines in cells").should("be.visible");
          
          // Verify code examples
          cy.get('pre[class*="language-"]').should('have.length.at.least', 2);
          
          // Verify screenshots
          cy.get('img[alt="Screenshot"]').should('have.length.at.least', 2);
        }
      });
    });
  });

  describe("Announcement Bar Link", () => {
    it("should have working GitHub star link", () => {
      cy.get('div[class*="announcementBarContent"]')
        .find('a[href="https://github.com/console-table-printer/console-table-printer"]')
        .should("have.attr", "target", "_blank")
        .should("have.attr", "rel", "noopener noreferrer");
    });
  });
});
