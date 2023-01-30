
describe( "simple ETL, no transform, checker.", () =>{
    it("smoke - start page", ()=>{
        cy.visit("http://localhost:5173");
        cy.contains("Mole GUI");
    })

    it("smoke - source and sink only", () =>{

        const PROJECT_NAME = 'foobarMole_';
        const URI = "192.168.1.88:8888";
        const DATABASE = "db123"
        const USERNAME = "username001"
        const PASSWORD = "password002";
        const QUERY = "SELECT * FROM db123 LIMIT 100";
        const COLUMN_NAME = "columnName1"
        const SINK_NAME = "mysink"
        const SINK_DATABASE_NAME = "sink_db1"
        const SINK_TABLE_NAME = "sink_table1"

        cy.visit("http://localhost:5173");
        cy.get('[data-cy="backwardButton"]')
        cy.get('[data-cy="forwardButton"]')
        cy.get('[data-cy="projectNameInput"] div input').should( ($input) => {

            const val = $input.val();
            expect(val).to.be.empty;
        });

        cy.get('[data-cy="projectNameInput"] div input').type(PROJECT_NAME);

        const gotoNextPage = () => cy.get('[data-cy="forwardButton"]').click();

        gotoNextPage();
        cy.contains("設定資料來源");
        cy.get('[data-cy="sourceListButton"]').click();
        cy.get('[data-cy="sourceList"]').find('li').should(($elements) =>{
            const text = $elements[2].innerText;
            console.log("text= ", text);
            // ensure we select the source for cathay zoo.
            expect(text).contains("Cathay Zoo");
            $elements[2].click();
        })

        cy.contains("透過 Hive JDBC 接口讀取 Hive 資料");

        cy.get('[data-cy="hiveJdbc-uriInput"]').type(URI)
        cy.get('[data-cy="hiveJdbc-databaseInput"]').type(DATABASE)
        cy.get('[data-cy="hiveJdbc-usernameInput"]').type(USERNAME)
        cy.get('[data-cy="hiveJdbc-passwordInput"]').type(PASSWORD)
        cy.get('[data-cy="hiveJdbc-queryInput"]').type(QUERY)
        cy.get('[data-cy="hiveJdbc-columnNameInput"]').type(COLUMN_NAME)

        gotoNextPage();
        cy.wait(500)
        gotoNextPage();
        cy.wait(500)
        gotoNextPage();
        cy.wait(500)
        gotoNextPage();
        cy.wait(500)

        cy.contains("設定資料寫入方式")

        cy.get('[data-cy="addItemButton"]').click();
        cy.contains("選擇寫入程序");
        cy.get('[data-cy="sinkNameInput"]').type(SINK_NAME);
        cy.get('[data-cy="itemCreatorConfirmButton"]').click();
        cy.wait(500);
        cy.contains("Hive Sink 設定");
        
        cy.get('[data-cy="sinkHiveDatabaseNameInput"]').type(SINK_DATABASE_NAME);
        cy.get('[data-cy="sinkHiveTableNameInput"]').type(SINK_TABLE_NAME);

        gotoNextPage();
        cy.wait(500);
        
        gotoNextPage();
        cy.wait(500);

        cy.contains("輸出 Mole DSL");
        cy.contains(DATABASE);
        cy.contains(QUERY);
        cy.contains(SINK_DATABASE_NAME);
        cy.contains(SINK_TABLE_NAME);
        cy.get('[data-cy="codeGenButton"]').click();
        cy.contains("產生成功")
        cy.get('[data-cy="code-snippet-display"]').should( ($display) => {
            const code = $display.text()
            expect(code).to.include(PROJECT_NAME).and.include(URI).and.include(DATABASE).
            and.include(SINK_DATABASE_NAME).and.include(SINK_TABLE_NAME)
        })
        
    })
})
