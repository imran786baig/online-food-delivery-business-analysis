# 13 · Project Management

Project management deliverables for the OFDMS (ZaikaGo) pilot. They sit on top of the business analysis set in folders 01–11 and reuse the same IDs (BR-, FR-, US-, TC-, R-, A-, C-, D-).

> **Portfolio case study.** Dates are planned. Progress up to the status date (**10 Dec 2026**) reflects documents that really exist in this repository. The budget, issues, change requests and decisions are illustrative. No real sponsor approval, team or client is represented.

## Files

| File | What it is |
|---|---|
| [OFDMS_Project_Management_Plan.pdf](OFDMS_Project_Management_Plan.pdf) / [.docx](OFDMS_Project_Management_Plan.docx) | 25-page plan: charter, WBS, schedule, resources and budget, stakeholders and RACI, communication and escalation, risk, issue and change management, Agile approach, monitoring and control, closure, templates |
| [OFDMS_Project_Tracker.xlsx](OFDMS_Project_Tracker.xlsx) | Working tracker with 13 sheets: status report, schedule and Gantt, milestones, resources and budget, RACI, stakeholder register, communication plan, risk register, issue log, change requests, decision log, holidays |
| [diagrams/](diagrams/) | Mermaid sources (`.mmd`, editable, rendered by GitHub) and PNG exports |

## Project at a glance

| Item | Value |
|---|---|
| Duration | 23 Nov 2026 – 02 Apr 2027 (≈ 4 months) |
| Approach | Initiation and analysis → Sprint 0 → 3 × two-week Scrum sprints → SIT and UAT → pilot launch after Eid ul-Fitr → closure |
| WBS | 12 phases, 37 work packages, 1,966 planned hours |
| Budget (illustrative) | PKR 9,086,000 including 10% contingency |
| Status at 10 Dec 2026 | **Amber**: 16.1% planned vs 16.0% earned, SPI 0.99; requirements sign-off and payment sandbox at risk |

## Milestones

| ID | Milestone | Baseline | Status |
|---|---|---|---|
| M1 | Project kick-off | 27 Nov 2026 | Achieved |
| M2 | Requirements baseline v1.0 | 09 Dec 2026 | Achieved (sign-off pending) |
| M3 | Requirements sign-off | 11 Dec 2026 | At risk, forecast 18 Dec |
| M4 | Sprint 0 complete | 01 Jan 2027 | On track |
| M5–M7 | Sprint 1, 2, 3 reviews | 16 Jan, 30 Jan, 13 Feb 2027 | Planned |
| M8 | UAT complete and Go/No-Go | 05 Mar 2027 | Planned |
| M9 | Pilot go-live (after Eid) | 15 Mar 2027 | Planned |
| M10 | Project closure | 02 Apr 2027 | Planned |

![Gantt chart](diagrams/png/PM-05_Gantt_Chart.png)

## How the tracker works

- **Schedule & Gantt:** durations use `NETWORKDAYS` with Pakistani public holidays. The Gantt bars are conditional formatting, so changing a start or end date moves the bar. Planned % is calculated from the status date in cell I2; earned value (PV, EV, SV) rolls up to phase and project totals.
- **Status Report:** every KPI is a formula that reads the other sheets (SPI, milestones late, open High risks and issues, pending change requests, budget). Change the status date and the report rolls forward.
- **Risk Register:** score = probability × impact (1–5). Rating is a formula: High ≥ 15, Medium 8–14, Low ≤ 7. A heat map counts open risks. R-01 to R-08 come from the BRD; R-09 to R-15 are project risks.
- **Stakeholder Register:** the power/interest quadrant is a formula. Engagement gaps (current ≠ desired) are highlighted.
- **RACI:** a check column confirms each activity has exactly one Accountable role.

## Diagrams

| Diagram | Source | Image |
|---|---|---|
| Project lifecycle | [PM-01_Project_Lifecycle.mmd](diagrams/mermaid/PM-01_Project_Lifecycle.mmd) | [PNG](diagrams/png/PM-01_Project_Lifecycle.png) |
| Scrum workflow | [PM-02_Scrum_Workflow.mmd](diagrams/mermaid/PM-02_Scrum_Workflow.mmd) | [PNG](diagrams/png/PM-02_Scrum_Workflow.png) |
| Change approval workflow | [PM-03_Change_Approval_Workflow.mmd](diagrams/mermaid/PM-03_Change_Approval_Workflow.mmd) | [PNG](diagrams/png/PM-03_Change_Approval_Workflow.png) |
| Escalation path | [PM-04_Escalation_Path.mmd](diagrams/mermaid/PM-04_Escalation_Path.mmd) | [PNG](diagrams/png/PM-04_Escalation_Path.png) |
| Gantt chart | generated from the tracker data | [PNG](diagrams/png/PM-05_Gantt_Chart.png) |

To edit a diagram, open the `.mmd` file at [mermaid.live](https://mermaid.live) or in any Mermaid-aware editor.

## Talking points for an interview

1. **Why a hybrid plan?** The build is Scrum, but restaurant onboarding and launch need fixed dates, so initiation, UAT, launch and closure are plan-driven.
2. **Local context changed the schedule.** Ramadan (approx. 08 Feb – 09 Mar 2027) and Eid ul-Fitr moved go-live to 15 Mar (DEC-06, R-10), and the 05 Feb holiday lowers Sprint 3 capacity.
3. **Honest status.** The only behind-plan task is requirements sign-off, because no real sponsor exists (ISS-02, R-09). The plan reports it as Amber rather than claiming approval.
4. **Change control in practice.** CR-003 (raise the COD cap to Rs. 15,000) shows a full impact assessment across requirements, tests (TC-015), cost and rider cash risk.
