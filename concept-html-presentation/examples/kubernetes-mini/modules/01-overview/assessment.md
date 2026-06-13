# Assessment

## Glossary
- Pod: Smallest deployable workload unit in Kubernetes.
- Deployment: Controller that manages replicated pods.
- Service: Stable network abstraction for reaching pods.
- Control Plane: Components that manage cluster state.
- Node: Machine that runs workloads.
- Reconciliation: Process of moving actual state toward desired state.
- API Server: Front door for Kubernetes control-plane requests.
- Desired State: The requested system condition defined by configuration.
- Container Image: Packaged application and runtime dependencies.
- Rollout: Controlled release of a new workload version.

## Interview Questions
1. What problem does Kubernetes solve?
Answer: It automates deployment, scaling, and recovery for containerized workloads.
2. What is a pod?
Answer: A pod is the smallest deployable workload unit in Kubernetes.
3. What does reconciliation mean?
Answer: Controllers compare desired state with actual state and act on differences.
4. Why use a Deployment instead of a bare pod?
Answer: A Deployment manages replicas, rollouts, and recovery.
5. What does a Service provide?
Answer: It gives stable networking for dynamic pods.
6. How does Kubernetes recover a failed pod?
Answer: A controller notices state drift and schedules a replacement.
7. What role does the API server play?
Answer: It receives and validates requests for cluster state.
8. What is desired state?
Answer: The declared target condition of the system.
9. Why are labels important?
Answer: Labels connect selectors, services, and groups of resources.
10. What is a rollout?
Answer: A managed transition from one workload version to another.
11. How would you explain Kubernetes to a fresher?
Answer: It is a system that keeps container apps running as requested.
12. What is a common production mistake?
Answer: Running workloads without resource requests and limits.
13. How does Kubernetes improve resilience?
Answer: It replaces failed workloads and spreads replicas.
14. What does Kubernetes not solve?
Answer: It does not automatically fix bad application design.
15. Why is observability needed?
Answer: Teams need signals to understand workload and cluster health.
16. Scenario: one pod crashes. What happens?
Answer: A controller creates another pod if desired replicas are not met.
17. Scenario: traffic must reach changing pods. What object helps?
Answer: A Service provides a stable endpoint.
18. Scenario: a new version fails. What should you use?
Answer: Rollback through Deployment history or GitOps state.
19. Scenario: a workload uses too much CPU. What should be configured?
Answer: Resource requests, limits, and scaling policies.
20. Scenario: multiple teams share a cluster. What matters?
Answer: Namespaces, RBAC, quotas, and network policy.
