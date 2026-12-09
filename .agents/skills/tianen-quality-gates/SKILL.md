---
name: tianen-quality-gates
description: Mandatory local smoke, negative, repeated-click, back-navigation and financial safety regression for Tianen Yidi.
---
# 天恩一滴开发验收
Read docs/quality-gates-v1.md and docs/release-gates-v1.json before changing code. Do not enable live payments, real user data or production. Add happy and negative tests, including duplicate actions, lifecycle callbacks and atomic rollback. Run npm run verify:lab. Record actual output, commit, failed cases, and limitations. Run actual H5 browser and WeChat device tests separately when changed; never label Node mocks as device evidence. Financial integration requires independent signed callback, amount verification, idempotency, refund, closure-race and reconciliation tests. No release if any applicable gate unresolved. No third-party install scripts without review.