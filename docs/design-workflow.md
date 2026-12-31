# Design and specification workflow

**D-43 · Method approved. Design and implementation are both on hold.** The owner adopted the working method used in Nawaina with four refinements. Only the sequence of work is shared. Create every visual decision for this product independently. No external branding, layouts, assets, components, styles, motion, source files or design preferences carry over.

## 1. Establish direction once, after permission

1. **Brief.** Describe the people, their tasks, languages, devices and constraints. Use current product requirements and references the owner explicitly approves for this project. Record unresolved questions. Wait for the owner's agreement on the brief.
2. **Compare directions.** Use the same short tasks and invented data in each clickable exploration. Compare clarity, effort, readability, recovery from errors and suitability for each device. Let the owner try the alternatives, request changes and explicitly select a direction. The comparison establishes direction only. No example is a production screen approval.
3. **Agree on shared foundations.** Document the minimum shared rules justified by the chosen direction, including states, accessibility and interaction behavior. Maintain one reference across channels with platform differences explained. Obtain approval of that foundation. Leave the remaining screens for their features.

Keep the comparison representative and limited. Candidate tasks are browsing and finding a product, checkout, a game purchase, a bulk order, administering stock and handing off a delivery. These are comparison scenarios only. Select the smallest useful set after the brief. Do not design an inventory of all 223 features in advance.

## 2. Repeat for each feature or coherent journey

| Stage | Work and evidence | Exit |
| :- | :- | :- |
| Interview | Identify feature IDs, actor, goal, entry and end points, channels, permissions and exceptions. Ask in Arabic about decisions that change the flow. Use examples to expose gaps | Enough context to draw. Record assumptions and questions without inventing approvals |
| Clickable journey | Present one connected journey from the first action through outcome and recovery. Include role handoffs, alternate paths and relevant device differences. Use realistic fictional Arabic data. Inspect the rendered result before sharing privately | Owner can try the journey as a whole |
| First approval | Collect changes, revise and recheck affected paths. Explain what changed. Ask for explicit approval of the complete journey in one review | Dated owner approval tied to a specific revision. Silence and approval of the general direction do not count |
| Final specification | Use the approved journey to finalize data, API contracts, permissions, state transitions, validations, posting effects, retry behavior, acceptance examples and implementation slices. List affected existing tests. Resolve discrepancies between rules and the drawing | Owner approves the written specification separately. Financial and legal dependencies retain their own sign-offs |
| Implementation | Wait for explicit coding authorization. Then follow the [build workflow](WORKING-WITH-CLAUDE.md) for each end-to-end slice, including tests first | Each slice links to the approved specification and reference |
| Verification | Compare the actual application with the approved revision. Check the user outcome and the corresponding saved effects | Record evidence and resolve differences before closing the slice |

A change with no visible effect records “No visible change” and the reason. It needs no artificial prototype. A small implementation slice may reuse the approval of its parent journey if it introduces no new visible behavior. A prototype cannot approve a business rule or grant an employee a permission.

## 3. Grow the shared system through use

Check the approved reference first. Reuse an existing pattern when it covers the task. When a journey reveals a gap, record the reason, affected screens and possible shared use. Review the addition in context and document it with the approved revision. Keep a one-off requirement local until a shared need exists. Check earlier consumers before changing a shared rule and return affected journeys to the owner when their approved behavior or appearance changes.

## 4. Preserve an approval record

Keep the following record in the specification. Save each approved version separately, including a durable snapshot and the source needed to reopen the prototype. Use a private, versioned location for confidential material. A mutable preview URL alone is insufficient. Only public-safe references and invented examples belong in this repository.

| Field | What to record |
| :- | :- |
| Identity | Specification ID, feature IDs, journey name, actor, channels and revision |
| Reference | Stable snapshot identifier, source revision, controlled review location and shared foundation version |
| Coverage | Paths, exceptional states, device sizes, role changes and justified omissions |
| Journey approval | Owner, date, exact approved revision and any outstanding exclusions |
| Specification approval | Owner, date, specification revision and the matching journey approval |
| Authorization | Separate evidence of permission to design, implement and publish within the requested scope |
| Change history | Date, previous and new revisions, reason, affected journeys, decisions and renewed approvals |
| Verification | Build, device, scenario, expected and actual outcomes, evidence, reviewer and result |

A changed screen, interaction, message with a changed meaning or user-visible state requires a new revision and renewed journey approval. Reconcile the written specification and tests before resuming affected work. Preserve prior approvals. If an approved reference is missing, recover it or ask for renewed approval.

## 5. Verify the running product after implementation

- Replay the same journey with the same fictional inputs. Compare ordering, wording, layout, interaction, transitions, navigation and final state. Check phone and desktop where supported, including native apps and web separately.
- Cover relevant loading, empty, error, permission, weak connection, offline, retry and recovery states. Include long Arabic text, identifiers, currency amounts, keyboard access, text scaling and reduced motion where applicable.
- For transactions, verify the recorded outcome as well as the screen. A retry must not duplicate a reservation, debit or fulfilment. Test role boundaries at handoff.
- Attach matching screenshots or short recordings to the review, identify differences and mark each check passed, failed or untested. Fix deviations or obtain new approval. Keep evidence private when required.

The [roadmap](ROADMAP.md) governs timing. Neither approval stage authorizes coding or release. The detailed store, inventory and wallet interviews remain deferred.
