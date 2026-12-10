# QA Consistency Review

**Project:** Online Food Delivery Management System (OFDMS)  
**Version:** 1.0 · **Date:** 09 December 2026  
**Reviewer:** [Your Name], Business Analyst (Portfolio Project)

This review was run with an automated script that reads every deliverable, plus visual checks of all diagrams, wireframes, screens and document pages during the build. It reviews the documentation set, not a working system.

**Result: 14 of 14 checks passed.**

| # | Check | Result | Evidence |
|---|---|---|---|
| 1 | No missing deliverables | ✅ Pass | 40 required files + 8 diagrams × 3 formats checked; 13 wireframes, 13 hi-fi screens present. |
| 2 | No duplicate or conflicting requirement IDs | ✅ Pass | 196 IDs checked (BR, FR, NFR, US, AC, TC). Duplicates: none. FRs pointing to unknown BR: none. IDs sequential: True. |
| 3 | Every user story has acceptance criteria | ✅ Pass | 15 stories, 74 AC (min 3 per story). Each story has at least one non-positive AC: True. |
| 4 | Every important FR is linked to a user story | ✅ Pass | 52/52 FRs linked to a story (Must: all). Unlinked: none. AC referencing FRs outside their story: 0. |
| 5 | Test cases map to relevant requirements | ✅ Pass | 25 TCs; every TC references valid FR, US and AC IDs that belong together. Must FRs without TC: none. Should/Could FRs without TC (flagged 'AC only' in RTM): FR-005, FR-006, FR-020, FR-022, FR-039, FR-043, FR-047, FR-048, FR-050, FR-051. Issues: none. |
| 6 | Process diagrams match documented business logic | ✅ Pass | Process flow contains all decision keywords (5 min, Payment, minimum, Reject, Cancel, rider, Deliver); lifecycle shows all 11 FRD statuses (missing: none); use case diagram shows all actors (missing: none). Rules cross-checked manually: 5-min restaurant timeout, 10-min payment timeout, 60-s rider offer, cancel only while Placed. |
| 7 | UI screens match documented functionality | ✅ Pass | Prototype implements promo codes, COD limit Rs. 10,000, min order Rs. 500, delivery fee Rs. 99, statuses and mandatory reject reason (missing: none). Wireframe annotations reference 46 FR IDs, all valid (invalid: none). |
| 8 | Jira backlog matches user stories | ✅ Pass | CSV has 75 issues: Counter({'Sub-task': 45, 'Story': 15, 'Epic': 6, 'Task': 6, 'Bug': 3}). Story points, priority and sprint match data for all 15 stories (mismatches: none). Orphan parent links: none. |
| 9 | All diagrams are readable | ✅ Pass | Every diagram PNG is at least 1200 px wide, SVG and draw.io versions are scalable, and each was checked visually for overlaps and clipped labels during build.  |
| 10 | Documents have professional formatting | ✅ Pass | 12 Word documents share one template (cover page, document control, header/footer with page numbers, styled headings and tables). OFDMS_Problem_Statement.docx (14 headings, 5 tables); OFDMS_Project_Overview.docx (14 headings, 12 tables); OFDMS_BRD_v1.0.docx (22 headings, 16 tables); OFDMS_FRD_v1.0.docx (47 headings, 42 tables); OFDMS_User_Stories_and_Acceptance_Criteria.docx (20 headings, 49 tables); OFDMS_Process_Models_Guide.docx (10 headings, 2 tables); Design_System.docx (10 headings, 5 tables); OFDMS_Jira_Board_Setup_Guide.docx (13 headings, 9 tables); OFDMS_Sprint_Planning.docx (11 headings, 12 tables); OFDMS_Test_Plan_and_Strategy.docx (11 headings, 9 tables); OFDMS_RTM.docx (2 headings, 5 tables); OFDMS_BA_Final_Report.docx (36 headings, 23 tables) |
| 11 | Excel files have headers, filters and formatting | ✅ Pass | Branded header row, AutoFilter, frozen panes, wrapped text, zebra rows, priority colours, dropdown validation and formulas. OFDMS_Requirements_Register.xlsx (7 sheets), OFDMS_User_Stories_and_Acceptance_Criteria.xlsx (3 sheets), OFDMS_Product_Backlog.xlsx (4 sheets), OFDMS_Test_Cases.xlsx (4 sheets), OFDMS_RTM.xlsx (5 sheets) |
| 12 | No broken files or empty templates | ✅ Pass | All .docx, .xlsx, .pptx, .drawio and 15 PDFs open successfully; no files under 200 bytes; no placeholder text (lorem ipsum/TODO/TBD).  |
| 13 | No invented testing evidence or approvals | ✅ Pass | Test case statuses: {'Not Executed'}; Actual Result column empty. Approval tables have blank signatures with status 'Pending'. Example bugs and the sprint board are labelled illustrative. Every document carries the portfolio disclaimer. Jira and Figma are described as import-ready, not as existing. |
| 14 | Same terminology and assumptions everywhere | ✅ Pass | All generators read one data source (IDs, names, prices, timers, statuses), so documents, spreadsheets, CSV, slides and prototype use identical values: brand ZaikaGo, 'Rs. 1,589' format, order ID ZG-YYMMDD-NNNN, 'Delivery Rider', 11 statuses, delivery fee Rs. 99 up to 5 km, minimum order Rs. 500, COD cap Rs. 10,000. No variant spellings found. |

