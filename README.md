# Online Food Delivery Management System (OFDMS): Business Analysis and Project Management Portfolio Project

**Brand:** ZaikaGo (fictional) · **Market:** Lahore, Pakistan (PKR) · **Platform:** responsive web application
**Author:** [Your Name], Business Analyst (Portfolio Project) · **Version:** 1.0 · 09 December 2026

> This is an academic portfolio case study. ZaikaGo is a fictional brand. No real client, stakeholder interviews, sign-offs, test execution or production deployment are represented. Requirements are based on desk research of common food delivery practice in Pakistan and on documented assumptions.

---

## 1. Project overview

ZaikaGo is a proposed platform that connects **customers**, **partner restaurants** and **delivery riders**, with an **admin console** for the operations team.

- Customers find restaurants that deliver to them, build a cart, pay by Cash on Delivery, card or mobile wallet, and track the order until it arrives.
- Restaurants manage their menu and handle orders from a live dashboard.
- Riders accept delivery offers and confirm handover with a 4-digit code.
- Administrators approve restaurants and manage users, complaints and refunds.

The project covers the full business analysis lifecycle for a **three-sprint pilot**:

- problem definition
- business and functional requirements
- user stories and acceptance criteria
- process models
- wireframes and a clickable prototype
- an Agile/Jira backlog
- test design
- end-to-end traceability

## 2. Business problem

Many restaurants in Lahore still take delivery orders by phone and WhatsApp. This causes:

- missed calls at peak times
- order and pricing errors from handwritten notes
- no order status for customers
- disputes over cancellations
- no data for decision-making

The result is lost revenue, food waste and low repeat business.

## 3. Project objectives

| ID | Objective | Measure |
|---|---|---|
| OBJ-01 | Give customers a single place to discover restaurants, order and pay online. | At least 60% of pilot orders placed without phone contact with the restaurant. |
| OBJ-02 | Reduce order errors caused by manual note-taking. | Order-accuracy complaints below 2% of delivered orders. |
| OBJ-03 | Give customers visibility of their order status. | Fewer than 10% of orders generate a 'where is my order' contact. |
| OBJ-04 | Help restaurants handle orders and menus without extra staff. | Restaurants accept or reject 95% of orders within 5 minutes. |
| OBJ-05 | Give the administration team control and visibility of platform activity. | 100% of complaints logged in the system with a tracked status. |

## 4. Tools and techniques used

| Area | Techniques | Formats |
|---|---|---|
| Requirements | Problem analysis, stakeholder analysis (power/interest, RACI), personas, MoSCoW, BRD, FRD, NFRs, business rules, validation rules | .docx, .pdf, .xlsx |
| Agile | User stories (INVEST), Given/When/Then acceptance criteria, epics, story points, sprint planning, Definition of Ready and Done | .docx, .xlsx, .csv (Jira import) |
| Modelling | UML use case diagram, swimlane process flow, state machine (order lifecycle), system context, DFD Level 0 and 1, customer journey map | .drawio, .svg, .png |
| UI/UX | Low-fidelity wireframes, design system, high-fidelity screens, clickable prototype | .svg, .png, .pdf, HTML/CSS/JS |
| Testing | Test strategy, equivalence partitioning, boundary values, state transition, decision tables, defect format | .xlsx, .docx |
| Traceability | RTM: BR → FR → User Story → Acceptance Criteria → Test Case, with coverage analysis | .xlsx, .pdf |

## 5. Deliverables included

| Category | Count |
|---|---|
| Business requirements | 15 (BR-001 to BR-015) |
| Functional requirements | 52 (FR-001 to FR-052) |
| Non-functional requirements | 15 (NFR-001 to NFR-015) |
| User stories / acceptance criteria | 15 / 74 |
| Diagrams | 8 in draw.io, SVG and PNG, plus 2 process flows and 5 project management diagrams in Mermaid and PNG |
| Low-fidelity wireframes | 13 annotated screens |
| High-fidelity screens | 13 desktop + 4 mobile, plus a clickable prototype |
| Jira import | 75 issues (6 epics, 15 stories, 45 sub-tasks, 6 tasks, 3 example bugs) |
| Test cases | 25 (designed, not executed) |
| Final report | 23 sections |
| Presentation | 12 slides |
| Project Management Plan | 25 pages: charter, WBS, schedule, budget, RACI, communication, risk, change, monitoring, closure |
| Project tracker (Excel) | 13 sheets: status report, Gantt (37 work packages), milestones, budget, RACI, 12 stakeholders, 15 risks, issues, change requests, decisions |

### Project management (folder 13)

The project runs from 23 Nov 2026 to 02 Apr 2027: initiation and analysis, Sprint 0, three two-week sprints, SIT and UAT, then pilot go-live on 15 Mar 2027, after Eid ul-Fitr. The status date is 10 Dec 2026. Progress up to that date matches the documents in this repository. Everything after it is planned.

