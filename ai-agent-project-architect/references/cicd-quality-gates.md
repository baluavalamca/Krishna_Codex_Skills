# CI/CD and Quality Gates

## Required Pipeline Stages
1. Install dependencies using uv.
2. Run formatting check.
3. Run linting.
4. Run type checks.
5. Run unit tests.
6. Run integration tests.
7. Run security/dependency scanning.
8. Build container image.
9. Run smoke tests.
10. Deploy to staging.
11. Run E2E and evaluation tests.
12. Manual approval for production when risk is high.
13. Deploy to production using rolling, canary, or blue-green strategy.
14. Run post-deployment smoke test.

## Python Quality Tools
Recommended defaults:
- ruff for linting and formatting
- mypy or pyright for type checks
- pytest for tests
- pytest-asyncio for async tests
- coverage for coverage checks
- bandit or equivalent for Python security scanning

## Agentic AI Quality Gates
- Tool-call contract tests pass.
- Model provider mock tests pass.
- RAG golden dataset eval passes.
- Prompt-injection tests pass.
- Online safety checks pass.
- Output format validation passes.
- Cost and latency budgets are checked.

## Deployment Gates
- Database migrations tested.
- Environment variables validated.
- Health/readiness endpoints pass.
- Observability enabled.
- Rollback plan exists.
- DR backup validation completed for production releases.