## Corrections made during the review

- Six Must-have FRs (cancellation, menu availability, rider flow and admin actions) had no test case. Test cases TC-019 to TC-025 were restructured so every Must FR now has one.
- US-015 (admin) had only positive acceptance criteria. A negative AC (approval blocked when documents are missing) and a validation AC (suspension needs a reason) were added.
- One US-012 acceptance criterion cited FR-023, which belongs to US-006. The reference was removed; TC-022 still covers both stories.
- The stakeholder grid PNG was re-exported at 2x resolution for readability.
- A restaurant name that resembled a real brand was replaced with a fictional one (Lassi Lane).
- Overlapping connectors and clipped labels in the use case diagram, process flow, DFDs and lifecycle were re-routed.
- Word tables were switched to a fixed layout so column widths are kept in PDF exports.
- The traceability example on the presentation was corrected to an exact chain (BR-004 → FR-019 → US-005 → AC-005-04 → TC-011).

## Known, accepted gaps

- 10 Should/Could FRs have acceptance criteria but no test case yet. They are marked 'AC only - TC planned next cycle' in the RTM.
- Test cases are not executed, because no build exists. This is intentional and stated everywhere.
- Google Fonts is not reachable offline, so the prototype falls back to system fonts when Inter is not installed.

---

## Version 1.1 review: project management additions (10 December 2026)

Folder `13_Project_Management/` and two new process flows were added and checked with an automated script plus visual review of every new image, the Gantt sheet and the PDF pages. Existing v1.0 files were not changed except `README.md`, this review and `FILE_INVENTORY.md`.

**Result: 14 of 14 checks passed** after the corrections listed below.

| # | Check | Result | Evidence |
|---|---|---|---|
| 1 | BA IDs cited in the new files exist in the BA source files | ✅ Pass | 53 distinct BR/FR/NFR/RULE/US/AC/TC/TASK/OBJ/A/C/D references; none missing. |
| 2 | No duplicate IDs in the new registers | ✅ Pass | WBS 49, risks 15, issues 4, change requests 4, decisions 6, stakeholders 12, milestones 10. BRD risks R-01 to R-08 keep their IDs and owners. |
| 3 | Sprint stories in the schedule match the product backlog | ✅ Pass | 5 stories per sprint, identical sets to `OFDMS_Product_Backlog.xlsx`. |
| 4 | Sprint dates match the Sprint Summary | ✅ Pass | 05-16 Jan, 19-30 Jan, 02-13 Feb 2027. |
| 5 | Schedule dependency logic is valid | ✅ Pass | Every finish-to-start predecessor ends before its successor starts; overlapping analysis tasks are marked SS (start-to-start). |
| 6 | Milestones match the schedule | ✅ Pass | M2, M4, M8, M9 and M10 dates equal the related WBS task dates. |
| 7 | Risk scores and ratings are calculated correctly | ✅ Pass | Excel results equal Probability × Impact; ratings follow High ≥ 15, Medium 8-14, Low ≤ 7. |
| 8 | Tracker opens and has no formula errors | ✅ Pass | Recalculated in Microsoft Excel; 13 sheets; no #REF!, #VALUE! or #DIV/0!. |
| 9 | Figures quoted in documents match the tracker | ✅ Pass | SPI 0.99, SV −3 h, budget PKR 9,086,000, 2 High of 15 open risks. |
| 10 | RACI has one Accountable role per activity | ✅ Pass | Formula check column shows OK for all 16 rows. |
| 11 | PDF is readable with no blank pages | ✅ Pass | 25 pages exported from Word with an updated table of contents. |
| 12 | README links resolve | ✅ Pass | All relative links in `README.md` and `13_Project_Management/README.md`. |
| 13 | No placeholder text | ✅ Pass | No lorem ipsum, TODO or TBD. Unnamed roles say "To be hired". |
| 14 | Simulated data is labelled and no approvals are claimed | ✅ Pass | Status date 10 Dec 2026; later work is shown as planned; approvals are "Pending"; budget, issues, CRs and decisions are labelled illustrative. |

### Corrections made during the v1.1 review

- Excel conditional formats did not show fill colours (the background colour was missing in the differential format). This was fixed, and the Gantt bars, status colours and risk ratings were checked visually.
- Phase-level "Planned %" was recalculated from child task hours, so phase rows are consistent with earned value.
- Ten dependencies where analysis tasks overlap were relabelled as start-to-start (SS). BRD drafting now depends on desk research, not on the problem statement.
- Story ranges such as "US-001-004" were rewritten as "US-001 to US-004" to avoid looking like invalid IDs.
- Manual page breaks that produced two blank PDF pages were replaced by "page break before" on top-level headings.
- The CR-003 impact assessment now cites the exact acceptance criterion and test case it would change (AC-007-05, TC-015).

### Known, accepted gaps (v1.1)

- The final report and slide deck (v1.0) do not yet include a project management section. Folder 13 is the reference.
- No live Jira board exists. Sprint and Jira structures remain import-ready files.
