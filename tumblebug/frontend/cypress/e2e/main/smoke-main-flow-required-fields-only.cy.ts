describe( "code generation flow", () =>{
    it("create new project", ()=>{
        cy.visit("http://localhost:3000");
        const datetime = new Date().toISOString().replace(/:/g, "-").replace(/\./g, "-");
        const PROJECT_NAME = "foobar"+datetime;
        const LABEL_TABLE_NAME = "my_labeltable";
        const LABEL_TIME_COL_NAME = "my_time_colname";
        const TARGET_COLUMN_NAME = "my_target_colname";
        const OUTPUT_DB_NAME = 'my_output_db';
        const FEATURE_DB_NAMES = 'db1'
        const gotoNextPage = () =>{
            cy.get('[data-cy="forwardButton"]').click();
        }
        console.log(`project name=${PROJECT_NAME}`)
        cy.get('[data-cy="projectNameInput"]').type(PROJECT_NAME);
        gotoNextPage()
        cy.contains("運行環境")
        gotoNextPage()
        cy.get('[data-cy="labelTableInput"]').type(LABEL_TABLE_NAME);
        cy.get('[data-cy="labelTimeColNameInput"]').type(LABEL_TIME_COL_NAME);
        // cy.get('[data-cy="keyTableNameInput"]').should('have.value', LABEL_TABLE_NAME);
        cy.get('[data-cy="keyTableNameInput"] textarea').should(($input) => {
            const text = $input.val();
            expect(text).to.eq(LABEL_TABLE_NAME)
        })
        cy.get('[data-cy="labelTragetColumnNameInput"] textarea').type(TARGET_COLUMN_NAME)
        
        gotoNextPage();
        cy.contains("特徵搜尋範圍")

        cy.get('[data-cy="profilingOutputDbNameInput"] textarea').type(OUTPUT_DB_NAME);
        cy.get('[data-cy="featureDatabaseInput"] textarea').type(FEATURE_DB_NAMES);

        gotoNextPage()

        cy.contains("根據您的設定輸出");

        cy.get('[data-cy="code-gen-button"]').click();
        cy.contains("產生成功")
        cy.get('[data-cy="code-snippet-display"]').should( ($display) => {
            const code = $display.text()
            expect(code).to.include(PROJECT_NAME).and.include(LABEL_TABLE_NAME).and.include(LABEL_TIME_COL_NAME).
            and.include(OUTPUT_DB_NAME).and.include(FEATURE_DB_NAMES)
        })

    })
})