| Status at 10 Dec 2026 | Value |
|---|---|
| Overall | **Amber**: requirements sign-off and payment sandbox access at risk |
| Planned vs earned effort | 16.1% vs 16.0% (SPI 0.99) |
| Milestones | 2 of 10 achieved |
| Open risks | 15 (2 High: R-01 payment gateway, R-09 sign-off) |
| Budget (illustrative) | PKR 9.09 million including 10% contingency |

![OFDMS Gantt chart](13_Project_Management/diagrams/png/PM-05_Gantt_Chart.png)

## 6. Folder structure

```
online-food-delivery-business-analysis/
├── 01_Project_Overview/            Project overview, problem statement
├── 02_BRD/                         Business Requirements Document
├── 03_FRD/                         Functional Requirements Document, requirements register (xlsx)
├── 04_User_Stories_and_Acceptance_Criteria/
├── 05_Process_Models_and_Diagrams/ Guide + editable/ (draw.io) svg/ png/ mermaid/
├── 06_UI_UX_Wireframes_and_Designs/
│   ├── low_fidelity_wireframes/    13 wireframes (svg, png) + combined PDF
│   ├── high_fidelity_previews/     screenshots of the prototype
│   ├── interactive_prototype/      open index.html in a browser
│   ├── figma_import_svg/           SVGs ready to drag into Figma
│   └── Design_System.md / .pdf
├── 07_Jira_and_Agile_Management/   Backlog, Jira CSV, board setup guide, sprint planning
├── 08_Test_Cases_and_QA/           Test cases (xlsx), test plan
├── 09_Requirements_Traceability_Matrix/
├── 10_Final_Project_Report/
├── 11_Portfolio_Presentation/
├── 12_Portfolio_Readme/
├── 13_Project_Management/          PM Plan (docx, pdf), Project Tracker (xlsx), diagrams/ (mermaid, png)
├── QA_Consistency_Review.md
└── FILE_INVENTORY.md
```

## 7. How to review the project

1. **Five minutes:** open `11_Portfolio_Presentation/OFDMS_Portfolio_Presentation.pdf`.
2. **Fifteen minutes:** read `10_Final_Project_Report/OFDMS_BA_Final_Report.pdf`, which summarises every deliverable with diagrams and screenshots.
3. **Try the product:** open `06_UI_UX_Wireframes_and_Designs/interactive_prototype/index.html`. Add food to the cart, apply `ZAIKA100`, place an order and track it. Then open the restaurant dashboard from the ☰ menu and accept an order.
4. **Check the detail:** follow one requirement through `09_Requirements_Traceability_Matrix/OFDMS_RTM.xlsx`, for example FR-019 → US-005 → AC-005-04 → TC-011.
5. **Edit:** diagrams open at app.diagrams.net, and Word, Excel and PowerPoint files are fully editable. Replace `[Your Name]` with your name.
6. **Project management:** open `13_Project_Management/OFDMS_Project_Tracker.xlsx` and start on the *Status Report* sheet. Then read `OFDMS_Project_Management_Plan.pdf` in the same folder.
7. **Jira:** follow `07_Jira_and_Agile_Management/OFDMS_Jira_Board_Setup_Guide.pdf` to import `OFDMS_Jira_Import.csv`.

## 8. Project limitations

- **No real stakeholders.** Requirements come from desk research and labelled assumptions (A-01 to A-10), not interviews or workshops. Nothing is formally approved; approval tables are blank.
- **Tests not executed.** All 25 test cases are designed with status "Not Executed". The example bugs only show the defect format.
- **No live Jira board or Figma file.** Instead, the project includes a Jira import CSV, a setup guide and Figma-importable SVGs.
- **Front-end prototype only.** Payments, SMS and rider tracking are simulated, and the data lives in the browser.
- **Assumed business figures.** Fees, timers and targets are reasonable assumptions that would need sponsor validation.
- **Illustrative project data.** The budget, rates, issues, change requests and decisions in folder 13 are realistic examples, not records of a real project. Progress after 10 Dec 2026 is planned, not actual.
- **Final report and slides predate folder 13.** They cover the business analysis work. Project management is documented in the PM Plan.
- **Illustrations, not photos.** Food images are simple original illustrations.

## 9. Key Business Analyst skills demonstrated

- Turning a vague business problem into measurable objectives and scoped requirements.
- Writing clear, testable requirements (BRD and FRD), with business rules, validation rules and error handling.
- Stakeholder analysis and persona-driven design.
- Agile requirements: INVEST user stories and acceptance criteria that include negative and edge cases.
- Process and data modelling with UML, BPMN-style swimlanes, state machines and DFDs.
- Low-fidelity to high-fidelity UX, and working with a design system.
- Backlog management, estimation and sprint planning in a Jira-compatible structure.
- Test design and requirements-based QA.
- End-to-end traceability and coverage analysis.
- Project planning and control: charter, WBS, a scheduled Gantt with working-day logic and local holidays, a resource and budget plan, earned value (SPI), and weekly status reporting.
- Risk, issue and change management: scored risk register with heat map, escalation matrix, change control workflow and impact assessment, and a decision log.
- Stakeholder management: register with power/interest analysis, RACI and communication plan.
- Honest documentation of assumptions, limitations and what has not been validated.
