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
