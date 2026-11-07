# ADR 0001: Maintain Agent Workflows as Tracked Playbooks

## Status

Accepted

## Context

The portfolio needs repeatable AI-assisted development without autonomous production access or a separate agent runtime.

## Decision

Keep role playbooks, task briefs, review reports, routing, and evaluation scenarios in the tracked `agents/` directory. Require explicit requester approval for deployment, production configuration, public-content changes, and external-service changes.

## Consequences

Agents have consistent instructions that evolve with the repository. The workflow remains lightweight and does not require credentials or a hosted agent service. Automation is limited to CI quality gates.

## Review Trigger

Revisit this decision if the project needs autonomous pull-request handling, scheduled maintenance, or integrations with external systems.
