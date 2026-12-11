# LeaseIQ

LeaseIQ is the lease-side brain for a commercial landlord: it holds lease terms and recoverability rules, and works out what each tenant owes. The general ledger lives in the landlord's ERP (first one: Odoo), not here. Lu Pacific is the first design partner, and its Odoo BRD is the reference for this domain.

## Portfolio

**Entity**:
A single-purpose LLC that owns one or more properties and keeps its own books.
_Avoid_: Company (that's the ERP's word), owner

**Property**:
One canonical site owned by an Entity, which may hold one or more Buildings. Old names are aliases of it, never separate records.
_Avoid_: Site, asset

**Building**:
One structure within a Property; the level at which costs and occupancy are reported.

**Suite**:
A leasable unit within a Building.
_Avoid_: Unit, space

## Leases and recovery

**NNN Lease**:
A lease type where the tenant pays its share of the three Recoverable Cost pools on top of base rent. "NNN" names a lease type, never a cost.
_Avoid_: Using "NNN" to mean CAM

**Recoverable Cost**:
A building cost that a lease allows the landlord to pass through to a tenant. Whether a cost is recoverable is decided per lease, not per bill.
_Avoid_: NNN cost, CAM/NNN

**CAM**:
The Recoverable Cost pool for operating and maintaining shared areas (roof PM, HVAC service, sweeping, landscaping).
_Avoid_: NNN

**Property Tax**:
The Recoverable Cost pool for real-estate taxes on the Property.

**Insurance**:
The Recoverable Cost pool for the landlord's property insurance.

**Cost Type**:
The default classification approved on each bill line before posting: whether it is an operating cost that may be recoverable at this building, or a General cost the owner keeps. It is the building's default, which each lease can override at reconciliation.

**General Cost**:
A cost the owner keeps and never passes to tenants.
_Avoid_: Non-recoverable (ambiguous with lease-level exclusions)

**Capital**:
A flag meaning the cost becomes a depreciating asset on the Building instead of an expense. It is independent of recoverability: a capital cost may still be recovered through CAM, amortized over its life, where a lease allows it.

## Work

**Incident**:
Something that happened at a Building and needs action (a roof leak, a failed light, an inspection deficiency).

**Project**:
The record that holds the cost of responding to an Incident or making an improvement: its quotes, bills, photos and final cost.
_Avoid_: Job, ticket

**Work Order**:
One dispatch of one vendor to do work, either inside a Project or as a scheduled visit under a Service Contract.

**Service Contract**:
A signed, recurring vendor agreement with a frequency and a due window per visit. A proposal is not a Service Contract until signed.
_Avoid_: PM contract (ambiguous with Property Manager)
